import { useState } from "react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "./ui/card";
import { Button } from "./ui/button";
import {
  Calendar,
  CheckCircle,
  User,
  Stethoscope,
  TrendingUp,
  Heart,
  LogOut,
  UserCircle,
} from "lucide-react";
import { getServiceConfig } from "../config/serviceConfig";
import type { ServiceType } from "../types";

interface PartnerDashboardProps {
  partnerName: string;
  serviceType?: ServiceType;
  bookingRequests?: any[];
  acceptedBookings?: any[];
  onAcceptBooking?: (bookingId: number) => void;
  onDeclineBooking?: (bookingId: number) => void;
  onNavigate?: (page: string) => void;
  onLogout?: () => void;
}

export function PartnerDashboard({
  partnerName,
  serviceType = "CareNest",
  onNavigate = () => {},
  onLogout = () => {},
}: PartnerDashboardProps) {
  // Get service-specific configuration
  const config = getServiceConfig(serviceType);
  const ServiceIcon = config.icon;

  // Mock data for badge counts (can be replaced with props/API data)
  const [bookingRequestsCount] = useState(2);
  const [acceptedBookingsCount] = useState(1);
  const [servicesCount] = useState(3);

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#ECF0F1] to-white">
      {/* Header */}
      <header className="bg-[#2C3E50] text-white shadow-lg">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Heart className="w-8 h-8 text-[#F39C12]" fill="#F39C12" />
              <div>
                <h1 className="text-xl font-semibold">Parents Luxuria</h1>
                <p className="text-xs text-white/80">Premium Senior Wellness Care</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Button
                className="bg-[#2ECC71] hover:bg-[#27AE60] text-white border-none"
                onClick={() => onNavigate("profile")}
              >
                <UserCircle className="w-4 h-4 mr-2" />
                Profile
              </Button>
              <Button
                className="bg-[#F39C12] hover:bg-[#E67E22] text-white border-none"
                onClick={onLogout}
              >
                <LogOut className="w-4 h-4 mr-2" />
                Logout
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="px-4 md:px-8 py-12">
        <div className="max-w-6xl mx-auto">
          <div className="mb-12">
            <h1 className="mb-2">Welcome, {partnerName}!</h1>
            <p className="text-muted-foreground">{config.tagline}</p>
          </div>

          <Card
            className="mb-8 text-white"
            style={{
              background: "linear-gradient(135deg, #2C3E50 0%, #2C3E50dd 100%)",
            }}
          >
            <CardContent className="p-6">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center">
                  <ServiceIcon className="w-8 h-8" />
                </div>
                <div>
                  <p className="text-sm opacity-90">Service Category</p>
                  <h3 className="text-xl mb-1">{config.title}</h3>
                  <p className="text-sm opacity-75">{config.description}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Quick Actions */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
              <CardDescription>Navigate to key sections of your dashboard</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-6 gap-4">
                <Button
                  variant="outline"
                  className="h-24 flex flex-col items-center justify-center gap-2 border-0 bg-[#F39C12] text-white hover:bg-[#E67E22] hover:shadow-[0px_6px_16px_rgba(0,0,0,0.12)] hover:-translate-y-0.5 transition-all duration-200"
                  onClick={() => onNavigate('partner-requests')}
                >
                  <Calendar className="w-6 h-6 text-white" />
                  <span className="text-sm font-medium">Requests</span>
                </Button>
                
                <Button
                  variant="outline"
                  className="h-24 flex flex-col items-center justify-center gap-2 border-0 bg-[#2ECC71] text-white hover:bg-[#27AE60] hover:shadow-[0px_6px_16px_rgba(0,0,0,0.12)] hover:-translate-y-0.5 transition-all duration-200"
                  onClick={() => onNavigate('partner-calendar')}
                >
                  <CheckCircle className="w-6 h-6 text-white" />
                  <span className="text-sm font-medium">My Calendar</span>
                </Button>
                
                <Button
                  variant="outline"
                  className="h-24 flex flex-col items-center justify-center gap-2 border-0 bg-[#2C3E50] text-white hover:bg-[#1F2D3D] hover:shadow-[0px_6px_16px_rgba(0,0,0,0.12)] hover:-translate-y-0.5 transition-all duration-200"
                  onClick={() => onNavigate('partner-services')}
                >
                  <Stethoscope className="w-6 h-6 text-white" />
                  <span className="text-sm font-medium">My Services</span>
                </Button>
                
                <Button
                  variant="outline"
                  className="h-24 flex flex-col items-center justify-center gap-2 border-0 bg-[#3498db] text-white hover:bg-[#2980b9] hover:shadow-[0px_6px_16px_rgba(0,0,0,0.12)] hover:-translate-y-0.5 transition-all duration-200"
                  onClick={() => onNavigate('partner-clients')}
                >
                  <User className="w-6 h-6 text-white" />
                  <span className="text-sm font-medium">My Clients</span>
                </Button>
                
                <Button
                  variant="outline"
                  className="h-24 flex flex-col items-center justify-center gap-2 border-0 bg-[#9b59b6] text-white hover:bg-[#8e44ad] hover:shadow-[0px_6px_16px_rgba(0,0,0,0.12)] hover:-translate-y-0.5 transition-all duration-200"
                  onClick={() => onNavigate('partner-employees')}
                >
                  <UserCircle className="w-6 h-6 text-white" />
                  <span className="text-sm font-medium">Manage Employees</span>
                </Button>

                <Button
                  variant="outline"
                  className="h-24 flex flex-col items-center justify-center gap-2 border-0 bg-gradient-to-br from-[#e74c3c] to-[#c0392b] text-white hover:from-[#c0392b] hover:to-[#a93226] hover:shadow-[0px_6px_16px_rgba(0,0,0,0.12)] hover:-translate-y-0.5 transition-all duration-200"
                  onClick={() => onNavigate(config.salesRoute)}
                >
                  <TrendingUp className="w-6 h-6 text-white" />
                  <span className="text-sm font-medium">Sales Tracker</span>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}