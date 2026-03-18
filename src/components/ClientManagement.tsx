import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Badge } from "./ui/badge";
import { Textarea } from "./ui/textarea";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "./ui/table";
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
  UserPlus, 
  Edit,
  Trash2,
  ArrowLeft,
  Search,
  Phone,
  User,
  MapPin
} from "lucide-react";
import type { Client } from "../types";
import { apiService } from "../utils/apiService";

// ============================================================================
// API INTEGRATION FLAG
// ============================================================================
const USE_REAL_API = false; // Set to true when Django backend is ready

interface ClientManagementProps {
  onBack: () => void;
}

/**
 * MOCK DATA - Replace with API calls
 * Location: /components/ClientManagement.tsx
 * Data structure: Client[]
 */
const mockClients: Client[] = [
  {
    id: 1,
    fullName: "Ramesh Gupta",
    age: 72,
    gender: "Male",
    dateOfBirth: "1952-03-15",
    bloodGroup: "O+",
    governmentId: "AADHAAR-1234-5678-9012",
    address: "123, Green Park, Andheri West, Mumbai - 400053",
    landmark: "Near Metro Station",
    primaryEmergencyContact: {
      contactName: "Suresh Gupta",
      relationship: "Son",
      phone: "+91 98765 43210"
    },
    secondaryEmergencyContact: {
      contactName: "Meera Gupta",
      relationship: "Daughter",
      phone: "+91 98765 43211"
    },
    assignedPartner: "CareNest"
  },
  {
    id: 2,
    fullName: "Lakshmi Iyer",
    age: 68,
    gender: "Female",
    dateOfBirth: "1956-07-22",
    bloodGroup: "B+",
    governmentId: "AADHAAR-2345-6789-0123",
    address: "45, Coral Apartments, Bandra East, Mumbai - 400051",
    landmark: "Opposite City Hospital",
    primaryEmergencyContact: {
      contactName: "Raj Iyer",
      relationship: "Son",
      phone: "+91 98765 43212"
    },
    assignedPartner: "CareNest"
  }
];

