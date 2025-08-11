"use client";

import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import PropertyCard from "@/components/PropertyCard";

interface Property {
  id: string;
  title: string;
  currency_type: "DOP" | "USD";
  listing_price: string;
  acquisition_price: string;
  plot_number: string;
  property_type: string;
  property_status: "interested" | "in_progress" | "owned" | "Stored";
  images: File[];
  dateAdded: string;
}

interface PropertySelectorProps {
  properties?: Property[];
  selectedPropertyId?: string | null;
  onAddProperty?: () => void;
  onEditProperty?: (propertyId: string) => void;
  onSelectProperty?: (propertyId: string) => void;
}

export default function PropertySelector({
  properties = [
    {
      id: "1",
      title: "Modern Villa in Santo Domingo",
      currency_type: "USD",
      listing_price: "450000",
      acquisition_price: "420000",
      plot_number: "A-123",
      property_type: "House",
      property_status: "in_progress",
      images: [],
      dateAdded: "2024-01-15",
    },
    {
      id: "2",
      title: "Beachfront Condo in Punta Cana",
      currency_type: "USD",
      listing_price: "280000",
      acquisition_price: "265000",
      plot_number: "B-456",
      property_type: "Condo",
      property_status: "interested",
      images: [],
      dateAdded: "2024-01-20",
    },
  ],
  selectedPropertyId = null,
  onAddProperty = () => {},
  onEditProperty = () => {},
  onSelectProperty = () => {},
}: PropertySelectorProps) {
  const getPropertyStatus = (status: string) => {
    const statusMap: {
      [key: string]: "pending" | "in-progress" | "completed" | "on-hold";
    } = {
      interested: "pending",
      in_progress: "in-progress",
      owned: "completed",
      Stored: "on-hold",
    };
    return statusMap[status] || "pending";
  };

  return (
    <div className="bg-white min-h-screen p-6">
      <section className="bg-card rounded-xl p-6 border shadow-sm max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-6">
          <h2 className="font-semibold text-xl text-emerald-700">
            Select Property
          </h2>
          <Button
            onClick={onAddProperty}
            className="bg-emerald-600 hover:bg-emerald-700"
          >
            <Plus className="h-4 w-4 mr-2" />
            Add Property
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {properties.map((property) => (
            <PropertyCard
              key={property.id}
              id={property.id}
              title={property.title}
              address={`Plot: ${property.plot_number}`}
              price={parseInt(property.listing_price) || 0}
              status={getPropertyStatus(property.property_status)}
              imageUrl="https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=400&q=80"
              dateAdded={property.dateAdded}
              onEdit={onEditProperty}
              onSelect={onSelectProperty}
              isSelected={selectedPropertyId === property.id}
            />
          ))}
        </div>

        {properties.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground mb-4">
              No properties added yet
            </p>
            <Button
              onClick={onAddProperty}
              className="bg-emerald-600 hover:bg-emerald-700"
            >
              <Plus className="h-4 w-4 mr-2" />
              Add Your First Property
            </Button>
          </div>
        )}
      </section>
    </div>
  );
}
