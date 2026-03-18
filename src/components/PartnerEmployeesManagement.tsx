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
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "./ui/table";
import { toast } from "sonner@2.0.3";
import {
  ArrowLeft,
  User,
  Phone,
  Mail,
  Plus,
  Edit,
  Trash2,
  Search,
  Briefcase,
  Award,
  UserCheck,
  Copy,
  Eye,
  EyeOff,
  MapPin,
  Clock,
  Camera,
  CheckCircle
} from "lucide-react";

interface PartnerEmployeesManagementProps {
  partnerName: string;
  serviceType: "CareNest" | "NutriScan" | "MealAura" | "RejuvaFit" | "BlissTouch";
  onBack: () => void;
}

// Helper function to generate random password
function generatePassword(length: number = 12): string {
  const uppercase = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  const lowercase = "abcdefghijklmnopqrstuvwxyz";
  const numbers = "0123456789";
  const special = "@#$%&*";
  const all = uppercase + lowercase + numbers + special;
  
  let password = "";
  password += uppercase[Math.floor(Math.random() * uppercase.length)];
  password += lowercase[Math.floor(Math.random() * lowercase.length)];
  password += numbers[Math.floor(Math.random() * numbers.length)];
  password += special[Math.floor(Math.random() * special.length)];
  
  for (let i = password.length; i < length; i++) {
    password += all[Math.floor(Math.random() * all.length)];
  }
  
  return password.split('').sort(() => Math.random() - 0.5).join('');
}

// Helper function to generate Employee ID
function generateEmployeeID(existingEmployees: any[]): string {
  // Universal base ID: PL2026EMP (Parents Luxuria 2026 Employee)
  const baseID = "PL2026EMP";
  
  // Get the highest existing ID number if any
  let maxNum = 0;
  existingEmployees.forEach(emp => {
    if (emp.employeeID) {
      const numPart = emp.employeeID.replace(/[^0-9]/g, '');
      const num = parseInt(numPart.slice(-3)); // Get last 3 digits
      if (num > maxNum) maxNum = num;
    }
  });
  
  // Generate next ID number
  const nextNum = maxNum + 1;
  
  // Format with 3 digits (001, 002, etc.)
  const paddedNum = nextNum.toString().padStart(3, '0');
  
  // Randomly change 1-2 characters for uniqueness
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
  const randomChar1 = chars[Math.floor(Math.random() * chars.length)];
  const randomChar2 = chars[Math.floor(Math.random() * chars.length)];
  
  // Insert random characters at specific positions
  return `${baseID}${randomChar1}${paddedNum}${randomChar2}`;
}

