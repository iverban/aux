"use client";

import Link from "next/link";
import { createClient } from "../../supabase/client";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu";
import { Button } from "./ui/button";
import {
  Home,
  Users,
  LayoutGrid,
  DollarSign,
  Folder,
  Notebook,
  User,
  Settings,
  HelpCircle,
  MessageSquare,
  LogOut,
} from "lucide-react";
import { useRouter } from "next/navigation";

interface DashboardNavbarProps {
  activeSection?: string;
  onSectionChange?: (section: string) => void;
}

export default function DashboardNavbar({
  activeSection = "properties",
  onSectionChange = () => {},
}: DashboardNavbarProps) {
  const supabase = createClient();
  const router = useRouter();

  const navigationItems = [
    { id: "properties", label: "Properties", icon: Home },
    { id: "contacts", label: "Contacts", icon: Users },
    { id: "due-diligence", label: "Due Diligence", icon: LayoutGrid },
    { id: "financials", label: "Financials", icon: DollarSign },
    { id: "documents", label: "Documents", icon: Folder },
    { id: "notes", label: "Notes", icon: Notebook },
    { id: "auxiliario", label: "Ask Auxiliario", icon: User },
  ];

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    router.push("/");
  };

  return (
    <nav className="w-full border-b border-gray-200 bg-white shadow-sm">
      <div className="container mx-auto px-6">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center">
            <Link
              href="/dashboard"
              className="text-2xl font-bold text-emerald-600"
            >
              Auxiliar.io
            </Link>
          </div>

          {/* Navigation Items */}
          <div className="hidden md:flex items-center space-x-1">
            {navigationItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeSection === item.id;

              return (
                <Button
                  key={item.id}
                  variant={isActive ? "default" : "ghost"}
                  size="sm"
                  className={`flex items-center gap-2 px-4 py-2 ${
                    isActive
                      ? "bg-emerald-600 text-white hover:bg-emerald-700"
                      : "text-gray-600 hover:text-emerald-600 hover:bg-emerald-50"
                  }`}
                  onClick={() => onSectionChange(item.id)}
                >
                  <Icon className="h-4 w-4" />
                  <span className="text-sm font-medium">{item.label}</span>
                </Button>
              );
            })}
          </div>

          {/* User Menu */}
          <div className="flex items-center">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-10 w-10 rounded-full border-2 border-gray-200 hover:border-emerald-300"
                >
                  <User className="h-5 w-5 text-gray-600" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56">
                <DropdownMenuItem className="flex items-center gap-2 cursor-pointer">
                  <Settings className="h-4 w-4" />
                  <span>Settings</span>
                </DropdownMenuItem>
                <DropdownMenuItem className="flex items-center gap-2 cursor-pointer">
                  <HelpCircle className="h-4 w-4" />
                  <span>Help Center</span>
                </DropdownMenuItem>
                <DropdownMenuItem className="flex items-center gap-2 cursor-pointer">
                  <MessageSquare className="h-4 w-4" />
                  <span>Feedback</span>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem
                  onClick={handleSignOut}
                  className="flex items-center gap-2 cursor-pointer text-red-600 focus:text-red-600"
                >
                  <LogOut className="h-4 w-4" />
                  <span>Sign Out</span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </div>
    </nav>
  );
}