export function ClientManagement({ onBack }: ClientManagementProps) {
  const [clients, setClients] = useState<Client[]>(USE_REAL_API ? [] : mockClients);
  const [showAddDialog, setShowAddDialog] = useState(false);
  const [showEditDialog, setShowEditDialog] = useState(false);
  const [selectedClient, setSelectedClient] = useState<Client | null>(null);
  const [searchQuery, setSearchQuery] = useState("");

  // Form state
  const [formData, setFormData] = useState({
    fullName: "",
    age: 0,
    gender: "Male" as "Male" | "Female" | "Other",
    dateOfBirth: "",
    bloodGroup: "",
    governmentId: "",
    address: "",
    landmark: "",
    primaryContactName: "",
    primaryRelationship: "",
    primaryPhone: "",
    secondaryContactName: "",
    secondaryRelationship: "",
    secondaryPhone: "",
    assignedPartner: ""
  });

  const resetForm = () => {
    setFormData({
      fullName: "",
      age: 0,
      gender: "Male",
      dateOfBirth: "",
      bloodGroup: "",
      governmentId: "",
      address: "",
      landmark: "",
      primaryContactName: "",
      primaryRelationship: "",
      primaryPhone: "",
      secondaryContactName: "",
      secondaryRelationship: "",
      secondaryPhone: "",
      assignedPartner: ""
    });
  };

  const handleAddClient = async () => {
    try {
      const clientData: Client = {
        id: 0, // Will be assigned by backend
        fullName: formData.fullName,
        age: formData.age,
        gender: formData.gender,
        dateOfBirth: formData.dateOfBirth,
        bloodGroup: formData.bloodGroup || undefined,
        governmentId: formData.governmentId || undefined,
        address: formData.address,
        landmark: formData.landmark || undefined,
        primaryEmergencyContact: {
          contactName: formData.primaryContactName,
          relationship: formData.primaryRelationship,
          phone: formData.primaryPhone
        },
        secondaryEmergencyContact: formData.secondaryContactName ? {
          contactName: formData.secondaryContactName,
          relationship: formData.secondaryRelationship,
          phone: formData.secondaryPhone
        } : undefined,
        assignedPartner: formData.assignedPartner || undefined
      };

      if (USE_REAL_API) {
        // API call - adapters handle snake_case conversion automatically
        const createdClient = await apiService.clients.create(clientData);
        setClients([...clients, createdClient]);
        toast.success(`Client "${createdClient.fullName}" added successfully!`);
      } else {
        // Mock - local state update
        const newClient = { ...clientData, id: clients.length + 1 };
        setClients([...clients, newClient]);
        toast.success(`Client "${formData.fullName}" added successfully!`);
      }

      setShowAddDialog(false);
      resetForm();
    } catch (error: any) {
      toast.error(error.message || "Failed to add client");
    }
  };

  const handleEditClient = (client: Client) => {
    setSelectedClient(client);
    setFormData({
      fullName: client.fullName,
      age: client.age,
      gender: client.gender,
      dateOfBirth: client.dateOfBirth,
      bloodGroup: client.bloodGroup || "",
      governmentId: client.governmentId || "",
      address: client.address,
      landmark: client.landmark || "",
      primaryContactName: client.primaryEmergencyContact.contactName,
      primaryRelationship: client.primaryEmergencyContact.relationship,
      primaryPhone: client.primaryEmergencyContact.phone,
      secondaryContactName: client.secondaryEmergencyContact?.contactName || "",
      secondaryRelationship: client.secondaryEmergencyContact?.relationship || "",
      secondaryPhone: client.secondaryEmergencyContact?.phone || "",
      assignedPartner: client.assignedPartner || ""
    });
    setShowEditDialog(true);
  };

  const handleSaveEdit = async () => {
    if (!selectedClient) return;

    try {
      const clientData: Client = {
        ...selectedClient,
        fullName: formData.fullName,
        age: formData.age,
        gender: formData.gender,
        dateOfBirth: formData.dateOfBirth,
        bloodGroup: formData.bloodGroup || undefined,
        governmentId: formData.governmentId || undefined,
        address: formData.address,
        landmark: formData.landmark || undefined,
        primaryEmergencyContact: {
          contactName: formData.primaryContactName,
          relationship: formData.primaryRelationship,
          phone: formData.primaryPhone
        },
        secondaryEmergencyContact: formData.secondaryContactName ? {
          contactName: formData.secondaryContactName,
          relationship: formData.secondaryRelationship,
          phone: formData.secondaryPhone
        } : undefined,
        assignedPartner: formData.assignedPartner || undefined
      };

      if (USE_REAL_API) {
        // API call - adapters handle snake_case conversion automatically
        const updatedClient = await apiService.clients.update(selectedClient.id, clientData);
        setClients(clients.map(cli => cli.id === selectedClient.id ? updatedClient : cli));
        toast.success(`Client "${updatedClient.fullName}" updated successfully!`);
      } else {
        // Mock - local state update
        setClients(clients.map(cli => cli.id === selectedClient.id ? clientData : cli));
        toast.success(`Client "${formData.fullName}" updated successfully!`);
      }

      setShowEditDialog(false);
      setSelectedClient(null);
      resetForm();
    } catch (error: any) {
      toast.error(error.message || "Failed to update client");
    }
  };

  const handleDeleteClient = async (client: Client) => {
    if (!confirm(`Are you sure you want to delete ${client.fullName}?`)) return;

    try {
      if (USE_REAL_API) {
        // API call - adapters handle conversion automatically
        await apiService.clients.delete(client.id);
        setClients(clients.filter(cli => cli.id !== client.id));
        toast.success(`Client "${client.fullName}" deleted successfully!`);
      } else {
        // Mock - local state update
        setClients(clients.filter(cli => cli.id !== client.id));
        toast.success(`Client "${client.fullName}" deleted successfully!`);
      }
    } catch (error: any) {
      toast.error(error.message || "Failed to delete client");
    }
  };

  const filteredClients = clients.filter(cli =>
    cli.fullName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    cli.address.toLowerCase().includes(searchQuery.toLowerCase()) ||
    cli.assignedPartner?.toLowerCase().includes(searchQuery.toLowerCase())
  );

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
                <h1 className="text-[28px] font-semibold">Client Management</h1>
                <p className="text-sm text-white/80 mt-1">Manage client profiles and emergency contacts</p>
              </div>
            </div>
            <Button 
              className="bg-[#2ECC71] hover:bg-[#27AE60] text-white"
              onClick={() => setShowAddDialog(true)}
            >
              <UserPlus className="w-4 h-4 mr-2" />
              Add Client
            </Button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-8">
        <Card>
          <CardHeader className="pb-6">
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-[20px] font-semibold">Client Directory</CardTitle>
                <CardDescription>View and manage all registered clients (parents/seniors)</CardDescription>
              </div>
              <Badge variant="outline" className="text-base">
                Total: {clients.length}
              </Badge>
            </div>
            <div className="flex items-center gap-4 pt-4">
              <div className="relative flex-1 max-w-md">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  placeholder="Search clients..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {filteredClients.length === 0 ? (
                <div className="text-center text-muted-foreground py-12">
                  No clients found
                </div>
              ) : (
                filteredClients.map((client) => (
                  <Card key={client.id} className="border-l-4 border-l-[#2ECC71]">
                    <CardContent className="p-6">
                      <div className="flex items-start justify-between mb-4">
                        <div>
                          <h3 className="text-xl font-semibold text-[#2C3E50]">{client.fullName}</h3>
                          <div className="flex items-center gap-2 mt-1">
                            <Badge variant="outline">{client.gender}</Badge>
                            <Badge variant="outline">{client.age} years</Badge>
                            {client.bloodGroup && (
                              <Badge variant="secondary">{client.bloodGroup}</Badge>
                            )}
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleEditClient(client)}
                            className="text-[#2C3E50]"
                          >
                            <Edit className="w-4 h-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => handleDeleteClient(client)}
                            className="text-red-600"
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {/* Basic Identity */}
                        <div className="space-y-3">
                          <h4 className="font-medium text-[#2C3E50] flex items-center gap-2">
                            <User className="w-4 h-4" />
                            Basic Identity
                          </h4>
                          <div className="space-y-2 text-sm">
                            <div>
                              <span className="text-muted-foreground">Date of Birth:</span> {client.dateOfBirth}
                            </div>
                            {client.governmentId && (
                              <div>
                                <span className="text-muted-foreground">Govt ID:</span>{" "}
                                <span className="font-mono text-xs">{client.governmentId}</span>
                              </div>
                            )}
                            {client.assignedPartner && (
                              <div>
                                <span className="text-muted-foreground">Assigned Partner:</span>{" "}
                                <Badge variant="outline">{client.assignedPartner}</Badge>
                              </div>
                            )}
                          </div>
                        </div>

                        {/* Address */}
                        <div className="space-y-3">
                          <h4 className="font-medium text-[#2C3E50] flex items-center gap-2">
                            <MapPin className="w-4 h-4" />
                            Address
                          </h4>
                          <div className="space-y-2 text-sm">
                            <div className="text-muted-foreground">{client.address}</div>
                            {client.landmark && (
                              <div>
                                <span className="text-muted-foreground">Landmark:</span> {client.landmark}
                              </div>
                            )}
                          </div>
                        </div>

                        {/* Emergency Contacts */}
                        <div className="space-y-3">
                          <h4 className="font-medium text-[#2C3E50] flex items-center gap-2">
                            <Phone className="w-4 h-4" />
                            Emergency Contacts
                          </h4>
                          <div className="space-y-3 text-sm">
                            <div className="bg-[#ECF0F1] p-3 rounded">
                              <div className="font-medium mb-1">Primary Contact</div>
                              <div className="text-muted-foreground">{client.primaryEmergencyContact.contactName}</div>
                              <div className="text-xs text-muted-foreground">{client.primaryEmergencyContact.relationship}</div>
                              <div className="text-[#2C3E50] font-medium mt-1">{client.primaryEmergencyContact.phone}</div>
                            </div>
                            {client.secondaryEmergencyContact && (
                              <div className="bg-[#ECF0F1] p-3 rounded">
                                <div className="font-medium mb-1">Secondary Contact</div>
                                <div className="text-muted-foreground">{client.secondaryEmergencyContact.contactName}</div>
                                <div className="text-xs text-muted-foreground">{client.secondaryEmergencyContact.relationship}</div>
                                <div className="text-[#2C3E50] font-medium mt-1">{client.secondaryEmergencyContact.phone}</div>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))
              )}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Add Client Dialog */}
      <Dialog open={showAddDialog} onOpenChange={setShowAddDialog}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Add New Client</DialogTitle>
            <DialogDescription>
              Enter the details for the new client
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-6 py-4">
            {/* Basic Identity Details */}
            <div className="space-y-4">
              <h3 className="text-[20px] font-semibold text-[#2C3E50]">Basic Identity Details</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Full Name *</Label>
                  <Input
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    placeholder="Enter full name"
                  />
                </div>
                
                <div className="space-y-2">
                  <Label>Age *</Label>
                  <Input
                    type="number"
                    value={formData.age || ""}
                    onChange={(e) => setFormData({ ...formData, age: parseInt(e.target.value) || 0 })}
                    placeholder="Enter age"
                  />
                </div>

                <div className="space-y-2">
                  <Label>Gender *</Label>
                  <Select
                    value={formData.gender}
                    onValueChange={(value: any) => setFormData({ ...formData, gender: value })}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Male">Male</SelectItem>
                      <SelectItem value="Female">Female</SelectItem>
                      <SelectItem value="Other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label>Date of Birth *</Label>
                  <Input
                    type="date"
                    value={formData.dateOfBirth}
                    onChange={(e) => setFormData({ ...formData, dateOfBirth: e.target.value })}
                  />
                </div>

                <div className="space-y-2">
                  <Label>Blood Group (Optional)</Label>
                  <Input
                    value={formData.bloodGroup}
                    onChange={(e) => setFormData({ ...formData, bloodGroup: e.target.value })}
                    placeholder="e.g., O+, A+, B-"
                  />
                </div>

                <div className="space-y-2">
                  <Label>Aadhaar / Government ID (Optional)</Label>
                  <Input
                    value={formData.governmentId}
                    onChange={(e) => setFormData({ ...formData, governmentId: e.target.value })}
                    placeholder="Enter government ID"
                  />
                </div>

                <div className="space-y-2 md:col-span-2">
                  <Label>Address (Full) *</Label>
                  <Textarea
                    value={formData.address}
                    onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                    placeholder="Enter complete address"
                    rows={3}
                  />
                </div>

                <div className="space-y-2 md:col-span-2">
                  <Label>Landmark (Optional)</Label>
                  <Input
                    value={formData.landmark}
                    onChange={(e) => setFormData({ ...formData, landmark: e.target.value })}
                    placeholder="e.g., Near Metro Station, Opposite Hospital"
                  />
                </div>

                <div className="space-y-2">
                  <Label>Assigned Partner (Optional)</Label>
                  <Input
                    value={formData.assignedPartner}
                    onChange={(e) => setFormData({ ...formData, assignedPartner: e.target.value })}
                    placeholder="Partner organization name"
                  />
                </div>
              </div>
            </div>

            {/* Primary Emergency Contact */}
            <div className="space-y-4">
              <h3 className="text-[20px] font-semibold text-[#2C3E50]">Primary Emergency Contact</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label>Contact Name *</Label>
                  <Input
                    value={formData.primaryContactName}
                    onChange={(e) => setFormData({ ...formData, primaryContactName: e.target.value })}
                    placeholder="Enter name"
                  />
                </div>

                <div className="space-y-2">
                  <Label>Relationship *</Label>
                  <Input
                    value={formData.primaryRelationship}
                    onChange={(e) => setFormData({ ...formData, primaryRelationship: e.target.value })}
                    placeholder="e.g., Son, Daughter"
                  />
                </div>

                <div className="space-y-2">
                  <Label>Phone Number *</Label>
                  <Input
                    value={formData.primaryPhone}
                    onChange={(e) => setFormData({ ...formData, primaryPhone: e.target.value })}
                    placeholder="+91 98765 43210"
                  />
                </div>
              </div>
            </div>

            {/* Secondary Emergency Contact */}
            <div className="space-y-4">
              <h3 className="text-[20px] font-semibold text-[#2C3E50]">Secondary Emergency Contact (Optional)</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label>Contact Name</Label>
                  <Input
                    value={formData.secondaryContactName}
                    onChange={(e) => setFormData({ ...formData, secondaryContactName: e.target.value })}
                    placeholder="Enter name"
                  />
                </div>

                <div className="space-y-2">
                  <Label>Relationship</Label>
                  <Input
                    value={formData.secondaryRelationship}
                    onChange={(e) => setFormData({ ...formData, secondaryRelationship: e.target.value })}
                    placeholder="e.g., Daughter, Sibling"
                  />
                </div>

                <div className="space-y-2">
                  <Label>Phone Number</Label>
                  <Input
                    value={formData.secondaryPhone}
                    onChange={(e) => setFormData({ ...formData, secondaryPhone: e.target.value })}
                    placeholder="+91 98765 43211"
                  />
                </div>
              </div>
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => { setShowAddDialog(false); resetForm(); }}>
              Cancel
            </Button>
            <Button 
              onClick={handleAddClient}
              className="bg-[#2ECC71] hover:bg-[#27AE60]"
              disabled={
                !formData.fullName || 
                !formData.age || 
                !formData.dateOfBirth || 
                !formData.address ||
                !formData.primaryContactName ||
                !formData.primaryRelationship ||
                !formData.primaryPhone
              }
            >
              Add Client
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Edit Client Dialog - Same structure as Add */}
      <Dialog open={showEditDialog} onOpenChange={setShowEditDialog}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Edit Client</DialogTitle>
            <DialogDescription>
              Update the client details
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-6 py-4">
            {/* Basic Identity Details */}
            <div className="space-y-4">
              <h3 className="text-[20px] font-semibold text-[#2C3E50]">Basic Identity Details</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Full Name *</Label>
                  <Input
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    placeholder="Enter full name"
                  />
                </div>
                
                <div className="space-y-2">
                  <Label>Age *</Label>
                  <Input
                    type="number"
                    value={formData.age || ""}
                    onChange={(e) => setFormData({ ...formData, age: parseInt(e.target.value) || 0 })}
                    placeholder="Enter age"
                  />
                </div>

                <div className="space-y-2">
                  <Label>Gender *</Label>
                  <Select
                    value={formData.gender}
                    onValueChange={(value: any) => setFormData({ ...formData, gender: value })}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Male">Male</SelectItem>
                      <SelectItem value="Female">Female</SelectItem>
                      <SelectItem value="Other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label>Date of Birth *</Label>
                  <Input
                    type="date"
                    value={formData.dateOfBirth}
                    onChange={(e) => setFormData({ ...formData, dateOfBirth: e.target.value })}
                  />
                </div>

                <div className="space-y-2">
                  <Label>Blood Group (Optional)</Label>
                  <Input
                    value={formData.bloodGroup}
                    onChange={(e) => setFormData({ ...formData, bloodGroup: e.target.value })}
                    placeholder="e.g., O+, A+, B-"
                  />
                </div>

                <div className="space-y-2">
                  <Label>Aadhaar / Government ID (Optional)</Label>
                  <Input
                    value={formData.governmentId}
                    onChange={(e) => setFormData({ ...formData, governmentId: e.target.value })}
                    placeholder="Enter government ID"
                  />
                </div>

                <div className="space-y-2 md:col-span-2">
                  <Label>Address (Full) *</Label>
                  <Textarea
                    value={formData.address}
                    onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                    placeholder="Enter complete address"
                    rows={3}
                  />
                </div>

                <div className="space-y-2 md:col-span-2">
                  <Label>Landmark (Optional)</Label>
                  <Input
                    value={formData.landmark}
                    onChange={(e) => setFormData({ ...formData, landmark: e.target.value })}
                    placeholder="e.g., Near Metro Station, Opposite Hospital"
                  />
                </div>

                <div className="space-y-2">
                  <Label>Assigned Partner (Optional)</Label>
                  <Input
                    value={formData.assignedPartner}
                    onChange={(e) => setFormData({ ...formData, assignedPartner: e.target.value })}
                    placeholder="Partner organization name"
                  />
                </div>
              </div>
            </div>

            {/* Primary Emergency Contact */}
            <div className="space-y-4">
              <h3 className="text-[20px] font-semibold text-[#2C3E50]">Primary Emergency Contact</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label>Contact Name *</Label>
                  <Input
                    value={formData.primaryContactName}
                    onChange={(e) => setFormData({ ...formData, primaryContactName: e.target.value })}
                    placeholder="Enter name"
                  />
                </div>

                <div className="space-y-2">
                  <Label>Relationship *</Label>
                  <Input
                    value={formData.primaryRelationship}
                    onChange={(e) => setFormData({ ...formData, primaryRelationship: e.target.value })}
                    placeholder="e.g., Son, Daughter"
                  />
                </div>

                <div className="space-y-2">
                  <Label>Phone Number *</Label>
                  <Input
                    value={formData.primaryPhone}
                    onChange={(e) => setFormData({ ...formData, primaryPhone: e.target.value })}
                    placeholder="+91 98765 43210"
                  />
                </div>
              </div>
            </div>

            {/* Secondary Emergency Contact */}
            <div className="space-y-4">
              <h3 className="text-[20px] font-semibold text-[#2C3E50]">Secondary Emergency Contact (Optional)</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label>Contact Name</Label>
                  <Input
                    value={formData.secondaryContactName}
                    onChange={(e) => setFormData({ ...formData, secondaryContactName: e.target.value })}
                    placeholder="Enter name"
                  />
                </div>

                <div className="space-y-2">
                  <Label>Relationship</Label>
                  <Input
                    value={formData.secondaryRelationship}
                    onChange={(e) => setFormData({ ...formData, secondaryRelationship: e.target.value })}
                    placeholder="e.g., Daughter, Sibling"
                  />
                </div>

                <div className="space-y-2">
                  <Label>Phone Number</Label>
                  <Input
                    value={formData.secondaryPhone}
                    onChange={(e) => setFormData({ ...formData, secondaryPhone: e.target.value })}
                    placeholder="+91 98765 43211"
                  />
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
              disabled={
                !formData.fullName || 
                !formData.age || 
                !formData.dateOfBirth || 
                !formData.address ||
                !formData.primaryContactName ||
                !formData.primaryRelationship ||
                !formData.primaryPhone
              }
            >
              Save Changes
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}