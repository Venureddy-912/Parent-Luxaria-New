import { useState, useEffect } from "react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import {
  Calendar,
  Clock,
  User,
  MapPin,
  ArrowLeft,
  CheckCircle,
  Stethoscope,
  Activity,
  Utensils,
  Dumbbell,
  Sparkles,
  Users,
} from "lucide-react";

interface PartnerCalendarManagementProps {
  partnerName: string;
  serviceType: "CareNest" | "NutriScan" | "MealAura" | "RejuvaFit" | "BlissTouch";
  onBack: () => void;
}

export function PartnerCalendarManagement({
  partnerName,
  serviceType,
  onBack,
}: PartnerCalendarManagementProps) {
  // Load accepted bookings from localStorage
  const [acceptedBookings, setAcceptedBookings] = useState<any[]>([]);

  useEffect(() => {
    // Load from localStorage and filter by current service type
    const stored = JSON.parse(localStorage.getItem("acceptedBookings") || "[]");
    setAcceptedBookings(stored);
  }, []);

  // Default bookings (these would be pre-existing confirmed bookings)
  const defaultBookings = [
    {
      id: 3,
      service: getServiceName(serviceType, 0),
      clientName: "Anjali Desai",
      date: "2025-11-08",
      time: "8:00 AM",
      address: "M-111, Janakpuri, Delhi",
      price: "₹7,000",
      details: getServiceDetails(serviceType, 0),
      assignedEmployee: "Priya Sharma - Senior Nurse (10 yrs exp)",
    },
    {
      id: 4,
      service: getServiceName(serviceType, 1),
      clientName: "Ramesh Patel",
      date: "2025-11-15",
      time: "10:00 AM",
      address: "C-789, Vasant Vihar, Delhi",
      price: "₹5,000",
      details: getServiceDetails(serviceType, 1),
      assignedEmployee: "Amit Kumar - Caregiver (8 yrs exp)",
    },
  ];

  // Combine default bookings with newly accepted ones
  const allBookings = [...defaultBookings, ...acceptedBookings];

  const getServiceIcon = () => {
    switch (serviceType) {
      case "CareNest":
        return <Stethoscope className="w-5 h-5" />;
      case "NutriScan":
        return <Activity className="w-5 h-5" />;
      case "MealAura":
        return <Utensils className="w-5 h-5" />;
      case "RejuvaFit":
        return <Dumbbell className="w-5 h-5" />;
      case "BlissTouch":
        return <Sparkles className="w-5 h-5" />;
    }
  };

  const AcceptedBookingCard = ({ booking }: { booking: any }) => (
    <Card className="bg-white border-l-4 border-l-[#2C3E50]">
      <CardContent className="p-6">
        <div className="flex items-start justify-between mb-3">
          <div>
            <h3 className="mb-1">{booking.service}</h3>
            <Badge className="bg-[#2ECC71] hover:bg-[#2ECC71]/90">Confirmed</Badge>
          </div>
          <p className="text-[#2ECC71] font-semibold">{booking.price}</p>
        </div>

        <div className="space-y-2 mb-4 text-sm border-b pb-3">
          <div className="flex items-center gap-2 text-muted-foreground">
            <User className="w-4 h-4" />
            <span>Client: {booking.clientName}</span>
          </div>
          <div className="flex items-center gap-2 text-muted-foreground">
            <Calendar className="w-4 h-4" />
            <span>{booking.date}</span>
          </div>
          <div className="flex items-center gap-2 text-muted-foreground">
            <Clock className="w-4 h-4" />
            <span>{booking.time}</span>
          </div>
          <div className="flex items-center gap-2 text-muted-foreground">
            <MapPin className="w-4 h-4" />
            <span>{booking.address}</span>
          </div>
          {booking.assignedEmployee && (
            <div className="flex items-center gap-2 text-[#2C3E50] font-medium bg-[#ECF0F1] p-2 rounded-lg">
              <Users className="w-4 h-4 text-[#F39C12]" />
              <span>Assigned: {booking.assignedEmployee}</span>
            </div>
          )}
        </div>

        <div className="space-y-2 text-sm bg-gradient-to-br from-[#2ECC71]/10 to-[#2ECC71]/5 p-3 rounded-lg">
          <p className="font-semibold text-[#2C3E50] mb-2 flex items-center gap-2">
            <CheckCircle className="w-4 h-4 text-[#2ECC71]" />
            Service Details:
          </p>
          {Object.entries(booking.details).map(([key, value]) => (
            <div key={key} className="flex items-center gap-2">
              {getServiceIcon()}
              <span className="text-muted-foreground">{key}:</span>
              <span className="font-medium text-[#2C3E50]">{value as string}</span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );

  return (
    <div className="min-h-screen px-4 md:px-8 py-12">
      <div className="max-w-6xl mx-auto">
        <Button variant="ghost" className="mb-6" onClick={onBack}>
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Dashboard
        </Button>

        <div className="mb-8">
          <h1 className="mb-2">My Calendar</h1>
          <p className="text-muted-foreground">
            View all confirmed bookings and scheduled services for {partnerName}
          </p>
        </div>

        <Card className="mb-6 bg-gradient-to-r from-[#2ECC71] to-[#2ECC71]/90 text-white">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                  <CheckCircle className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-sm opacity-90">Confirmed Bookings</p>
                  <h2 className="text-3xl font-semibold">{allBookings.length}</h2>
                </div>
              </div>
              <Badge className="bg-white text-[#2ECC71] px-4 py-2">
                Active Schedule
              </Badge>
            </div>
          </CardContent>
        </Card>

        {allBookings.length > 0 ? (
          <div className="grid gap-6">
            {allBookings.map((booking, index) => (
              <AcceptedBookingCard key={booking.id || index} booking={booking} />
            ))}
          </div>
        ) : (
          <Card className="bg-white">
            <CardContent className="p-12 text-center">
              <Calendar className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
              <h3 className="mb-2">No Confirmed Bookings</h3>
              <p className="text-muted-foreground">
                Accepted bookings will appear in your calendar.
              </p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}

// Helper functions
function getServiceName(type: string, index: number): string {
  const services = {
    CareNest: ["24-Hour Comprehensive Care", "Post-Surgery Care"],
    NutriScan: ["Senior Health Package", "Cardiac Health Checkup"],
    MealAura: ["Monthly Nutrition Plan", "Diabetic Meal Plan"],
    RejuvaFit: ["Personal Training", "Senior Fitness Program"],
    BlissTouch: ["Spa & Wellness", "Rejuvenation Package"],
  };
  return services[type as keyof typeof services]?.[index] || "Service";
}

function getServiceDetails(type: string, index: number): Record<string, string> {
  const details = {
    CareNest: [
      { "Care Type": "Elderly care with medical monitoring", Duration: "24 hours", "Patient Condition": "Chronic illness management" },
      { "Care Type": "Specialized post-operative care", Duration: "Per session", "Patient Condition": "Hip replacement recovery" },
    ],
    NutriScan: [
      { "Test Type": "Senior wellness panel", Duration: "3 hours", "Reports": "Same day digital" },
      { "Test Type": "Cardiac screening", Duration: "2 hours", "Specialist Review": "Included" },
    ],
    MealAura: [
      { "Meal Type": "Balanced nutrition", Duration: "30 days", Delivery: "Daily morning" },
      { "Meal Type": "Sugar-controlled", Duration: "30 days", "Dietitian Support": "Weekly" },
    ],
    RejuvaFit: [
      { "Session Type": "Personalized training", Duration: "60 minutes", Frequency: "3x per week" },
      { "Session Type": "Low-impact fitness", Duration: "45 minutes", Frequency: "Daily" },
    ],
    BlissTouch: [
      { "Service Type": "Full body massage", Duration: "120 minutes", Location: "Home service" },
      { "Service Type": "Anti-aging treatment", Duration: "90 minutes", Location: "Home service" },
    ],
  };
  return details[type as keyof typeof details]?.[index] || {};
}
