import { useState } from "react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Textarea } from "./ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import { 
  ArrowLeft, 
  Building2, 
  Mail, 
  Phone, 
  MapPin, 
  Users, 
  Clock, 
  Award, 
  Star,
  Shield,
  Globe,
  Calendar,
  TrendingUp,
  CheckCircle,
} from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "./ui/dialog";
import { Badge } from "./ui/badge";
import { toast } from "sonner@2.0.3";

interface PartnerProfilePageProps {
  user: any;
  onBack: () => void;
  onUpdate: (userData: any) => void;
}

const SERVICE_DESCRIPTIONS: Record<string, { title: string; description: string; icon: string }> = {
  CareNest: {
    title: "CareNest - Home Nursing Care",
    description: "Professional home nursing and elderly care services",
    icon: "🏥"
  },
  NutriScan: {
    title: "NutriScan - Health Checkups",
    description: "Comprehensive health screening and diagnostic services",
    icon: "🩺"
  },
  MealAura: {
    title: "MealAura - Meal Planning",
    description: "Personalized nutrition and meal planning services",
    icon: "🍽️"
  },
  RejuvaFit: {
    title: "RejuvaFit - Fitness Training",
    description: "Customized fitness and wellness programs",
    icon: "💪"
  },
  BlissTouch: {
    title: "BlissTouch - Grooming Services",
    description: "Premium grooming and personal care services",
    icon: "✨"
  },
};

