"use client";

import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Edit, MapPin, Calendar, DollarSign } from "lucide-react";
import Image from "next/image";

interface PropertyCardProps {
  id?: string;
  title?: string;
  address?: string;
  price?: number;
  status?: "pending" | "in-progress" | "completed" | "on-hold";
  imageUrl?: string;
  dateAdded?: string;
  onEdit?: (propertyId: string) => void;
  onSelect?: (propertyId: string) => void;
  isSelected?: boolean;
}

const statusConfig = {
  pending: {
    variant: "secondary" as const,
    color: "bg-yellow-100 text-yellow-800",
    label: "Pending",
  },
  "in-progress": {
    variant: "default" as const,
    color: "bg-blue-100 text-blue-800",
    label: "In Progress",
  },
  completed: {
    variant: "secondary" as const,
    color: "bg-green-100 text-green-800",
    label: "Completed",
  },
  "on-hold": {
    variant: "destructive" as const,
    color: "bg-red-100 text-red-800",
    label: "On Hold",
  },
};

export default function PropertyCard({
  id = "1",
  title = "Modern Villa in Santo Domingo",
  address = "Zona Colonial, Santo Domingo, DR",
  price = 450000,
  status = "in-progress",
  imageUrl = "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=400&q=80",
  dateAdded = "2024-01-15",
  onEdit = () => {},
  onSelect = () => {},
  isSelected = false,
}: PropertyCardProps) {
  const statusInfo = statusConfig[status];

  const handleCardClick = () => {
    onSelect(id);
  };

  const handleEditClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    onEdit(id);
  };

  return (
    <div className="bg-white">
      <Card
        className={`cursor-pointer transition-all duration-200 hover:shadow-lg hover:scale-[1.02] ${
          isSelected ? "ring-2 ring-primary shadow-lg" : ""
        }`}
        onClick={handleCardClick}
      >
        <CardHeader className="p-0">
          <div className="relative h-48 w-full overflow-hidden rounded-t-xl">
            <Image
              src={imageUrl}
              alt={title}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
            <div className="absolute top-3 left-3">
              <Badge className={`${statusInfo.color} border-0`}>
                {statusInfo.label}
              </Badge>
            </div>
            <div className="absolute top-3 right-3">
              <Button
                size="icon"
                variant="secondary"
                className="h-8 w-8 bg-white/90 hover:bg-white"
                onClick={handleEditClick}
              >
                <Edit className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </CardHeader>

        <CardContent className="p-4">
          <div className="space-y-3">
            <div>
              <h3 className="font-semibold text-lg text-gray-900 line-clamp-1">
                {title}
              </h3>
              <div className="flex items-center text-sm text-gray-600 mt-1">
                <MapPin className="h-4 w-4 mr-1 flex-shrink-0" />
                <span className="line-clamp-1">{address}</span>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center text-lg font-bold text-primary">
                <DollarSign className="h-5 w-5 mr-1" />
                <span>{price?.toLocaleString()}</span>
              </div>

              <div className="flex items-center text-xs text-gray-500">
                <Calendar className="h-3 w-3 mr-1" />
                <span>{new Date(dateAdded).toLocaleDateString()}</span>
              </div>
            </div>

            <div className="pt-2 border-t border-gray-100">
              <div className="flex items-center justify-between text-xs text-gray-500">
                <span>Due Diligence Progress</span>
                <span className="font-medium">65%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2 mt-1">
                <div
                  className="bg-primary h-2 rounded-full transition-all duration-300"
                  style={{ width: "65%" }}
                ></div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
