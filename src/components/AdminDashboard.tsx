import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { 
  Users, 
  Calendar, 
  ShoppingBag, 
  Heart, 
  CheckCircle,
  Building2,
  Briefcase,
  UserPlus,
  AlertCircle,
  PartyPopper,
  TrendingUp,
  IndianRupee
} from "lucide-react";
import { PartnerManagement } from "./PartnerManagement";
import { EmployeeManagement } from "./EmployeeManagement";
import { ClientManagement } from "./ClientManagement";
import { EmergencyContactDirectory } from "./EmergencyContactDirectory";
import { BookingManagement } from "./BookingManagement";
import { EventManagement } from "./EventManagement";
import { PartnerAnalyticsDashboard } from "./PartnerAnalyticsDashboard";
import { RevenueManagementDashboard } from "./RevenueManagementDashboard";
import { useAuth } from "../contexts/AuthContext";

interface AdminDashboardProps {
  onBack: () => void;
  onLogout?: () => void;
  onNavigate?: (page: string) => void;
}

// Active view state type
type AdminView = "dashboard" | "partners" | "employees" | "clients" | "emergency" | "bookings" | "events" | "analytics" | "revenue";

export function AdminDashboard({ onBack, onLogout, onNavigate }: AdminDashboardProps) {
  // View state for navigation between different management screens
  const [activeView, setActiveView] = useState<AdminView>("dashboard");
  const { registeredPartners } = useAuth();

  // Render different views based on activeView state
  if (activeView === "partners") {
    return <PartnerManagement onBack={() => setActiveView("dashboard")} registeredPartners={registeredPartners} />;
  }

  if (activeView === "employees") {
    return <EmployeeManagement onBack={() => setActiveView("dashboard")} />;
  }

  if (activeView === "clients") {
    return <ClientManagement onBack={() => setActiveView("dashboard")} />;
  }

  if (activeView === "emergency") {
    return <EmergencyContactDirectory onBack={() => setActiveView("dashboard")} />;
  }

  if (activeView === "bookings") {
    return <BookingManagement onBack={() => setActiveView("dashboard")} />;
  }

  if (activeView === "events") {
    return <EventManagement onBack={() => setActiveView("dashboard")} />;
  }

  if (activeView === "analytics") {
    return <PartnerAnalyticsDashboard onBack={() => setActiveView("dashboard")} onNavigate={onNavigate} />;
  }

  if (activeView === "revenue") {
    return <RevenueManagementDashboard onBack={() => setActiveView("dashboard")} onNavigate={onNavigate} />;
  }

  return (
    <div className="min-h-screen bg-[#ECF0F1]">
      {/* Header */}
      <div className="bg-[#417690] text-white">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Heart className="w-8 h-8 text-[#F39C12]" fill="#F39C12" />
              <div>
                <h1 className="text-2xl">Parents Luxuria Administration</h1>
                <p className="text-sm text-white/80">Platform Management Dashboard</p>
              </div>
            </div>
            <Button 
              className="bg-[#F39C12] hover:bg-[#F39C12]/90"
              onClick={onLogout}
            >
              Logout
            </Button>
          </div>
        </div>
      </div>

      {/* Breadcrumb */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-6 py-3">
          
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-8">
        {/* System Overview Cards */}
        <div className="mb-8">
          <h2 className="text-[28px] font-semibold text-[#2C3E50] mb-6">System Overview</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
            <Card className="border-l-4 border-l-[#2C3E50]">
              <CardHeader className="pb-3">
                <CardDescription>Total Partner Organizations</CardDescription>
                <CardTitle className="text-3xl">12</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-2 text-sm text-[#2C3E50]">
                  <Building2 className="w-4 h-4" />
                  <span>Across 5 modules</span>
                </div>
              </CardContent>
            </Card>

            <Card className="border-l-4 border-l-[#2ECC71]">
              <CardHeader className="pb-3">
                <CardDescription>Total Employees</CardDescription>
                <CardTitle className="text-3xl">156</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-2 text-sm text-[#2ECC71]">
                  <Briefcase className="w-4 h-4" />
                  <span>Active staff</span>
                </div>
              </CardContent>
            </Card>

            <Card className="border-l-4 border-l-[#F39C12]">
              <CardHeader className="pb-3">
                <CardDescription>Total Active Clients</CardDescription>
                <CardTitle className="text-3xl">347</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-2 text-sm text-[#F39C12]">
                  <Users className="w-4 h-4" />
                  <span>Parents registered</span>
                </div>
              </CardContent>
            </Card>

            <Card className="border-l-4 border-l-[#3498db]">
              <CardHeader className="pb-3">
                <CardDescription>Services Offered Count</CardDescription>
                <CardTitle className="text-3xl">24</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-2 text-sm text-[#3498db]">
                  <ShoppingBag className="w-4 h-4" />
                  <span>Active services</span>
                </div>
              </CardContent>
            </Card>

            <Card className="border-l-4 border-l-[#2ECC71]">
              <CardHeader className="pb-3">
                <CardDescription>Emergency Support</CardDescription>
                <CardTitle className="text-3xl flex items-center gap-2">
                  <CheckCircle className="w-8 h-8 text-[#2ECC71]" />
                  Yes
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-2 text-sm text-[#2ECC71]">
                  <AlertCircle className="w-4 h-4" />
                  <span>24/7 Available</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="mb-8">
          <h3 className="text-[20px] font-semibold text-[#2C3E50] mb-4">Quick Actions</h3>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            <Button
              className="h-24 flex flex-col items-center justify-center gap-2 bg-[#2C3E50] hover:bg-[#1F2D3D] hover:shadow-[0px_6px_16px_rgba(0,0,0,0.12)] hover:-translate-y-0.5 transition-all duration-200"
              onClick={() => setActiveView("partners")}
            >
              <Building2 className="w-6 h-6" />
              <span className="text-sm font-medium">Manage Partners</span>
            </Button>

            <Button
              className="h-24 flex flex-col items-center justify-center gap-2 bg-[#2ECC71] hover:bg-[#27AE60] hover:shadow-[0px_6px_16px_rgba(0,0,0,0.12)] hover:-translate-y-0.5 transition-all duration-200"
              onClick={() => setActiveView("bookings")}
            >
              <Calendar className="w-6 h-6" />
              <span className="text-sm font-medium">Bookings</span>
            </Button>

            <Button
              className="h-24 flex flex-col items-center justify-center gap-2 bg-[#F39C12] hover:bg-[#E67E22] hover:shadow-[0px_6px_16px_rgba(0,0,0,0.12)] hover:-translate-y-0.5 transition-all duration-200"
              onClick={() => setActiveView("clients")}
            >
              <UserPlus className="w-6 h-6" />
              <span className="text-sm font-medium">Add Client</span>
            </Button>

            <Button
              className="h-24 flex flex-col items-center justify-center gap-2 bg-[#e74c3c] hover:bg-[#c0392b] hover:shadow-[0px_6px_16px_rgba(0,0,0,0.12)] hover:-translate-y-0.5 transition-all duration-200"
              onClick={() => setActiveView("events")}
            >
              <PartyPopper className="w-6 h-6" />
              <span className="text-sm font-medium">Events</span>
            </Button>

            <Button
              className="h-24 flex flex-col items-center justify-center gap-2 bg-[#3498db] hover:bg-[#2980b9] hover:shadow-[0px_6px_16px_rgba(0,0,0,0.12)] hover:-translate-y-0.5 transition-all duration-200"
              onClick={() => setActiveView("analytics")}
            >
              <TrendingUp className="w-6 h-6" />
              <span className="text-sm font-medium">Analytics</span>
            </Button>

            <Button
              className="h-24 flex flex-col items-center justify-center gap-2 bg-[#9b59b6] hover:bg-[#8e44ad] hover:shadow-[0px_6px_16px_rgba(0,0,0,0.12)] hover:-translate-y-0.5 transition-all duration-200"
              onClick={() => setActiveView("revenue")}
            >
              <IndianRupee className="w-6 h-6" />
              <span className="text-sm font-medium">Revenue</span>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}