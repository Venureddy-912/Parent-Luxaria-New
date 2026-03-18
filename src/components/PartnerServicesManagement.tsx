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
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Textarea } from "./ui/textarea";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "./ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import { toast } from "sonner@2.0.3";
import {
  ArrowLeft,
  Plus,
  Edit,
  Trash2,
  Stethoscope,
  Activity,
  Utensils,
  Dumbbell,
  Sparkles,
} from "lucide-react";

interface PartnerServicesManagementProps {
  partnerName: string;
  serviceType: "CareNest" | "NutriScan" | "MealAura" | "RejuvaFit" | "BlissTouch";
  onBack: () => void;
}

const serviceExamplesByType = {
  CareNest: [
    "8-Hour Home Nursing",
    "12-Hour Home Nursing",
    "24-Hour Comprehensive Care",
    "Post-Surgery Care",
    "Medication Management",
    "Wound Care",
  ],
  NutriScan: [
    "Full Body Checkup",
    "Senior Health Package",
    "Cardiac Health Screening",
    "Diabetes Management Panel",
    "Bone Density Test",
    "Thyroid Function Test",
  ],
  MealAura: [
    "Weekly Meal Plan",
    "Monthly Nutrition Plan",
    "Diabetic-Friendly Meals",
    "Heart-Healthy Diet",
    "Low-Sodium Meals",
    "High-Protein Diet",
  ],
  RejuvaFit: [
    "Yoga for Seniors",
    "Personal Training",
    "Aqua Therapy",
    "Chair Exercises",
    "Balance Training",
    "Flexibility Program",
  ],
  BlissTouch: [
    "Hair & Makeup",
    "Spa & Wellness",
    "Massage Therapy",
    "Facial Treatment",
    "Manicure & Pedicure",
    "Aromatherapy",
  ],
};