export function PartnerProfilePage({
  user,
  onBack,
  onUpdate,
}: PartnerProfilePageProps) {
  const [showPasswordDialog, setShowPasswordDialog] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  
  // Form state - Business Information
  const [organizationName, setOrganizationName] = useState(user.name || "");
  const [businessEmail, setBusinessEmail] = useState(user.email || "");
  const [contactNumber, setContactNumber] = useState(user.phone || "");
  const [businessAddress, setBusinessAddress] = useState(user.address || "");
  const [landmark, setLandmark] = useState(user.landmark || "");
  const [website, setWebsite] = useState("");
  
  // Business Details
  const [legalName, setLegalName] = useState(organizationName);
  const [organizationType, setOrganizationType] = useState<"LLP" | "Pvt Ltd" | "NGO" | "Sole Proprietor">("Pvt Ltd");
  const [yearEstablished, setYearEstablished] = useState("2020");
  const [registrationNumber, setRegistrationNumber] = useState("");
  const [gstNumber, setGstNumber] = useState("");
  
  // Service Details
  const serviceType = user.serviceType || "CareNest";
  const serviceInfo = SERVICE_DESCRIPTIONS[serviceType];
  const [teamSize, setTeamSize] = useState("25");
  const [operatingHours, setOperatingHours] = useState("Mon-Sat: 8:00 AM - 8:00 PM");
  const [serviceAvailability, setServiceAvailability] = useState<"24/7" | "Fixed Hours">("Fixed Hours");
  const [emergencySupport, setEmergencySupport] = useState(true);
  const [maxClientsPerMonth, setMaxClientsPerMonth] = useState("100");
  const [averageResponseTime, setAverageResponseTime] = useState("2 hours");
  
  // Coverage & Languages
  const [coverageAreas, setCoverageAreas] = useState("Delhi NCR, Noida, Gurgaon");
  const [languages, setLanguages] = useState("English, Hindi, Bengali");
  
  // Mock statistics
  const stats = {
    totalClients: 150,
    activeBookings: 12,
    completedServices: 450,
    rating: 4.8,
    reviews: 89,
    responseRate: "95%",
    onTimeDelivery: "98%"
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdate({ 
      name: organizationName,
      email: businessEmail, 
      phone: contactNumber, 
      address: businessAddress,
      landmark,
      website,
      legalName,
      organizationType,
      yearEstablished,
      registrationNumber,
      gstNumber,
      teamSize,
      operatingHours,
      serviceAvailability,
      emergencySupport,
      maxClientsPerMonth,
      averageResponseTime,
      coverageAreas,
      languages,
    });
    setIsEditing(false);
    toast.success("Business profile updated successfully!", {
      duration: 2000,
      closeButton: true,
    });
  };

  const handleChangePassword = () => {
    toast.success("Password changed successfully!", {
      duration: 2000,
      closeButton: true,
    });
    setShowPasswordDialog(false);
  };

  return (
    <div className="min-h-screen px-4 md:px-8 py-12 bg-gradient-to-br from-[#ECF0F1] to-white">
      <div className="max-w-6xl mx-auto">
        <Button
          variant="ghost"
          className="mb-6"
          onClick={onBack}
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Dashboard
        </Button>

        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="mb-2">Service Provider Profile</h1>
            <p className="text-muted-foreground">
              Manage your business information and service details
            </p>
          </div>
          {!isEditing && (
            <Button
              onClick={() => setIsEditing(true)}
              className="bg-[#F39C12] hover:bg-[#F39C12]/90"
            >
              Edit Profile
            </Button>
          )}
        </div>

        <div className="grid gap-6">
          {/* Service Type Banner */}
          <Card 
            className="text-white border-none"
            style={{
              background: "linear-gradient(135deg, #2C3E50 0%, #34495E 100%)",
            }}
          >
            <CardContent className="p-6">
              <div className="flex items-start gap-4">
                <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center text-3xl">
                  {serviceInfo?.icon}
                </div>
                <div className="flex-1">
                  <h2 className="text-2xl mb-2">{serviceInfo?.title}</h2>
                  <p className="text-white/80 mb-4">{serviceInfo?.description}</p>
                  
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Performance Statistics */}
          

          {/* Business Information */}
          <Card className="bg-white">
            <CardHeader>
              <div className="flex items-center gap-2">
                <Building2 className="w-5 h-5 text-[#2C3E50]" />
                <CardTitle>Business Information</CardTitle>
              </div>
              <CardDescription>
                Your organization details and contact information
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Basic Business Details */}
                <div className="space-y-4">
                  <h3 className="font-medium text-[#2C3E50] border-b pb-2">
                    Organization Details
                  </h3>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="organizationName">Organization Name</Label>
                      <Input
                        id="organizationName"
                        value={organizationName}
                        onChange={(e) => setOrganizationName(e.target.value)}
                        disabled={!isEditing}
                        className="bg-white disabled:opacity-100 disabled:cursor-default"
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="legalName">Legal Name</Label>
                      <Input
                        id="legalName"
                        value={legalName}
                        onChange={(e) => setLegalName(e.target.value)}
                        disabled={!isEditing}
                        className="bg-white disabled:opacity-100 disabled:cursor-default"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="organizationType">Organization Type</Label>
                      {isEditing ? (
                        <Select value={organizationType} onValueChange={(value: any) => setOrganizationType(value)}>
                          <SelectTrigger className="bg-white">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="Pvt Ltd">Private Limited</SelectItem>
                            <SelectItem value="LLP">LLP</SelectItem>
                            <SelectItem value="NGO">NGO</SelectItem>
                            <SelectItem value="Sole Proprietor">Sole Proprietor</SelectItem>
                          </SelectContent>
                        </Select>
                      ) : (
                        <Input
                          value={organizationType}
                          disabled
                          className="bg-white disabled:opacity-100 disabled:cursor-default"
                        />
                      )}
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="yearEstablished">Year Established</Label>
                      <Input
                        id="yearEstablished"
                        type="number"
                        value={yearEstablished}
                        onChange={(e) => setYearEstablished(e.target.value)}
                        disabled={!isEditing}
                        className="bg-white disabled:opacity-100 disabled:cursor-default"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="registrationNumber">Business Registration No.</Label>
                      <Input
                        id="registrationNumber"
                        value={registrationNumber}
                        onChange={(e) => setRegistrationNumber(e.target.value)}
                        placeholder="CIN/Registration Number"
                        disabled={!isEditing}
                        className="bg-white disabled:opacity-100 disabled:cursor-default"
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="gstNumber">GST Number</Label>
                      <Input
                        id="gstNumber"
                        value={gstNumber}
                        onChange={(e) => setGstNumber(e.target.value)}
                        placeholder="GST Registration Number"
                        disabled={!isEditing}
                        className="bg-white disabled:opacity-100 disabled:cursor-default"
                      />
                    </div>
                  </div>
                </div>

                {/* Contact Information */}
                <div className="space-y-4">
                  <h3 className="font-medium text-[#2C3E50] border-b pb-2 flex items-center gap-2">
                    <Mail className="w-4 h-4" />
                    Contact Information
                  </h3>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="businessEmail">Business Email</Label>
                      <Input
                        id="businessEmail"
                        type="email"
                        value={businessEmail}
                        onChange={(e) => setBusinessEmail(e.target.value)}
                        disabled={!isEditing}
                        className="bg-white disabled:opacity-100 disabled:cursor-default"
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="contactNumber">Contact Number</Label>
                      <Input
                        id="contactNumber"
                        type="tel"
                        value={contactNumber}
                        onChange={(e) => setContactNumber(e.target.value)}
                        placeholder="+91 9876543210"
                        disabled={!isEditing}
                        className="bg-white disabled:opacity-100 disabled:cursor-default"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="website">Website (Optional)</Label>
                    <Input
                      id="website"
                      type="url"
                      value={website}
                      onChange={(e) => setWebsite(e.target.value)}
                      placeholder="https://www.example.com"
                      disabled={!isEditing}
                      className="bg-white disabled:opacity-100 disabled:cursor-default"
                    />
                  </div>
                </div>

                {/* Address Information */}
                <div className="space-y-4">
                  <h3 className="font-medium text-[#2C3E50] border-b pb-2 flex items-center gap-2">
                    <MapPin className="w-4 h-4" />
                    Business Address
                  </h3>
                  
                  <div className="space-y-2">
                    <Label htmlFor="businessAddress">Complete Address</Label>
                    <Textarea
                      id="businessAddress"
                      value={businessAddress}
                      onChange={(e) => setBusinessAddress(e.target.value)}
                      placeholder="Enter your business address"
                      disabled={!isEditing}
                      className="bg-white min-h-[80px] disabled:opacity-100 disabled:cursor-default"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="landmark">Landmark (Optional)</Label>
                    <Input
                      id="landmark"
                      value={landmark}
                      onChange={(e) => setLandmark(e.target.value)}
                      placeholder="e.g., Near Metro Station, Opposite Mall"
                      disabled={!isEditing}
                      className="bg-white disabled:opacity-100 disabled:cursor-default"
                    />
                  </div>
                </div>

                {isEditing && (
                  <div className="flex gap-3 pt-4">
                    <Button
                      type="submit"
                      className="bg-[#F39C12] hover:bg-[#F39C12]/90"
                    >
                      Save Changes
                    </Button>
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => {
                        setIsEditing(false);
                        // Reset form values
                        setOrganizationName(user.name || "");
                        setBusinessEmail(user.email || "");
                        setContactNumber(user.phone || "");
                        setBusinessAddress(user.address || "");
                        setLandmark(user.landmark || "");
                      }}
                    >
                      Cancel
                    </Button>
                  </div>
                )}
              </form>
            </CardContent>
          </Card>

          {/* Service Details */}
          

          {/* Account Settings */}
          <Card className="bg-white">
            <CardHeader>
              <CardTitle>Account Settings</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="p-3 border rounded-lg">
                <p className="mb-1">Account Type</p>
                <p className="text-sm text-muted-foreground">
                  Service Provider - {serviceInfo?.title.split(" - ")[0]}
                </p>
              </div>
              <div className="p-3 border rounded-lg">
                <p className="mb-1">Account Status</p>
                <Badge className="bg-[#2ECC71] hover:bg-[#2ECC71]/90">
                  <CheckCircle className="w-3 h-3 mr-1" />
                  Active & Verified
                </Badge>
              </div>
              <Button
                variant="outline"
                className="w-full"
                onClick={() => setShowPasswordDialog(true)}
              >
                Change Password
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Password Change Dialog */}
      <Dialog
        open={showPasswordDialog}
        onOpenChange={setShowPasswordDialog}
      >
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Change Password</DialogTitle>
            <DialogDescription>
              Enter your new password and confirm it.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="currentPassword">Current Password</Label>
              <Input
                id="currentPassword"
                type="password"
                className="bg-white"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="newPassword">New Password</Label>
              <Input
                id="newPassword"
                type="password"
                className="bg-white"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="confirmPassword">
                Confirm Password
              </Label>
              <Input
                id="confirmPassword"
                type="password"
                className="bg-white"
              />
            </div>
          </div>
          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => setShowPasswordDialog(false)}
            >
              Cancel
            </Button>
            <Button
              type="button"
              className="bg-[#F39C12] hover:bg-[#F39C12]/90"
              onClick={handleChangePassword}
            >
              Change Password
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
