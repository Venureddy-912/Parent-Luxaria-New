import { useState } from "react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Label } from "./ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "./ui/dialog";
import { toast } from "sonner@2.0.3";
import {
  Calendar,
  Clock,
  User,
  Phone,
  MapPin,
  CheckCircle,
  XCircle,
  ArrowLeft,
  Stethoscope,
  Activity,
  Utensils,
  Dumbbell,
  Sparkles,
  Users,
} from "lucide-react";

interface PartnerRequestsManagementProps {
  partnerName: string;
  serviceType: "CareNest" | "NutriScan" | "MealAura" | "RejuvaFit" | "BlissTouch";
  onBack: () => void;
}

export function PartnerRequestsManagement({
  partnerName,
  serviceType,
  onBack,
}: PartnerRequestsManagementProps) {
  // Mock data - would come from API in production
  const [bookingRequests, setBookingRequests] = useState([
    {
      id: 1,
      service: getServiceName(serviceType, 0),
      clientName: "Rajesh Kumar",
      date: "2025-11-10",
      time: "9:00 AM",
      address: "A-123, Green Park, New Delhi",
      phone: "+91 9876543210",
      price: "₹2,500",
      details: getServiceDetails(serviceType, 0),
    },
    {
      id: 2,
      service: getServiceName(serviceType, 1),
      clientName: "Meera Sharma",
      date: "2025-11-12",
      time: "2:00 PM",
      address: "B-456, South Extension, Delhi",
      phone: "+91 9876543211",
      price: "₹3,500",
      details: getServiceDetails(serviceType, 1),
    },
  ]);

  // Employee selection dialog state
  const [showEmployeeDialog, setShowEmployeeDialog] = useState(false);
  const [selectedBookingId, setSelectedBookingId] = useState<number | null>(null);
  const [selectedEmployee, setSelectedEmployee] = useState("");

  // Get employees based on service type
  const getEmployees = () => {
    const employeeList = {
      CareNest: [
        "Priya Sharma - Senior Nurse (10 yrs exp)",
        "Amit Kumar - Caregiver (8 yrs exp)",
        "Neha Patel - Registered Nurse (12 yrs exp)",
        "Rajiv Singh - Medical Assistant (6 yrs exp)",
      ],
      NutriScan: [
        "Dr. Suresh Verma - Pathologist (15 yrs exp)",
        "Dr. Anjali Rao - Lab Specialist (10 yrs exp)",
        "Vikram Joshi - Lab Technician (7 yrs exp)",
        "Pooja Desai - Phlebotomist (5 yrs exp)",
      ],
      MealAura: [
        "Chef Rahul Kapoor - Nutritionist Chef (12 yrs exp)",
        "Chef Meena Iyer - Senior Chef (10 yrs exp)",
        "Ravi Kumar - Meal Coordinator (8 yrs exp)",
        "Sonia Mathur - Dietitian (9 yrs exp)",
      ],
      RejuvaFit: [
        "Arjun Malhotra - Fitness Trainer (11 yrs exp)",
        "Kavita Reddy - Yoga Instructor (13 yrs exp)",
        "Sameer Khan - Personal Trainer (9 yrs exp)",
        "Deepa Nair - Physiotherapist (10 yrs exp)",
      ],
      BlissTouch: [
        "Simran Kaur - Senior Beautician (12 yrs exp)",
        "Rohit Jain - Spa Therapist (8 yrs exp)",
        "Pallavi Singh - Grooming Specialist (10 yrs exp)",
        "Karan Mehta - Massage Therapist (7 yrs exp)",
      ],
    };
    return employeeList[serviceType] || [];
  };

  const handleAcceptClick = (bookingId: number) => {
    setSelectedBookingId(bookingId);
    setSelectedEmployee("");
    setShowEmployeeDialog(true);
  };

  const handleConfirmAccept = () => {
    if (!selectedEmployee) {
      toast.error("Please select an employee to assign!", {
        duration: 2000,
        closeButton: true,
      });
      return;
    }

    const booking = bookingRequests.find((b) => b.id === selectedBookingId);
    if (booking) {
      // Store in localStorage for calendar to pick up
      const acceptedBookings = JSON.parse(localStorage.getItem("acceptedBookings") || "[]");
      acceptedBookings.push({
        ...booking,
        assignedEmployee: selectedEmployee,
      });
      localStorage.setItem("acceptedBookings", JSON.stringify(acceptedBookings));

      setBookingRequests(bookingRequests.filter((b) => b.id !== selectedBookingId));
      toast.success(
        `Booking accepted and assigned to ${selectedEmployee.split(" - ")[0]}!`,
        {
          duration: 2000,
          closeButton: true,
        }
      );
      setShowEmployeeDialog(false);
      setSelectedBookingId(null);
      setSelectedEmployee("");
    }
  };

  const handleDeclineBooking = (bookingId: number) => {
    setBookingRequests(bookingRequests.filter((b) => b.id !== bookingId));
    toast.info("Booking request declined.", {
      duration: 2000,
      closeButton: true,
    });
  };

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

  const BookingRequestCard = ({ booking }: { booking: any }) => (
    <Card className="bg-white border-l-4 border-l-[#2C3E50]">
      <CardContent className="p-6">
        <div className="mb-4">
          <div className="flex items-start justify-between mb-3">
            <div>
              <h3 className="mb-1">{booking.service}</h3>
              <Badge className="bg-[#F39C12] hover:bg-[#F39C12]/90">
                New Request
              </Badge>
            </div>
            <p className="text-[#2ECC71] font-semibold">{booking.price}</p>
          </div>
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
          <div className="flex items-center gap-2 text-muted-foreground">
            <Phone className="w-4 h-4" />
            <span>{booking.phone}</span>
          </div>
        </div>

        <div className="space-y-2 mb-4 text-sm bg-[#ECF0F1] p-3 rounded-lg">
          <p className="font-semibold text-[#2C3E50] mb-2">Service Details:</p>
          {Object.entries(booking.details).map(([key, value]) => (
            <div key={key} className="flex items-center gap-2">
              {getServiceIcon()}
              <span className="text-muted-foreground">{key}:</span>
              <span className="font-medium text-[#2C3E50]">{value as string}</span>
            </div>
          ))}
        </div>

        <div className="flex gap-3">
          <Button
            className="flex-1 bg-[#2ECC71] hover:bg-[#2ECC71]/90"
            onClick={() => handleAcceptClick(booking.id)}
          >
            <CheckCircle className="w-4 h-4 mr-2" />
            Accept
          </Button>
          <Button
            variant="outline"
            className="flex-1 text-destructive hover:bg-destructive/10"
            onClick={() => handleDeclineBooking(booking.id)}
          >
            <XCircle className="w-4 h-4 mr-2" />
            Decline
          </Button>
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
          <h1 className="mb-2">Booking Requests</h1>
          <p className="text-muted-foreground">
            Review and respond to new booking requests for {partnerName}
          </p>
        </div>

        <Card className="mb-6 bg-gradient-to-r from-[#2C3E50] to-[#2C3E50]/90 text-white">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                  {getServiceIcon()}
                </div>
                <div>
                  <p className="text-sm opacity-90">Active Requests</p>
                  <h2 className="text-3xl font-semibold">{bookingRequests.length}</h2>
                </div>
              </div>
              <Badge className="bg-[#F39C12] hover:bg-[#F39C12] text-white px-4 py-2">
                Pending Review
              </Badge>
            </div>
          </CardContent>
        </Card>

        {bookingRequests.length > 0 ? (
          <div className="grid gap-6">
            {bookingRequests.map((booking) => (
              <BookingRequestCard key={booking.id} booking={booking} />
            ))}
          </div>
        ) : (
          <Card className="bg-white">
            <CardContent className="p-12 text-center">
              <Calendar className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
              <h3 className="mb-2">No Pending Requests</h3>
              <p className="text-muted-foreground">
                You're all caught up! New booking requests will appear here.
              </p>
            </CardContent>
          </Card>
        )}
      </div>

      {/* Employee Assignment Dialog */}
      <Dialog open={showEmployeeDialog} onOpenChange={setShowEmployeeDialog}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Users className="w-5 h-5 text-[#2C3E50]" />
              Assign Employee
            </DialogTitle>
            <DialogDescription>
              Select an employee to assign to this booking request.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="employee">Available Employees</Label>
              <Select value={selectedEmployee} onValueChange={setSelectedEmployee}>
                <SelectTrigger className="bg-white">
                  <SelectValue placeholder="Select an employee" />
                </SelectTrigger>
                <SelectContent>
                  {getEmployees().map((employee) => (
                    <SelectItem key={employee} value={employee}>
                      {employee}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            {selectedEmployee && (
              <div className="bg-[#ECF0F1] p-3 rounded-lg">
                <p className="text-sm text-[#2C3E50]">
                  <strong>Selected:</strong> {selectedEmployee}
                </p>
              </div>
            )}
          </div>
          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => {
                setShowEmployeeDialog(false);
                setSelectedEmployee("");
                setSelectedBookingId(null);
              }}
            >
              Cancel
            </Button>
            <Button
              type="button"
              className="bg-[#2ECC71] hover:bg-[#2ECC71]/90"
              onClick={handleConfirmAccept}
            >
              <CheckCircle className="w-4 h-4 mr-2" />
              Confirm Assignment
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

// Helper functions
function getServiceName(type: string, index: number): string {
  const services = {
    CareNest: ["8-Hour Home Nursing", "24-Hour Comprehensive Care"],
    NutriScan: ["Full Body Checkup", "Senior Health Package"],
    MealAura: ["Weekly Meal Plan", "Monthly Nutrition Plan"],
    RejuvaFit: ["Yoga for Seniors", "Personal Training"],
    BlissTouch: ["Hair & Makeup", "Spa & Wellness"],
  };
  return services[type as keyof typeof services]?.[index] || "Service";
}

function getServiceDetails(type: string, index: number): Record<string, string> {
  const details = {
    CareNest: [
      { "Care Type": "Post-operative care", Duration: "8 hours/day", "Patient Condition": "Recovering from knee surgery" },
      { "Care Type": "Intensive post-operative care", Duration: "24 hours", "Patient Condition": "Heart surgery recovery" },
    ],
    NutriScan: [
      { "Test Type": "Comprehensive", Duration: "2-3 hours", "Fasting Required": "Yes (12 hours)" },
      { "Test Type": "Senior wellness", Duration: "3-4 hours", "Reports": "Digital + Physical" },
    ],
    MealAura: [
      { "Meal Type": "Diabetic-friendly", Duration: "7 days", Delivery: "Daily morning" },
      { "Meal Type": "Heart-healthy", Duration: "30 days", Delivery: "Daily morning" },
    ],
    RejuvaFit: [
      { "Session Type": "Group class", Duration: "60 minutes", Frequency: "3x per week" },
      { "Session Type": "One-on-one", Duration: "45 minutes", Frequency: "2x per week" },
    ],
    BlissTouch: [
      { "Service Type": "Bridal package", Duration: "3 hours", Location: "Home service" },
      { "Service Type": "Relaxation therapy", Duration: "90 minutes", Location: "Home service" },
    ],
  };
  return details[type as keyof typeof details]?.[index] || {};
}