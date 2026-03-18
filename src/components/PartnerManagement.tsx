import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Textarea } from "./ui/textarea";
import { Badge } from "./ui/badge";
import { Checkbox } from "./ui/checkbox";
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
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
  Building2, 
  Users, 
  Languages, 
  Plus,
  Edit,
  Trash2,
  ArrowLeft,
  CheckCircle,
  XCircle,
  MapPin
} from "lucide-react";
import type { PartnerOrganization, ServiceCategory } from "../types";
import type { User } from "../types";

interface PartnerManagementProps {
  onBack: () => void;
  registeredPartners?: User[];
}

/**
 * MOCK DATA - Replace with API calls
 * Location: /components/PartnerManagement.tsx
 * Data structure: PartnerOrganization[]
 */
const mockPartnerOrganizations: PartnerOrganization[] = [
  {
    id: 1,
    legalName: "CareNest Healthcare Services Pvt Ltd",
    brandName: "CareNest",
    organizationType: "Pvt Ltd",
    yearEstablished: 2018,
    numberOfEmployees: 45,
    website: "www.carenest.in",
    serviceCategories: ["Home Care", "Nursing", "Emergency Support"],
    serviceType: "At-Home",
    coverageArea: ["Mumbai", "Navi Mumbai", "Thane"],
    languagesSupported: ["Hindi", "English", "Marathi"],
    emergencySupport: true
  },
  {
    id: 2,
    legalName: "RejuvaFit Wellness Solutions",
    brandName: "RejuvaFit",
    organizationType: "LLP",
    yearEstablished: 2020,
    numberOfEmployees: 28,
    website: "www.rejuvafit.com",
    serviceCategories: ["Fitness Training", "Physiotherapy"],
    serviceType: "Both",
    coverageArea: ["Delhi", "Gurgaon", "Noida"],
    languagesSupported: ["Hindi", "English", "Punjabi"],
    emergencySupport: false
  }
];

const serviceCategories: ServiceCategory[] = [
  "Home Care",
  "Nursing",
  "Physiotherapy",
  "Fitness Training",
  "Mental Therapy",
  "Nutrition",
  "Emergency Support"
];