export function PartnerEmployeesManagement({
  partnerName,
  serviceType,
  onBack,
}: PartnerEmployeesManagementProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [showAddDialog, setShowAddDialog] = useState(false);
  const [showEditDialog, setShowEditDialog] = useState(false);
  const [showCredentialsDialog, setShowCredentialsDialog] = useState(false);
  const [showLocationProofDialog, setShowLocationProofDialog] = useState(false);
  const [selectedEmployee, setSelectedEmployee] = useState<any>(null);
  const [employees, setEmployees] = useState(getInitialEmployees(serviceType));
  const [generatedCredentials, setGeneratedCredentials] = useState({ 
    employeeID: "", 
    password: "", 
    employeeName: "" 
  });
  const [showPassword, setShowPassword] = useState(false);

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    role: "",
    specialization: "",
    experience: "",
  });

  const resetForm = () => {
    setFormData({
      fullName: "",
      email: "",
      phone: "",
      role: "",
      specialization: "",
      experience: "",
    });
  };

  const handleAddEmployee = () => {
    const newId = employees.length + 1;
    const employeeID = generateEmployeeID(employees);
    const tempPassword = generatePassword();
    
    const newEmployee = {
      id: newId,
      employeeID,
      ...formData,
      tempPassword,
      status: "Active",
      assignedClients: 0,
      locationProofs: [] // Will store geo-tagged photos
    };
    
    setEmployees([...employees, newEmployee]);
    setGeneratedCredentials({
      employeeID,
      password: tempPassword,
      employeeName: formData.fullName
    });
    
    toast.success(`Employee "${formData.fullName}" added successfully!`, {
      duration: 2000,
      closeButton: true,
    });
    
    setShowAddDialog(false);
    setShowCredentialsDialog(true);
    resetForm();
  };

  const handleEditEmployee = (employee: any) => {
    setSelectedEmployee(employee);
    setFormData({
      fullName: employee.fullName,
      email: employee.email,
      phone: employee.phone,
      role: employee.role,
      specialization: employee.specialization,
      experience: employee.experience,
    });
    setShowEditDialog(true);
  };

  const handleSaveEdit = () => {
    const updatedEmployees = employees.map((emp) =>
      emp.id === selectedEmployee.id ? { ...selectedEmployee, ...formData } : emp
    );
    setEmployees(updatedEmployees);
    toast.success(`Employee "${formData.fullName}" updated successfully!`, {
      duration: 2000,
      closeButton: true,
    });
    setShowEditDialog(false);
    setSelectedEmployee(null);
    resetForm();
  };

  const handleDeleteEmployee = (employee: any) => {
    if (confirm(`Are you sure you want to remove ${employee.fullName}?`)) {
      setEmployees(employees.filter((emp) => emp.id !== employee.id));
      toast.success(`Employee "${employee.fullName}" removed successfully!`, {
        duration: 2000,
        closeButton: true,
      });
    }
  };

  const copyToClipboard = (text: string, label: string) => {
    // Try modern Clipboard API first, fallback to legacy method
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text)
        .then(() => {
          toast.success(`${label} copied to clipboard!`, {
            duration: 2000,
            closeButton: true,
          });
        })
        .catch(() => {
          // Fallback to legacy method
          fallbackCopyToClipboard(text, label);
        });
    } else {
      // Use fallback method
      fallbackCopyToClipboard(text, label);
    }
  };

  const fallbackCopyToClipboard = (text: string, label: string) => {
    // Create a temporary textarea element
    const textArea = document.createElement('textarea');
    textArea.value = text;
    textArea.style.position = 'fixed';
    textArea.style.left = '-999999px';
    textArea.style.top = '-999999px';
    document.body.appendChild(textArea);
    textArea.focus();
    textArea.select();
    
    try {
      const successful = document.execCommand('copy');
      if (successful) {
        toast.success(`${label} copied to clipboard!`, {
          duration: 2000,
          closeButton: true,
        });
      } else {
        toast.error(`Failed to copy ${label}. Please copy manually.`, {
          duration: 3000,
          closeButton: true,
        });
      }
    } catch (err) {
      toast.error(`Failed to copy ${label}. Please copy manually.`, {
        duration: 3000,
        closeButton: true,
      });
    }
    
    document.body.removeChild(textArea);
  };

  const viewLocationProofs = (employee: any) => {
    setSelectedEmployee(employee);
    setShowLocationProofDialog(true);
  };

  const filteredEmployees = employees.filter(
    (employee) =>
      employee.fullName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      employee.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      employee.role.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const EmployeeCard = ({ employee }: { employee: any }) => (
    <Card className="bg-white border-l-4 border-l-[#2C3E50] hover:shadow-lg transition-shadow">
      <CardContent className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-[#2C3E50] rounded-full flex items-center justify-center text-white">
              <User className="w-6 h-6" />
            </div>
            <div>
              <h3 className="mb-1">{employee.fullName}</h3>
              <p className="text-sm text-muted-foreground mb-1">
                ID: {employee.employeeID}
              </p>
              <Badge
                variant={employee.status === "Active" ? "default" : "outline"}
                className={employee.status === "Active" ? "bg-[#2ECC71]" : ""}
              >
                {employee.status}
              </Badge>
            </div>
          </div>
          <div className="flex gap-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => viewLocationProofs(employee)}
              className="text-[#F39C12]"
              title="View Location Proofs"
            >
              <MapPin className="w-4 h-4" />
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => handleEditEmployee(employee)}
            >
              <Edit className="w-4 h-4" />
            </Button>
            <Button
              variant="ghost"
              size="sm"
              className="text-red-600"
              onClick={() => handleDeleteEmployee(employee)}
            >
              <Trash2 className="w-4 h-4" />
            </Button>
          </div>
        </div>

        <div className="space-y-2 mb-4 text-sm">
          <div className="flex items-center gap-2 text-muted-foreground">
            <Mail className="w-4 h-4" />
            <span>{employee.email}</span>
          </div>
          <div className="flex items-center gap-2 text-muted-foreground">
            <Phone className="w-4 h-4" />
            <span>{employee.phone}</span>
          </div>
          <div className="flex items-center gap-2 text-muted-foreground">
            <Briefcase className="w-4 h-4" />
            <span>{employee.role}</span>
          </div>
          <div className="flex items-center gap-2 text-muted-foreground">
            <Award className="w-4 h-4" />
            <span>{employee.specialization}</span>
          </div>
          <div className="flex items-center gap-2 text-muted-foreground">
            <UserCheck className="w-4 h-4" />
            <span>{employee.experience} years experience</span>
          </div>
        </div>

        <div className="flex items-center justify-between p-3 bg-[#ECF0F1] rounded-lg">
          <span className="text-sm text-muted-foreground">Assigned Clients</span>
          <span className="text-lg font-semibold text-[#2C3E50]">
            {employee.assignedClients}
          </span>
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
          <div className="flex items-center justify-between">
            <div>
              <h1 className="mb-2">Manage Employees</h1>
              <p className="text-muted-foreground">
                Manage your team members and their assignments
              </p>
            </div>
            <Button
              className="bg-[#2C3E50] hover:bg-[#2C3E50]/90"
              onClick={() => setShowAddDialog(true)}
            >
              <Plus className="w-4 h-4 mr-2" />
              Add Employee
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card className="bg-gradient-to-br from-[#2C3E50] to-[#2C3E50]/90 text-white">
            <CardContent className="p-6">
              <div className="flex items-center gap-3 mb-2">
                <User className="w-5 h-5" />
                <p className="text-sm opacity-90">Total Employees</p>
              </div>
              <p className="text-3xl font-semibold">{employees.length}</p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-[#2ECC71] to-[#2ECC71]/90 text-white">
            <CardContent className="p-6">
              <div className="flex items-center gap-3 mb-2">
                <UserCheck className="w-5 h-5" />
                <p className="text-sm opacity-90">Active</p>
              </div>
              <p className="text-3xl font-semibold">
                {employees.filter((e) => e.status === "Active").length}
              </p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-[#F39C12] to-[#F39C12]/90 text-white">
            <CardContent className="p-6">
              <div className="flex items-center gap-3 mb-2">
                <Briefcase className="w-5 h-5" />
                <p className="text-sm opacity-90">Avg. Clients</p>
              </div>
              <p className="text-3xl font-semibold">
                {employees.length > 0
                  ? Math.round(
                      employees.reduce((sum, e) => sum + e.assignedClients, 0) /
                        employees.length
                    )
                  : 0}
              </p>
            </CardContent>
          </Card>
        </div>

        <Card className="mb-6">
          <CardHeader>
            <CardTitle>Search Employees</CardTitle>
            <CardDescription>
              Find employees by name, email, or role
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-5 h-5" />
              <Input
                placeholder="Search employees..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
          </CardContent>
        </Card>

        <div className="grid gap-6 md:grid-cols-2">
          {filteredEmployees.length > 0 ? (
            filteredEmployees.map((employee) => (
              <EmployeeCard key={employee.id} employee={employee} />
            ))
          ) : (
            <Card className="bg-white col-span-2">
              <CardContent className="p-12 text-center">
                <User className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
                <h3 className="mb-2">No Employees Found</h3>
                <p className="text-muted-foreground">
                  {searchQuery
                    ? "Try adjusting your search criteria"
                    : "Add your first employee to get started"}
                </p>
              </CardContent>
            </Card>
          )}
        </div>
      </div>

      {/* Add Employee Dialog */}
      <Dialog open={showAddDialog} onOpenChange={setShowAddDialog}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle>Add New Employee</DialogTitle>
            <DialogDescription>Add a new team member - temporary login credentials will be generated automatically</DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="fullName">Full Name *</Label>
              <Input
                id="fullName"
                placeholder="Enter full name"
                value={formData.fullName}
                onChange={(e) =>
                  setFormData({ ...formData, fullName: e.target.value })
                }
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Personal Email *</Label>
              <Input
                id="email"
                type="email"
                placeholder="employee@example.com"
                value={formData.email}
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
              />
              <p className="text-xs text-muted-foreground">For contact purposes - an Employee ID will be generated for system login</p>
            </div>
            <div className="space-y-2">
              <Label htmlFor="phone">Phone *</Label>
              <Input
                id="phone"
                placeholder="+91 9876543210"
                value={formData.phone}
                onChange={(e) =>
                  setFormData({ ...formData, phone: e.target.value })
                }
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="role">Role *</Label>
              <Select
                value={formData.role}
                onValueChange={(value) =>
                  setFormData({ ...formData, role: value })
                }
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select role" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Nurse">Nurse</SelectItem>
                  <SelectItem value="Therapist">Therapist</SelectItem>
                  <SelectItem value="Trainer">Trainer</SelectItem>
                  <SelectItem value="Dietitian">Dietitian</SelectItem>
                  <SelectItem value="Specialist">Specialist</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="specialization">Specialization *</Label>
              <Input
                id="specialization"
                placeholder="e.g., Geriatric Care"
                value={formData.specialization}
                onChange={(e) =>
                  setFormData({ ...formData, specialization: e.target.value })
                }
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="experience">Years of Experience *</Label>
              <Input
                id="experience"
                type="number"
                placeholder="e.g., 5"
                value={formData.experience}
                onChange={(e) =>
                  setFormData({ ...formData, experience: e.target.value })
                }
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => { setShowAddDialog(false); resetForm(); }}>
              Cancel
            </Button>
            <Button
              className="bg-[#2C3E50] hover:bg-[#2C3E50]/90"
              onClick={handleAddEmployee}
              disabled={
                !formData.fullName ||
                !formData.email ||
                !formData.phone ||
                !formData.role ||
                !formData.specialization ||
                !formData.experience
              }
            >
              Add Employee & Generate Credentials
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Generated Credentials Dialog */}
      <Dialog open={showCredentialsDialog} onOpenChange={setShowCredentialsDialog}>
        <DialogContent className="sm:max-w-[550px]">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <CheckCircle className="w-6 h-6 text-[#2ECC71]" />
              Employee Credentials Generated
            </DialogTitle>
            <DialogDescription>
              Temporary login credentials for {generatedCredentials.employeeName}. Share these securely with the employee.
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-4 py-4">
            <Card className="bg-[#ECF0F1] border-l-4 border-l-[#F39C12]">
              <CardContent className="p-4 space-y-4">
                <div className="space-y-2">
                  <Label className="text-sm font-semibold text-[#2C3E50]">Employee ID</Label>
                  <div className="flex items-center gap-2">
                    <Input
                      value={generatedCredentials.employeeID}
                      readOnly
                      className="bg-white"
                    />
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => copyToClipboard(generatedCredentials.employeeID, "Employee ID")}
                    >
                      <Copy className="w-4 h-4" />
                    </Button>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label className="text-sm font-semibold text-[#2C3E50]">Temporary Password</Label>
                  <div className="flex items-center gap-2">
                    <Input
                      type={showPassword ? "text" : "password"}
                      value={generatedCredentials.password}
                      readOnly
                      className="bg-white font-mono"
                    />
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => copyToClipboard(generatedCredentials.password, "Password")}
                    >
                      <Copy className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 space-y-2">
              <h4 className="font-semibold text-sm text-[#2C3E50] flex items-center gap-2">
                <User className="w-4 h-4" />
                How to Login
              </h4>
              <p className="text-sm text-muted-foreground">
                The employee should go to "Register as Service Provider" page and click on the "Employee Login" tab. They can then use their Employee ID and password to login. No email is required for employee login.
              </p>
            </div>

            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 space-y-2">
              <h4 className="font-semibold text-sm text-[#2C3E50] flex items-center gap-2">
                <Camera className="w-4 h-4" />
                Location Proof Feature
              </h4>
              <p className="text-sm text-muted-foreground">
                When assigned work, employees can upload geo-tagged photos with timestamps as proof of location. You can view these proofs by clicking the map pin icon on their employee card.
              </p>
            </div>

            <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
              <p className="text-sm text-[#34495E]">
                <strong>Important:</strong> These credentials are temporary and should be changed by the employee upon first login. Save or share them securely.
              </p>
            </div>
          </div>

          <DialogFooter>
            <Button
              className="bg-[#2ECC71] hover:bg-[#27AE60]"
              onClick={() => {
                setShowCredentialsDialog(false);
                setShowPassword(false);
              }}
            >
              Done
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Location Proof Dialog */}
      <Dialog open={showLocationProofDialog} onOpenChange={setShowLocationProofDialog}>
        <DialogContent className="sm:max-w-[700px] max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <MapPin className="w-6 h-6 text-[#F39C12]" />
              Location Proof History - {selectedEmployee?.fullName}
            </DialogTitle>
            <DialogDescription>
              View geo-tagged photos and timestamps submitted by the employee
            </DialogDescription>
          </DialogHeader>

          <div className="py-4">
            {/* Mock location proof data */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Recent Location Submissions</CardTitle>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Date & Time</TableHead>
                      <TableHead>Client Location</TableHead>
                      <TableHead>GPS Coordinates</TableHead>
                      <TableHead>Status</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    <TableRow>
                      <TableCell className="font-medium">
                        <div className="flex items-center gap-2">
                          <Clock className="w-4 h-4 text-muted-foreground" />
                          Feb 19, 2026 10:30 AM
                        </div>
                      </TableCell>
                      <TableCell>Bandra West, Mumbai</TableCell>
                      <TableCell className="text-xs text-muted-foreground">
                        19.0596° N, 72.8295° E
                      </TableCell>
                      <TableCell>
                        <Badge className="bg-[#2ECC71] hover:bg-[#2ECC71]/90">
                          <CheckCircle className="w-3 h-3 mr-1" />
                          Verified
                        </Badge>
                      </TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell className="font-medium">
                        <div className="flex items-center gap-2">
                          <Clock className="w-4 h-4 text-muted-foreground" />
                          Feb 18, 2026 02:15 PM
                        </div>
                      </TableCell>
                      <TableCell>Andheri East, Mumbai</TableCell>
                      <TableCell className="text-xs text-muted-foreground">
                        19.1136° N, 72.8697° E
                      </TableCell>
                      <TableCell>
                        <Badge className="bg-[#2ECC71] hover:bg-[#2ECC71]/90">
                          <CheckCircle className="w-3 h-3 mr-1" />
                          Verified
                        </Badge>
                      </TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell className="font-medium">
                        <div className="flex items-center gap-2">
                          <Clock className="w-4 h-4 text-muted-foreground" />
                          Feb 17, 2026 09:45 AM
                        </div>
                      </TableCell>
                      <TableCell>Powai, Mumbai</TableCell>
                      <TableCell className="text-xs text-muted-foreground">
                        19.1176° N, 72.9060° E
                      </TableCell>
                      <TableCell>
                        <Badge className="bg-[#2ECC71] hover:bg-[#2ECC71]/90">
                          <CheckCircle className="w-3 h-3 mr-1" />
                          Verified
                        </Badge>
                      </TableCell>
                    </TableRow>
                  </TableBody>
                </Table>

                <div className="mt-6 p-4 bg-[#ECF0F1] rounded-lg">
                  <p className="text-sm text-muted-foreground flex items-center gap-2">
                    <Camera className="w-4 h-4" />
                    <span>
                      Photo proofs are stored securely with EXIF metadata including GPS coordinates and timestamps.
                      Employees upload these via the mobile app when at client locations.
                    </span>
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setShowLocationProofDialog(false)}>
              Close
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Edit Employee Dialog */}
      <Dialog open={showEditDialog} onOpenChange={setShowEditDialog}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle>Edit Employee</DialogTitle>
            <DialogDescription>Update employee information</DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="edit-fullName">Full Name *</Label>
              <Input
                id="edit-fullName"
                value={formData.fullName}
                onChange={(e) =>
                  setFormData({ ...formData, fullName: e.target.value })
                }
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="edit-email">Email *</Label>
              <Input
                id="edit-email"
                type="email"
                value={formData.email}
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="edit-phone">Phone *</Label>
              <Input
                id="edit-phone"
                value={formData.phone}
                onChange={(e) =>
                  setFormData({ ...formData, phone: e.target.value })
                }
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="edit-role">Role *</Label>
              <Select
                value={formData.role}
                onValueChange={(value) =>
                  setFormData({ ...formData, role: value })
                }
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Nurse">Nurse</SelectItem>
                  <SelectItem value="Therapist">Therapist</SelectItem>
                  <SelectItem value="Trainer">Trainer</SelectItem>
                  <SelectItem value="Dietitian">Dietitian</SelectItem>
                  <SelectItem value="Specialist">Specialist</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="edit-specialization">Specialization *</Label>
              <Input
                id="edit-specialization"
                value={formData.specialization}
                onChange={(e) =>
                  setFormData({ ...formData, specialization: e.target.value })
                }
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="edit-experience">Years of Experience *</Label>
              <Input
                id="edit-experience"
                type="number"
                value={formData.experience}
                onChange={(e) =>
                  setFormData({ ...formData, experience: e.target.value })
                }
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => { setShowEditDialog(false); resetForm(); }}>
              Cancel
            </Button>
            <Button
              className="bg-[#2C3E50] hover:bg-[#2C3E50]/90"
              onClick={handleSaveEdit}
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
function getInitialEmployees(type: string) {
  const employeesByType = {
    CareNest: [
      { 
        id: 1, 
        fullName: "Dr. Priya Sharma", 
        email: "priya.sharma@carenest.com", 
        phone: "+91 9876543210", 
        role: "Nurse", 
        specialization: "Geriatric Care", 
        experience: "8", 
        status: "Active", 
        assignedClients: 5,
        employeeID: "PL2026EMPX001Y",
        tempPassword: "SecurePass123@",
        locationProofs: []
      },
      { 
        id: 2, 
        fullName: "Ravi Kumar", 
        email: "ravi.kumar@carenest.com", 
        phone: "+91 9876543211", 
        role: "Therapist", 
        specialization: "Physical Therapy", 
        experience: "6", 
        status: "Active", 
        assignedClients: 4,
        employeeID: "PL2026EMPA002Z",
        tempPassword: "TempPass456#",
        locationProofs: []
      },
    ],
    NutriScan: [
      { 
        id: 1, 
        fullName: "Dr. Anita Mehta", 
        email: "anita.mehta@nutriscan.com", 
        phone: "+91 9876543210", 
        role: "Specialist", 
        specialization: "Diagnostics", 
        experience: "10", 
        status: "Active", 
        assignedClients: 8, 
        employeeID: "PL2026EMPB001M",
        locationProofs: [] 
      },
      { 
        id: 2, 
        fullName: "Suresh Patel", 
        email: "suresh.patel@nutriscan.com", 
        phone: "+91 9876543211", 
        role: "Technician", 
        specialization: "Lab Tests", 
        experience: "5", 
        status: "Active", 
        assignedClients: 6, 
        employeeID: "PL2026EMPC002N",
        locationProofs: [] 
      },
    ],
    MealAura: [
      { 
        id: 1, 
        fullName: "Chef Meena Singh", 
        email: "meena.singh@mealaura.com", 
        phone: "+91 9876543210", 
        role: "Dietitian", 
        specialization: "Senior Nutrition", 
        experience: "7", 
        status: "Active", 
        assignedClients: 10, 
        employeeID: "PL2026EMPD001P",
        locationProofs: [] 
      },
      { 
        id: 2, 
        fullName: "Rajiv Das", 
        email: "rajiv.das@mealaura.com", 
        phone: "+91 9876543211", 
        role: "Nutritionist", 
        specialization: "Diabetic Diets", 
        experience: "4", 
        status: "Active", 
        assignedClients: 7, 
        employeeID: "PL2026EMPE002Q",
        locationProofs: [] 
      },
    ],
    RejuvaFit: [
      { 
        id: 1, 
        fullName: "Yoga Master Anjali", 
        email: "anjali@rejuvafit.com", 
        phone: "+91 9876543210", 
        role: "Trainer", 
        specialization: "Yoga Therapy", 
        experience: "12", 
        status: "Active", 
        assignedClients: 9, 
        employeeID: "PL2026EMPF001R",
        locationProofs: [] 
      },
      { 
        id: 2, 
        fullName: "Fitness Coach Rahul", 
        email: "rahul@rejuvafit.com", 
        phone: "+91 9876543211", 
        role: "Trainer", 
        specialization: "Senior Fitness", 
        experience: "6", 
        status: "Active", 
        assignedClients: 5, 
        employeeID: "PL2026EMPG002S",
        locationProofs: [] 
      },
    ],
    BlissTouch: [
      { 
        id: 1, 
        fullName: "Stylist Kavita", 
        email: "kavita@blisstouch.com", 
        phone: "+91 9876543210", 
        role: "Specialist", 
        specialization: "Hair & Beauty", 
        experience: "9", 
        status: "Active", 
        assignedClients: 8, 
        employeeID: "PL2026EMPH001T",
        locationProofs: [] 
      },
      { 
        id: 2, 
        fullName: "Therapist Mohan", 
        email: "mohan@blisstouch.com", 
        phone: "+91 9876543211", 
        role: "Therapist", 
        specialization: "Spa Therapy", 
        experience: "7", 
        status: "Active", 
        assignedClients: 6, 
        employeeID: "PL2026EMPJ002U",
        locationProofs: [] 
      },
    ],
  };
  return employeesByType[type as keyof typeof employeesByType] || [];
}