export function PartnerServicesManagement({
  partnerName,
  serviceType,
  onBack,
}: PartnerServicesManagementProps) {
  const [services, setServices] = useState(getInitialServices(serviceType));
  const [showAddServiceDialog, setShowAddServiceDialog] = useState(false);
  const [showEditServiceDialog, setShowEditServiceDialog] = useState(false);
  const [selectedService, setSelectedService] = useState<any>(null);

  const [newServiceName, setNewServiceName] = useState("");
  const [newServicePrice, setNewServicePrice] = useState("");
  const [newServiceDuration, setNewServiceDuration] = useState("");
  const [newServiceDescription, setNewServiceDescription] = useState("");

  const handleAddService = () => {
    const newService = {
      id: services.length + 1,
      name: newServiceName,
      price: `₹${newServicePrice}`,
      duration: newServiceDuration,
      active: true,
      description: newServiceDescription,
    };
    setServices([...services, newService]);
    toast.success(`Service "${newServiceName}" added successfully!`, {
      duration: 2000,
      closeButton: true,
    });
    setShowAddServiceDialog(false);
    setNewServiceName("");
    setNewServicePrice("");
    setNewServiceDuration("");
    setNewServiceDescription("");
  };

  const handleEditService = (service: any) => {
    setSelectedService(service);
    setShowEditServiceDialog(true);
  };

  const handleSaveEditService = () => {
    toast.success(`Service "${selectedService.name}" updated successfully!`, {
      duration: 2000,
      closeButton: true,
    });
    setShowEditServiceDialog(false);
    setSelectedService(null);
  };

  const handleDeleteService = (service: any) => {
    if (confirm(`Are you sure you want to delete "${service.name}"?`)) {
      setServices(services.filter((s) => s.id !== service.id));
      toast.success(`Service "${service.name}" deleted successfully!`, {
        duration: 2000,
        closeButton: true,
      });
    }
  };

  const handleToggleServiceStatus = (serviceId: number) => {
    setServices(
      services.map((s) =>
        s.id === serviceId ? { ...s, active: !s.active } : s,
      ),
    );
    const service = services.find((s) => s.id === serviceId);
    toast.success(
      `Service ${service?.active ? "deactivated" : "activated"} successfully!`,
      {
        duration: 2000,
        closeButton: true,
      }
    );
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

  return (
    <div className="min-h-screen px-4 md:px-8 py-12">
      <div className="max-w-6xl mx-auto">
        <Button variant="ghost" className="mb-6" onClick={onBack}>
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Dashboard
        </Button>

        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="mb-2">My Services</h1>
              <p className="text-muted-foreground">
                Manage your service offerings for {partnerName}
              </p>
            </div>
            <Button
              className="bg-[#2C3E50] hover:bg-[#2C3E50]/90"
              onClick={() => setShowAddServiceDialog(true)}
            >
              <Plus className="w-4 h-4 mr-2" />
              Add Service
            </Button>
          </div>
        </div>

        <Card className="mb-6 bg-gradient-to-r from-[#2C3E50] to-[#2C3E50]/90 text-white">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                  {getServiceIcon()}
                </div>
                <div>
                  <p className="text-sm opacity-90">Total Services</p>
                  <h2 className="text-3xl font-semibold">{services.length}</h2>
                </div>
              </div>
              <div className="text-right">
                <p className="text-sm opacity-90">Active</p>
                <h2 className="text-3xl font-semibold">
                  {services.filter((s) => s.active).length}
                </h2>
              </div>
            </div>
          </CardContent>
        </Card>

        {services.length > 0 ? (
          <div className="space-y-4 mb-8">
            {services.map((service) => (
              <Card key={service.id} className="border-2">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3>{service.name}</h3>
                        <Badge
                          variant={service.active ? "default" : "outline"}
                          className={service.active ? "bg-[#2ECC71]" : ""}
                        >
                          {service.active ? "Active" : "Inactive"}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground mb-2">
                        {service.description}
                      </p>
                      <div className="flex items-center gap-4 text-sm">
                        <span className="text-[#2ECC71] font-semibold">
                          {service.price}
                        </span>
                        <span className="text-muted-foreground">
                          • {service.duration}
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleToggleServiceStatus(service.id)}
                      >
                        {service.active ? "Deactivate" : "Activate"}
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="text-[#2C3E50]"
                        onClick={() => handleEditService(service)}
                      >
                        <Edit className="w-4 h-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="text-red-600"
                        onClick={() => handleDeleteService(service)}
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <Card className="bg-white mb-8">
            <CardContent className="p-12 text-center">
              {getServiceIcon()}
              <h3 className="mb-2 mt-4">No Services Added</h3>
              <p className="text-muted-foreground mb-4">
                Add your first service to start receiving bookings
              </p>
              <Button
                className="bg-[#2C3E50] hover:bg-[#2C3E50]/90"
                onClick={() => setShowAddServiceDialog(true)}
              >
                <Plus className="w-4 h-4 mr-2" />
                Add Your First Service
              </Button>
            </CardContent>
          </Card>
        )}

        <Card className="bg-gradient-to-br from-[#ECF0F1] to-white">
          <CardHeader>
            <CardTitle>Suggested Services for {serviceType}</CardTitle>
            <CardDescription>Popular service offerings in your category</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
              {serviceExamplesByType[serviceType].map((example, index) => (
                <div
                  key={index}
                  className="p-3 bg-white rounded-lg border-2 border-dashed border-gray-300 text-sm text-center text-muted-foreground hover:border-[#2C3E50] hover:text-[#2C3E50] transition-colors cursor-pointer"
                  onClick={() => {
                    setNewServiceName(example);
                    setShowAddServiceDialog(true);
                  }}
                >
                  {example}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Add Service Dialog */}
      <Dialog open={showAddServiceDialog} onOpenChange={setShowAddServiceDialog}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle>Add New Service</DialogTitle>
            <DialogDescription>Create a new service offering</DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="service-name">Service Name *</Label>
              <Input
                id="service-name"
                placeholder="e.g., 8-Hour Home Nursing"
                value={newServiceName}
                onChange={(e) => setNewServiceName(e.target.value)}
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="service-price">Price (₹) *</Label>
                <Input
                  id="service-price"
                  placeholder="e.g., 2500"
                  value={newServicePrice}
                  onChange={(e) => setNewServicePrice(e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="service-duration">Duration *</Label>
                <Input
                  id="service-duration"
                  placeholder="e.g., 8 hours"
                  value={newServiceDuration}
                  onChange={(e) => setNewServiceDuration(e.target.value)}
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="service-description">Description</Label>
              <Textarea
                id="service-description"
                placeholder="Describe what's included in this service..."
                value={newServiceDescription}
                onChange={(e) => setNewServiceDescription(e.target.value)}
                rows={3}
              />
            </div>
          </div>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setShowAddServiceDialog(false)}
            >
              Cancel
            </Button>
            <Button
              className="bg-[#2C3E50] hover:bg-[#2C3E50]/90"
              onClick={handleAddService}
              disabled={
                !newServiceName || !newServicePrice || !newServiceDuration
              }
            >
              Add Service
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Edit Service Dialog */}
      <Dialog open={showEditServiceDialog} onOpenChange={setShowEditServiceDialog}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle>Edit Service</DialogTitle>
            <DialogDescription>
              Update your service details and pricing
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="edit-service-name">Service Name</Label>
              <Input
                id="edit-service-name"
                defaultValue={selectedService?.name}
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="edit-service-price">Price</Label>
                <Input
                  id="edit-service-price"
                  defaultValue={selectedService?.price}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="edit-service-duration">Duration</Label>
                <Input
                  id="edit-service-duration"
                  defaultValue={selectedService?.duration}
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="edit-service-description">Description</Label>
              <Textarea
                id="edit-service-description"
                defaultValue={selectedService?.description}
                rows={3}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="edit-service-status">Status</Label>
              <Select
                defaultValue={
                  selectedService?.active ? "active" : "inactive"
                }
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="active">Active</SelectItem>
                  <SelectItem value="inactive">Inactive</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setShowEditServiceDialog(false)}
            >
              Cancel
            </Button>
            <Button
              className="bg-[#2C3E50] hover:bg-[#2C3E50]/90"
              onClick={handleSaveEditService}
            >
              Save Changes
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

// Helper function
function getInitialServices(type: string) {
  const servicesByType = {
    CareNest: [
      { id: 1, name: "8-Hour Home Nursing", price: "₹2,500", duration: "8 hours", active: true, description: "Professional nursing care at home for 8 hours" },
      { id: 2, name: "24-Hour Comprehensive Care", price: "₹7,000", duration: "24 hours", active: true, description: "Round-the-clock nursing and care services" },
      { id: 3, name: "Post-Surgery Care", price: "₹3,500", duration: "Per session", active: true, description: "Specialized post-operative care and monitoring" },
    ],
    NutriScan: [
      { id: 1, name: "Full Body Checkup", price: "₹3,500", duration: "2-3 hours", active: true, description: "Comprehensive health screening package" },
      { id: 2, name: "Senior Health Package", price: "₹5,000", duration: "3-4 hours", active: true, description: "Specialized tests for seniors" },
      { id: 3, name: "Cardiac Health Screening", price: "₹4,000", duration: "2 hours", active: true, description: "Heart health assessment" },
    ],
    MealAura: [
      { id: 1, name: "Weekly Meal Plan", price: "₹2,800", duration: "7 days", active: true, description: "Customized weekly meal delivery" },
      { id: 2, name: "Monthly Nutrition Plan", price: "₹10,000", duration: "30 days", active: true, description: "Complete monthly meal plan with consultation" },
      { id: 3, name: "Diabetic-Friendly Meals", price: "₹3,200", duration: "7 days", active: true, description: "Sugar-controlled nutritious meals" },
    ],
    RejuvaFit: [
      { id: 1, name: "Yoga for Seniors", price: "₹1,500", duration: "60 minutes", active: true, description: "Gentle yoga sessions for flexibility" },
      { id: 2, name: "Personal Training", price: "₹2,500", duration: "45 minutes", active: true, description: "One-on-one fitness coaching" },
      { id: 3, name: "Aqua Therapy", price: "₹2,000", duration: "60 minutes", active: true, description: "Water-based exercise therapy" },
    ],
    BlissTouch: [
      { id: 1, name: "Hair & Makeup", price: "₹3,000", duration: "2 hours", active: true, description: "Professional styling services" },
      { id: 2, name: "Spa & Wellness", price: "₹5,000", duration: "3 hours", active: true, description: "Complete spa and relaxation package" },
      { id: 3, name: "Massage Therapy", price: "₹2,500", duration: "90 minutes", active: true, description: "Therapeutic massage session" },
    ],
  };
  return servicesByType[type as keyof typeof servicesByType] || [];
}