export function PartnerManagement({ onBack, registeredPartners }: PartnerManagementProps) {
  // Convert User partners to PartnerOrganization format for display
  const convertedPartners: PartnerOrganization[] = (registeredPartners || []).map((user, index) => {
    const orgData = user.organizationData;
    if (!orgData) return null;
    
    return {
      id: mockPartnerOrganizations.length + index + 1,
      legalName: orgData.legalName,
      brandName: orgData.brandName,
      organizationType: orgData.organizationType,
      yearEstablished: orgData.yearEstablished,
      numberOfEmployees: orgData.numberOfEmployees,
      website: orgData.website,
      serviceCategories: orgData.serviceCategories as ServiceCategory[],
      serviceType: orgData.serviceType,
      coverageArea: orgData.coverageArea,
      languagesSupported: orgData.languagesSupported,
      emergencySupport: orgData.emergencySupport
    };
  }).filter(Boolean) as PartnerOrganization[];

  // Combine mock data with registered partners
  const [partners, setPartners] = useState<PartnerOrganization[]>([...mockPartnerOrganizations, ...convertedPartners]);
  const [showAddDialog, setShowAddDialog] = useState(false);
  const [showEditDialog, setShowEditDialog] = useState(false);
  const [selectedPartner, setSelectedPartner] = useState<PartnerOrganization | null>(null);
  
  // Form state
  const [formData, setFormData] = useState({
    legalName: "",
    brandName: "",
    organizationType: "Pvt Ltd" as "LLP" | "Pvt Ltd" | "NGO" | "Sole Proprietor",
    yearEstablished: new Date().getFullYear(),
    numberOfEmployees: 0,
    website: "",
    serviceCategories: [] as ServiceCategory[],
    serviceType: "At-Home" as "At-Home" | "Online" | "Both",
    coverageArea: "",
    languagesSupported: "",
    emergencySupport: false
  });

  const resetForm = () => {
    setFormData({
      legalName: "",
      brandName: "",
      organizationType: "Pvt Ltd",
      yearEstablished: new Date().getFullYear(),
      numberOfEmployees: 0,
      website: "",
      serviceCategories: [],
      serviceType: "At-Home",
      coverageArea: "",
      languagesSupported: "",
      emergencySupport: false
    });
  };

  const handleAddPartner = () => {
    const newPartner: PartnerOrganization = {
      id: partners.length + 1,
      legalName: formData.legalName,
      brandName: formData.brandName,
      organizationType: formData.organizationType,
      yearEstablished: formData.yearEstablished,
      numberOfEmployees: formData.numberOfEmployees,
      website: formData.website,
      serviceCategories: formData.serviceCategories,
      serviceType: formData.serviceType,
      coverageArea: formData.coverageArea.split(",").map(area => area.trim()),
      languagesSupported: formData.languagesSupported.split(",").map(lang => lang.trim()),
      emergencySupport: formData.emergencySupport
    };

    setPartners([...partners, newPartner]);
    toast.success(`Partner \"${formData.brandName}\" added successfully!`, {
      duration: 2000,
      closeButton: true,
    });
    setShowAddDialog(false);
    resetForm();
  };

  const handleEditPartner = (partner: PartnerOrganization) => {
    setSelectedPartner(partner);
    setFormData({
      legalName: partner.legalName,
      brandName: partner.brandName,
      organizationType: partner.organizationType,
      yearEstablished: partner.yearEstablished,
      numberOfEmployees: partner.numberOfEmployees,
      website: partner.website || "",
      serviceCategories: partner.serviceCategories,
      serviceType: partner.serviceType,
      coverageArea: partner.coverageArea.join(", "),
      languagesSupported: partner.languagesSupported.join(", "),
      emergencySupport: partner.emergencySupport
    });
    setShowEditDialog(true);
  };

  const handleSaveEdit = () => {
    if (!selectedPartner) return;

    const updatedPartners = partners.map(p => {
      if (p.id === selectedPartner.id) {
        return {
          ...p,
          legalName: formData.legalName,
          brandName: formData.brandName,
          organizationType: formData.organizationType,
          yearEstablished: formData.yearEstablished,
          numberOfEmployees: formData.numberOfEmployees,
          website: formData.website,
          serviceCategories: formData.serviceCategories,
          serviceType: formData.serviceType,
          coverageArea: formData.coverageArea.split(",").map(area => area.trim()),
          languagesSupported: formData.languagesSupported.split(",").map(lang => lang.trim()),
          emergencySupport: formData.emergencySupport
        };
      }
      return p;
    });

    setPartners(updatedPartners);
    toast.success(`Partner \"${formData.brandName}\" updated successfully!`, {
      duration: 2000,
      closeButton: true,
    });
    setShowEditDialog(false);
    setSelectedPartner(null);
    resetForm();
  };

  const handleDeletePartner = (partner: PartnerOrganization) => {
    if (confirm(`Are you sure you want to delete ${partner.brandName}?`)) {
      setPartners(partners.filter(p => p.id !== partner.id));
      toast.success(`Partner \"${partner.brandName}\" deleted successfully!`, {
        duration: 2000,
        closeButton: true,
      });
    }
  };

  const toggleServiceCategory = (category: ServiceCategory) => {
    setFormData(prev => ({
      ...prev,
      serviceCategories: prev.serviceCategories.includes(category)
        ? prev.serviceCategories.filter(c => c !== category)
        : [...prev.serviceCategories, category]
    }));
  };

  return (
    <div className="min-h-screen bg-[#ECF0F1]">
      {/* Header */}
      <div className="bg-[#2C3E50] text-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Button
                variant="ghost"
                size="sm"
                onClick={onBack}
                className="text-white hover:bg-white/10"
              >
                <ArrowLeft className="w-5 h-5" />
              </Button>
              <div>
                <h1 className="text-[28px] font-semibold">Partner Organization Management</h1>
                <p className="text-sm text-white/80 mt-1">Manage service partner organizations and their capabilities</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Button 
                className="bg-[#2ECC71] hover:bg-[#27AE60] text-white"
                onClick={() => setShowAddDialog(true)}
              >
                <Plus className="w-4 h-4 mr-2" />
                Add New Partner
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-8">
        {/* Partner Organizations List */}
        <Card>
          <CardHeader className="pb-6">
            <CardTitle className="text-[20px] font-semibold">Registered Partner Organizations</CardTitle>
            <CardDescription>View and manage all partner organizations on the platform</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {partners.map((partner) => (
                <Card key={partner.id} className="border-l-4 border-l-[#2C3E50]">
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h3 className="text-xl font-semibold text-[#2C3E50]">{partner.brandName}</h3>
                        <p className="text-sm text-muted-foreground">{partner.legalName}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleEditPartner(partner)}
                          className="text-[#2C3E50]"
                        >
                          <Edit className="w-4 h-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => handleDeletePartner(partner)}
                          className="text-red-600"
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                      {/* Business Identity */}
                      <div className="space-y-3">
                        <h4 className="font-medium text-[#2C3E50] flex items-center gap-2">
                          <Building2 className="w-4 h-4" />
                          Business Identity
                        </h4>
                        <div className="space-y-2 text-sm">
                          <div>
                            <span className="text-muted-foreground">Type:</span>{" "}
                            <Badge variant="outline">{partner.organizationType}</Badge>
                          </div>
                          <div>
                            <span className="text-muted-foreground">Established:</span> {partner.yearEstablished}
                          </div>
                          <div>
                            <span className="text-muted-foreground">Employees:</span> {partner.numberOfEmployees}
                          </div>
                          {partner.website && (
                            <div>
                              <span className="text-muted-foreground">Website:</span>{" "}
                              <a href={`https://${partner.website}`} target="_blank" rel="noopener noreferrer" className="text-[#2C3E50] hover:underline">
                                {partner.website}
                              </a>
                            </div>
                          )}
                        </div>
                      </div>

                      {/* Service Capabilities */}
                      <div className="space-y-3">
                        <h4 className="font-medium text-[#2C3E50] flex items-center gap-2">
                          <Users className="w-4 h-4" />
                          Service Capabilities
                        </h4>
                        <div className="space-y-2 text-sm">
                          <div>
                            <span className="text-muted-foreground">Categories:</span>
                            <div className="flex flex-wrap gap-1 mt-1">
                              {partner.serviceCategories.map((cat) => (
                                <Badge key={cat} variant="secondary" className="text-xs">
                                  {cat}
                                </Badge>
                              ))}
                            </div>
                          </div>
                          <div>
                            <span className="text-muted-foreground">Service Type:</span>{" "}
                            <Badge variant="outline">{partner.serviceType}</Badge>
                          </div>
                          <div className="flex items-center gap-2">
                            <span className="text-muted-foreground">Emergency Support:</span>
                            {partner.emergencySupport ? (
                              <CheckCircle className="w-4 h-4 text-[#2ECC71]" />
                            ) : (
                              <XCircle className="w-4 h-4 text-muted-foreground" />
                            )}
                          </div>
                        </div>
                      </div>

                      {/* Operations */}
                      <div className="space-y-3">
                        <h4 className="font-medium text-[#2C3E50] flex items-center gap-2">
                          <MapPin className="w-4 h-4" />
                          Service Operations
                        </h4>
                        <div className="space-y-2 text-sm">
                          <div>
                            <span className="text-muted-foreground">Coverage:</span>
                            <div className="flex flex-wrap gap-1 mt-1">
                              {partner.coverageArea.slice(0, 3).map((area, idx) => (
                                <Badge key={idx} variant="outline" className="text-xs">
                                  {area}
                                </Badge>
                              ))}
                              {partner.coverageArea.length > 3 && (
                                <Badge variant="outline" className="text-xs">
                                  +{partner.coverageArea.length - 3} more
                                </Badge>
                              )}
                            </div>
                          </div>
                          <div>
                            <span className="text-muted-foreground flex items-center gap-1">
                              <Languages className="w-3 h-3" />
                              Languages:
                            </span>
                            <span className="ml-1">{partner.languagesSupported.join(", ")}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Add Partner Dialog */}
      <Dialog open={showAddDialog} onOpenChange={setShowAddDialog}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Add New Partner Organization</DialogTitle>
            <DialogDescription>
              Enter the details for the new partner organization
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-6 py-4">
            {/* Business Identity Details */}
            <div className="space-y-4">
              <h3 className="text-[20px] font-semibold text-[#2C3E50]">Business Identity Details</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Legal Registered Name *</Label>
                  <Input
                    value={formData.legalName}
                    onChange={(e) => setFormData({ ...formData, legalName: e.target.value })}
                    placeholder="Enter legal name"
                  />
                </div>
                
                <div className="space-y-2">
                  <Label>Brand Name *</Label>
                  <Input
                    value={formData.brandName}
                    onChange={(e) => setFormData({ ...formData, brandName: e.target.value })}
                    placeholder="Enter brand name"
                  />
                </div>

                <div className="space-y-2">
                  <Label>Organization Type *</Label>
                  <Select
                    value={formData.organizationType}
                    onValueChange={(value: any) => setFormData({ ...formData, organizationType: value })}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="LLP">LLP</SelectItem>
                      <SelectItem value="Pvt Ltd">Pvt Ltd</SelectItem>
                      <SelectItem value="NGO">NGO</SelectItem>
                      <SelectItem value="Sole Proprietor">Sole Proprietor</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label>Year of Establishment *</Label>
                  <Input
                    type="number"
                    value={formData.yearEstablished}
                    onChange={(e) => setFormData({ ...formData, yearEstablished: parseInt(e.target.value) })}
                    placeholder="2020"
                  />
                </div>

                <div className="space-y-2">
                  <Label>Number of Employees *</Label>
                  <Input
                    type="number"
                    value={formData.numberOfEmployees}
                    onChange={(e) => setFormData({ ...formData, numberOfEmployees: parseInt(e.target.value) })}
                    placeholder="10"
                  />
                </div>

                <div className="space-y-2">
                  <Label>Website (Optional)</Label>
                  <Input
                    value={formData.website}
                    onChange={(e) => setFormData({ ...formData, website: e.target.value })}
                    placeholder="www.example.com"
                  />
                </div>
              </div>
            </div>

            {/* Service Capability Details */}
            <div className="space-y-4">
              <h3 className="text-[20px] font-semibold text-[#2C3E50]">Service Capability Details</h3>
              
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label>Categories Offered (Multi-select) *</Label>
                  <div className="grid grid-cols-2 gap-3">
                    {serviceCategories.map((category) => (
                      <div key={category} className="flex items-center space-x-2">
                        <Checkbox
                          id={category}
                          checked={formData.serviceCategories.includes(category)}
                          onCheckedChange={() => toggleServiceCategory(category)}
                        />
                        <label
                          htmlFor={category}
                          className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                        >
                          {category}
                        </label>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="space-y-2">
                  <Label>Service Type *</Label>
                  <Select
                    value={formData.serviceType}
                    onValueChange={(value: any) => setFormData({ ...formData, serviceType: value })}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="At-Home">At-Home</SelectItem>
                      <SelectItem value="Online">Online</SelectItem>
                      <SelectItem value="Both">Both</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>

            {/* Service Operational Details */}
            <div className="space-y-4">
              <h3 className="text-[20px] font-semibold text-[#2C3E50]">Service Operations</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Service Coverage Area (Cities / PIN Codes) *</Label>
                  <Textarea
                    value={formData.coverageArea}
                    onChange={(e) => setFormData({ ...formData, coverageArea: e.target.value })}
                    placeholder="Mumbai, Pune, Bangalore (comma-separated)"
                    rows={3}
                  />
                </div>

                <div className="space-y-2">
                  <Label>Languages Supported *</Label>
                  <Textarea
                    value={formData.languagesSupported}
                    onChange={(e) => setFormData({ ...formData, languagesSupported: e.target.value })}
                    placeholder="Hindi, English, Marathi (comma-separated)"
                    rows={3}
                  />
                </div>

                <div className="space-y-2 flex items-center gap-2 pt-8 md:col-span-2">
                  <Checkbox
                    id="emergencySupport"
                    checked={formData.emergencySupport}
                    onCheckedChange={(checked) => setFormData({ ...formData, emergencySupport: checked as boolean })}
                  />
                  <label htmlFor="emergencySupport" className="text-sm font-medium">
                    24/7 Emergency Support Available
                  </label>
                </div>
              </div>
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => { setShowAddDialog(false); resetForm(); }}>
              Cancel
            </Button>
            <Button 
              onClick={handleAddPartner}
              className="bg-[#2ECC71] hover:bg-[#27AE60]"
              disabled={!formData.legalName || !formData.brandName || formData.serviceCategories.length === 0}
            >
              Add Partner
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Edit Partner Dialog */}
      <Dialog open={showEditDialog} onOpenChange={setShowEditDialog}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Edit Partner Organization</DialogTitle>
            <DialogDescription>
              Update the partner organization details
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-6 py-4">
            {/* Business Identity Details */}
            <div className="space-y-4">
              <h3 className="text-[20px] font-semibold text-[#2C3E50]">Business Identity Details</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Legal Registered Name *</Label>
                  <Input
                    value={formData.legalName}
                    onChange={(e) => setFormData({ ...formData, legalName: e.target.value })}
                    placeholder="Enter legal name"
                  />
                </div>
                
                <div className="space-y-2">
                  <Label>Brand Name *</Label>
                  <Input
                    value={formData.brandName}
                    onChange={(e) => setFormData({ ...formData, brandName: e.target.value })}
                    placeholder="Enter brand name"
                  />
                </div>

                <div className="space-y-2">
                  <Label>Organization Type *</Label>
                  <Select
                    value={formData.organizationType}
                    onValueChange={(value: any) => setFormData({ ...formData, organizationType: value })}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="LLP">LLP</SelectItem>
                      <SelectItem value="Pvt Ltd">Pvt Ltd</SelectItem>
                      <SelectItem value="NGO">NGO</SelectItem>
                      <SelectItem value="Sole Proprietor">Sole Proprietor</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label>Year of Establishment *</Label>
                  <Input
                    type="number"
                    value={formData.yearEstablished}
                    onChange={(e) => setFormData({ ...formData, yearEstablished: parseInt(e.target.value) })}
                    placeholder="2020"
                  />
                </div>

                <div className="space-y-2">
                  <Label>Number of Employees *</Label>
                  <Input
                    type="number"
                    value={formData.numberOfEmployees}
                    onChange={(e) => setFormData({ ...formData, numberOfEmployees: parseInt(e.target.value) })}
                    placeholder="10"
                  />
                </div>

                <div className="space-y-2">
                  <Label>Website (Optional)</Label>
                  <Input
                    value={formData.website}
                    onChange={(e) => setFormData({ ...formData, website: e.target.value })}
                    placeholder="www.example.com"
                  />
                </div>
              </div>
            </div>

            {/* Service Capability Details */}
            <div className="space-y-4">
              <h3 className="text-[20px] font-semibold text-[#2C3E50]">Service Capability Details</h3>
              
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label>Categories Offered (Multi-select) *</Label>
                  <div className="grid grid-cols-2 gap-3">
                    {serviceCategories.map((category) => (
                      <div key={category} className="flex items-center space-x-2">
                        <Checkbox
                          id={`edit-${category}`}
                          checked={formData.serviceCategories.includes(category)}
                          onCheckedChange={() => toggleServiceCategory(category)}
                        />
                        <label
                          htmlFor={`edit-${category}`}
                          className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                        >
                          {category}
                        </label>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="space-y-2">
                  <Label>Service Type *</Label>
                  <Select
                    value={formData.serviceType}
                    onValueChange={(value: any) => setFormData({ ...formData, serviceType: value })}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="At-Home">At-Home</SelectItem>
                      <SelectItem value="Online">Online</SelectItem>
                      <SelectItem value="Both">Both</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>

            {/* Service Operational Details */}
            <div className="space-y-4">
              <h3 className="text-[20px] font-semibold text-[#2C3E50]">Service Operations</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Service Coverage Area (Cities / PIN Codes) *</Label>
                  <Textarea
                    value={formData.coverageArea}
                    onChange={(e) => setFormData({ ...formData, coverageArea: e.target.value })}
                    placeholder="Mumbai, Pune, Bangalore (comma-separated)"
                    rows={3}
                  />
                </div>

                <div className="space-y-2">
                  <Label>Languages Supported *</Label>
                  <Textarea
                    value={formData.languagesSupported}
                    onChange={(e) => setFormData({ ...formData, languagesSupported: e.target.value })}
                    placeholder="Hindi, English, Marathi (comma-separated)"
                    rows={3}
                  />
                </div>

                <div className="space-y-2 flex items-center gap-2 pt-8 md:col-span-2">
                  <Checkbox
                    id="edit-emergencySupport"
                    checked={formData.emergencySupport}
                    onCheckedChange={(checked) => setFormData({ ...formData, emergencySupport: checked as boolean })}
                  />
                  <label htmlFor="edit-emergencySupport" className="text-sm font-medium">
                    24/7 Emergency Support Available
                  </label>
                </div>
              </div>
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => { setShowEditDialog(false); resetForm(); }}>
              Cancel
            </Button>
            <Button 
              onClick={handleSaveEdit}
              className="bg-[#2ECC71] hover:bg-[#27AE60]"
              disabled={!formData.legalName || !formData.brandName || formData.serviceCategories.length === 0}
            >
              Save Changes
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
