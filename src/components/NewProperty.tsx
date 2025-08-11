"use client";

import React, { useState, useRef, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import { cn } from "../lib/utils";
import { Upload, X, Image as ImageIcon } from "lucide-react";
import { createClient } from "../../supabase/client";
import { Database } from "../types/supabase";

// Enums for the property form
export type CurrencyType = "DOP" | "USD";
export type PropertyType =
  | "Land"
  | "House"
  | "Apartment Building"
  | "Condo"
  | "Commercial"
  | "Industrial"
  | "Mixed-Use"
  | "Hotel/Resort";
export type PropertyStatus = "interested" | "in_progress" | "owned" | "Stored";

interface PropertyFormData {
  id?: string;
  title: string;
  currency_type: CurrencyType;
  listing_price: string;
  acquisition_price: string;
  plot_number: string;
  property_type: PropertyType;
  property_status: PropertyStatus;
  images: File[];
}

interface NewPropertyProps {
  onSave?: () => void;
  onDelete?: () => void;
  initialData?: Partial<PropertyFormData>;
  propertyId?: string | null;
}

export default function NewProperty({
  onSave = () => {},
  onDelete = () => {},
  initialData = {},
  propertyId = null,
}: NewPropertyProps) {
  const supabase = createClient();
  const [formData, setFormData] = useState<PropertyFormData>({
    id: initialData.id || undefined,
    title: initialData.title || "",
    currency_type: initialData.currency_type || "USD",
    listing_price: initialData.listing_price || "",
    acquisition_price: initialData.acquisition_price || "",
    plot_number: initialData.plot_number || "",
    property_type: initialData.property_type || "House",
    property_status: initialData.property_status || "interested",
    images: initialData.images || [],
  });

  const [dragActive, setDragActive] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Load existing property data if editing
  useEffect(() => {
    if (propertyId && propertyId !== formData.id) {
      loadProperty(propertyId);
    }
  }, [propertyId]);

  const loadProperty = async (id: string) => {
    try {
      setLoading(true);
      const { data, error } = await supabase
        .from("properties")
        .select("*")
        .eq("id", id)
        .single();

      if (error) throw error;

      if (data) {
        setFormData({
          id: data.id,
          title: data.title,
          currency_type: data.currency_type as CurrencyType,
          listing_price: data.listing_price?.toString() || "",
          acquisition_price: data.acquisition_price?.toString() || "",
          plot_number: data.plot_number || "",
          property_type: data.property_type as PropertyType,
          property_status: data.property_status as PropertyStatus,
          images: [], // Images will be handled separately
        });
      }
    } catch (err) {
      console.error("Error loading property:", err);
      setError("Failed to load property data");
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (field: keyof PropertyFormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const files = Array.from(e.dataTransfer.files).filter((file) =>
        file.type.startsWith("image/"),
      );
      setFormData((prev) => ({ ...prev, images: [...prev.images, ...files] }));
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const files = Array.from(e.target.files).filter((file) =>
        file.type.startsWith("image/"),
      );
      setFormData((prev) => ({ ...prev, images: [...prev.images, ...files] }));
    }
  };

  const removeImage = (index: number) => {
    setFormData((prev) => ({
      ...prev,
      images: prev.images.filter((_, i) => i !== index),
    }));
  };

  const handleSave = async () => {
    if (!formData.title.trim()) {
      setError("Property title is required");
      return;
    }

    try {
      setLoading(true);
      setError(null);

      // Get current user
      const {
        data: { user },
      } = await supabase.auth.getUser();
      if (!user) {
        setError("You must be logged in to save properties");
        return;
      }

      // Prepare property data
      const propertyData = {
        title: formData.title,
        currency_type: formData.currency_type,
        listing_price: formData.listing_price
          ? parseFloat(formData.listing_price)
          : null,
        acquisition_price: formData.acquisition_price
          ? parseFloat(formData.acquisition_price)
          : null,
        plot_number: formData.plot_number || null,
        property_type: formData.property_type,
        property_status: formData.property_status,
        user_id: user.id,
        image_urls: [], // TODO: Handle image uploads
      };

      let result;
      if (formData.id) {
        // Update existing property
        result = await supabase
          .from("properties")
          .update(propertyData)
          .eq("id", formData.id)
          .eq("user_id", user.id)
          .select()
          .single();
      } else {
        // Create new property
        result = await supabase
          .from("properties")
          .insert(propertyData)
          .select()
          .single();
      }

      if (result.error) throw result.error;

      // Success - redirect to property selector
      onSave();
    } catch (err: any) {
      console.error("Error saving property:", err);
      setError(err.message || "Failed to save property");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!formData.id) {
      onDelete();
      return;
    }

    try {
      setLoading(true);
      setError(null);

      // Get current user
      const {
        data: { user },
      } = await supabase.auth.getUser();
      if (!user) {
        setError("You must be logged in to delete properties");
        return;
      }

      const { error } = await supabase
        .from("properties")
        .delete()
        .eq("id", formData.id)
        .eq("user_id", user.id);

      if (error) throw error;

      // Success - redirect to property selector
      onDelete();
    } catch (err: any) {
      console.error("Error deleting property:", err);
      setError(err.message || "Failed to delete property");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white min-h-screen p-6">
      <Card className="max-w-4xl mx-auto">
        <CardHeader>
          <CardTitle className="text-2xl font-bold text-emerald-700">
            {formData.id
              ? "Edit Property Information"
              : "New Property Information"}
          </CardTitle>
          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded">
              {error}
            </div>
          )}
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Image Upload Section */}
          <div className="space-y-2">
            <Label htmlFor="images">Property Images</Label>
            <div
              className={cn(
                "border-2 border-dashed rounded-lg p-8 text-center transition-colors",
                dragActive
                  ? "border-emerald-500 bg-emerald-50"
                  : "border-gray-300 hover:border-emerald-400",
              )}
              onDragEnter={handleDrag}
              onDragLeave={handleDrag}
              onDragOver={handleDrag}
              onDrop={handleDrop}
              onClick={() => fileInputRef.current?.click()}
            >
              <input
                ref={fileInputRef}
                type="file"
                multiple
                accept="image/*"
                onChange={handleFileSelect}
                className="hidden"
              />
              <Upload className="mx-auto h-12 w-12 text-gray-400 mb-4" />
              <p className="text-lg font-medium text-gray-700 mb-2">
                Drag and drop images here, or click to select
              </p>
              <p className="text-sm text-gray-500">
                Upload multiple property images (JPG, PNG, GIF)
              </p>
            </div>

            {/* Image Preview */}
            {formData.images.length > 0 && (
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4">
                {formData.images.map((file, index) => (
                  <div key={index} className="relative group">
                    <div className="aspect-square bg-gray-100 rounded-lg overflow-hidden">
                      <img
                        src={URL.createObjectURL(file)}
                        alt={`Property ${index + 1}`}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        removeImage(index);
                      }}
                      className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Form Fields */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Title */}
            <div className="md:col-span-2 space-y-2">
              <Label htmlFor="title">Property Title *</Label>
              <Input
                id="title"
                value={formData.title}
                onChange={(e) => handleInputChange("title", e.target.value)}
                placeholder="Enter property title"
                required
              />
            </div>

            {/* Currency Type */}
            <div className="space-y-2">
              <Label htmlFor="currency_type">Currency *</Label>
              <Select
                value={formData.currency_type}
                onValueChange={(value: CurrencyType) =>
                  handleInputChange("currency_type", value)
                }
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select currency" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="USD">USD ($)</SelectItem>
                  <SelectItem value="DOP">DOP (RD$)</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Listing Price */}
            <div className="space-y-2">
              <Label htmlFor="listing_price">Listing Price</Label>
              <Input
                id="listing_price"
                type="number"
                value={formData.listing_price}
                onChange={(e) =>
                  handleInputChange("listing_price", e.target.value)
                }
                placeholder="0.00"
                min="0"
                step="0.01"
              />
            </div>

            {/* Acquisition Price */}
            <div className="space-y-2">
              <Label htmlFor="acquisition_price">Acquisition Price</Label>
              <Input
                id="acquisition_price"
                type="number"
                value={formData.acquisition_price}
                onChange={(e) =>
                  handleInputChange("acquisition_price", e.target.value)
                }
                placeholder="0.00"
                min="0"
                step="0.01"
              />
            </div>

            {/* Plot Number */}
            <div className="space-y-2">
              <Label htmlFor="plot_number">Plot Number</Label>
              <Input
                id="plot_number"
                value={formData.plot_number}
                onChange={(e) =>
                  handleInputChange("plot_number", e.target.value)
                }
                placeholder="Enter plot number"
              />
            </div>

            {/* Property Type */}
            <div className="space-y-2">
              <Label htmlFor="property_type">Property Type *</Label>
              <Select
                value={formData.property_type}
                onValueChange={(value: PropertyType) =>
                  handleInputChange("property_type", value)
                }
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select property type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Land">Land</SelectItem>
                  <SelectItem value="House">House</SelectItem>
                  <SelectItem value="Apartment Building">
                    Apartment Building
                  </SelectItem>
                  <SelectItem value="Condo">Condo</SelectItem>
                  <SelectItem value="Commercial">Commercial</SelectItem>
                  <SelectItem value="Industrial">Industrial</SelectItem>
                  <SelectItem value="Mixed-Use">Mixed-Use</SelectItem>
                  <SelectItem value="Hotel/Resort">Hotel/Resort</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Property Status */}
            <div className="space-y-2">
              <Label htmlFor="property_status">Property Status *</Label>
              <Select
                value={formData.property_status}
                onValueChange={(value: PropertyStatus) =>
                  handleInputChange("property_status", value)
                }
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select property status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="interested">Interested</SelectItem>
                  <SelectItem value="in_progress">In Progress</SelectItem>
                  <SelectItem value="owned">Owned</SelectItem>
                  <SelectItem value="Stored">Stored</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex justify-between pt-6">
            <Button
              variant="destructive"
              onClick={handleDelete}
              className="px-8"
              disabled={loading}
            >
              {formData.id ? "Delete Property" : "Cancel"}
            </Button>
            <Button
              onClick={handleSave}
              className="px-8 bg-emerald-600 hover:bg-emerald-700"
              disabled={loading || !formData.title.trim()}
            >
              {loading ? "Saving..." : "Save Property"}
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
