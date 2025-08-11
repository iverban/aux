"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import DashboardNavbar from "@/components/dashboard-navbar";
import PropertySelector from "@/components/PropertySelector";
import NewProperty from "@/components/NewProperty";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  TrendingUp,
  FileText,
  CheckCircle,
  Clock,
  DollarSign,
  Home,
  Plus,
  ArrowRight,
} from "lucide-react";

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

export default function Dashboard() {
  const router = useRouter();
  const [activeSection, setActiveSection] = useState("overview");
  const [properties, setProperties] = useState<Property[]>([]);
  const [selectedPropertyId, setSelectedPropertyId] = useState<string | null>(
    null,
  );
  const [showNewProperty, setShowNewProperty] = useState(false);
  const [editingPropertyId, setEditingPropertyId] = useState<string | null>(
    null,
  );
  const [isClient, setIsClient] = useState(false);

  // Load properties on component mount and set client flag
  useEffect(() => {
    setIsClient(true);
    loadProperties();
  }, []);

  const handleSaveProperty = () => {
    loadProperties();
    setEditingPropertyId(null);
    setShowNewProperty(false);
  };

  const handleEditProperty = (propertyId: string) => {
    setEditingPropertyId(propertyId);
    setShowNewProperty(true);
  };

  const handleDeleteProperty = () => {
    loadProperties();
    setEditingPropertyId(null);
    setShowNewProperty(false);
  };

  const loadProperties = async () => {
    try {
      const supabase = (await import("@/supabase/client")).createClient();
      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (!user) return;

      const { data, error } = await supabase
        .from("properties")
        .select("*")
        .eq("user_id", user.id)
        .order("created_at", { ascending: false });

      if (error) {
        console.error("Error loading properties:", error);
        return;
      }

      if (data) {
        const formattedProperties: Property[] = data.map((prop) => ({
          id: prop.id,
          title: prop.title,
          currency_type: prop.currency_type as "DOP" | "USD",
          listing_price: prop.listing_price?.toString() || "",
          acquisition_price: prop.acquisition_price?.toString() || "",
          plot_number: prop.plot_number || "",
          property_type: prop.property_type,
          property_status: prop.property_status as
            | "interested"
            | "in_progress"
            | "owned"
            | "Stored",
          images: [],
          dateAdded: prop.created_at
            ? new Date(prop.created_at).toISOString().split("T")[0]
            : new Date().toISOString().split("T")[0],
        }));
        setProperties(formattedProperties);
      }
    } catch (error) {
      console.error("Error loading properties:", error);
    }
  };

  const editingProperty = editingPropertyId
    ? properties.find((p) => p.id === editingPropertyId)
    : null;

  // Prevent hydration mismatch by not rendering until client-side
  if (!isClient) {
    return (
      <>
        <DashboardNavbar activeSection="overview" onSectionChange={() => {}} />
        <div className="bg-white min-h-screen flex items-center justify-center">
          <div className="text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-emerald-600 mx-auto"></div>
            <p className="mt-2 text-gray-600">Loading...</p>
          </div>
        </div>
      </>
    );
  }

  // Show new property form
  if (showNewProperty) {
    return (
      <>
        <DashboardNavbar
          activeSection={activeSection}
          onSectionChange={setActiveSection}
        />
        <NewProperty
          onSave={handleSaveProperty}
          onDelete={handleDeleteProperty}
          propertyId={editingPropertyId}
          initialData={editingProperty || {}}
        />
      </>
    );
  }

  // Render different sections based on active section
  const renderSection = () => {
    switch (activeSection) {
      case "properties":
        return (
          <PropertySelector
            properties={properties}
            selectedPropertyId={selectedPropertyId}
            onAddProperty={() => {
              setEditingPropertyId(null);
              setShowNewProperty(true);
            }}
            onEditProperty={handleEditProperty}
            onSelectProperty={setSelectedPropertyId}
          />
        );

      case "contacts":
        return (
          <div className="bg-white min-h-screen p-6">
            <Card className="max-w-4xl mx-auto">
              <CardHeader>
                <CardTitle className="text-2xl font-bold text-emerald-700">
                  Professional Contacts
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center py-12">
                  <p className="text-muted-foreground mb-4">
                    Contact management coming soon
                  </p>
                  <Button className="bg-emerald-600 hover:bg-emerald-700">
                    <Plus className="h-4 w-4 mr-2" />
                    Add Contact
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        );

      case "due-diligence":
        return (
          <div className="bg-white min-h-screen p-6">
            <Card className="max-w-4xl mx-auto">
              <CardHeader>
                <CardTitle className="text-2xl font-bold text-emerald-700">
                  Due Diligence Checklist
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center py-12">
                  <p className="text-muted-foreground mb-4">
                    Due diligence tracking coming soon
                  </p>
                  <Button className="bg-emerald-600 hover:bg-emerald-700">
                    <CheckCircle className="h-4 w-4 mr-2" />
                    Start Checklist
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        );

      case "financials":
        return (
          <div className="bg-white min-h-screen p-6">
            <Card className="max-w-4xl mx-auto">
              <CardHeader>
                <CardTitle className="text-2xl font-bold text-emerald-700">
                  Financial Overview
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center py-12">
                  <p className="text-muted-foreground mb-4">
                    Financial tracking coming soon
                  </p>
                  <Button className="bg-emerald-600 hover:bg-emerald-700">
                    <DollarSign className="h-4 w-4 mr-2" />
                    Add Transaction
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        );

      case "documents":
        return (
          <div className="bg-white min-h-screen p-6">
            <Card className="max-w-4xl mx-auto">
              <CardHeader>
                <CardTitle className="text-2xl font-bold text-emerald-700">
                  Document Management
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center py-12">
                  <p className="text-muted-foreground mb-4">
                    Document management coming soon
                  </p>
                  <Button className="bg-emerald-600 hover:bg-emerald-700">
                    <FileText className="h-4 w-4 mr-2" />
                    Upload Document
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        );

      case "notes":
        return (
          <div className="bg-white min-h-screen p-6">
            <Card className="max-w-4xl mx-auto">
              <CardHeader>
                <CardTitle className="text-2xl font-bold text-emerald-700">
                  Notes & Observations
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center py-12">
                  <p className="text-muted-foreground mb-4">
                    Notes management coming soon
                  </p>
                  <Button className="bg-emerald-600 hover:bg-emerald-700">
                    <Plus className="h-4 w-4 mr-2" />
                    Add Note
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        );

      case "auxiliario":
        return (
          <div className="bg-white min-h-screen p-6">
            <Card className="max-w-4xl mx-auto">
              <CardHeader>
                <CardTitle className="text-2xl font-bold text-emerald-700">
                  Ask Auxiliario
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center py-12">
                  <p className="text-muted-foreground mb-4">
                    AI assistant coming soon
                  </p>
                  <Button className="bg-emerald-600 hover:bg-emerald-700">
                    <ArrowRight className="h-4 w-4 mr-2" />
                    Start Chat
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        );

      default:
        return (
          <div className="bg-gradient-to-br from-emerald-50 to-blue-50 min-h-screen">
            <div className="container mx-auto px-6 py-12">
              {/* Welcome Section */}
              <div className="text-center mb-12">
                <h1 className="text-4xl font-bold text-gray-900 mb-4">
                  Welcome to Your Real Estate Dashboard
                </h1>
                <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                  Streamline your Dominican Republic property due diligence
                  process with our comprehensive management tools.
                </p>
              </div>

              {/* Quick Stats */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
                <Card className="bg-white shadow-sm hover:shadow-md transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium text-gray-600">
                          Total Properties
                        </p>
                        <p className="text-3xl font-bold text-emerald-600">
                          {properties.length}
                        </p>
                      </div>
                      <Home className="h-8 w-8 text-emerald-600" />
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-white shadow-sm hover:shadow-md transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium text-gray-600">
                          In Progress
                        </p>
                        <p className="text-3xl font-bold text-blue-600">
                          {
                            properties.filter(
                              (p) => p.property_status === "in_progress",
                            ).length
                          }
                        </p>
                      </div>
                      <Clock className="h-8 w-8 text-blue-600" />
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-white shadow-sm hover:shadow-md transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium text-gray-600">
                          Completed
                        </p>
                        <p className="text-3xl font-bold text-green-600">
                          {
                            properties.filter(
                              (p) => p.property_status === "owned",
                            ).length
                          }
                        </p>
                      </div>
                      <CheckCircle className="h-8 w-8 text-green-600" />
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-white shadow-sm hover:shadow-md transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium text-gray-600">
                          Total Value
                        </p>
                        <p className="text-3xl font-bold text-purple-600">
                          $
                          {properties
                            .reduce(
                              (sum, p) =>
                                sum + (parseInt(p.listing_price) || 0),
                              0,
                            )
                            .toLocaleString()}
                        </p>
                      </div>
                      <TrendingUp className="h-8 w-8 text-purple-600" />
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Recent Activity */}
              <Card className="bg-white shadow-sm">
                <CardHeader>
                  <CardTitle className="text-xl font-semibold text-gray-900">
                    Recent Properties
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  {properties.length > 0 ? (
                    <div className="space-y-4">
                      {properties.slice(0, 3).map((property) => (
                        <div
                          key={property.id}
                          className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50 transition-colors"
                        >
                          <div className="flex items-center space-x-4">
                            <div className="w-12 h-12 bg-emerald-100 rounded-lg flex items-center justify-center">
                              <Home className="h-6 w-6 text-emerald-600" />
                            </div>
                            <div>
                              <h3 className="font-medium text-gray-900">
                                {property.title}
                              </h3>
                              <p className="text-sm text-gray-500">
                                Plot: {property.plot_number}
                              </p>
                            </div>
                          </div>
                          <div className="flex items-center space-x-4">
                            <Badge
                              variant={
                                property.property_status === "owned"
                                  ? "default"
                                  : "secondary"
                              }
                              className={
                                property.property_status === "owned"
                                  ? "bg-green-100 text-green-800"
                                  : ""
                              }
                            >
                              {property.property_status.replace("_", " ")}
                            </Badge>
                            <p className="font-semibold text-emerald-600">
                              $
                              {parseInt(
                                property.listing_price || "0",
                              ).toLocaleString()}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-8">
                      <p className="text-gray-500 mb-4">
                        No properties added yet
                      </p>
                      <Button
                        onClick={() => setActiveSection("properties")}
                        className="bg-emerald-600 hover:bg-emerald-700"
                      >
                        <Plus className="h-4 w-4 mr-2" />
                        Add Your First Property
                      </Button>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          </div>
        );
    }
  };

  return (
    <>
      <DashboardNavbar
        activeSection={activeSection}
        onSectionChange={setActiveSection}
      />
      <main className="w-full">{renderSection()}</main>
    </>
  );
}
