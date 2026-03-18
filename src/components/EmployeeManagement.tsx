import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Badge } from "./ui/badge";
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
  Briefcase,
  Languages
} from "lucide-react";
import type { Employee } from "../types";

interface EmployeeManagementProps {
  onBack: () => void;
}

/**
 * MOCK DATA - Replace with API calls
 * Location: /components/EmployeeManagement.tsx
 * Data structure: Employee[]
 */
const mockEmployees: Employee[] = [
  {
    id: 1,
    fullName: "Dr. Priya Sharma",
    role: "Doctor",
    age: 42,
    gender: "Female",
    contactNumber: "+91 98765 43210",
    email: "priya.sharma@carenest.in",
    assignedPartner: "CareNest",
    languagesSupported: ["Hindi", "English", "Marathi"],
    experience: 18
  },
  {
    id: 2,
    fullName: "Rajesh Kumar",
    role: "Caregiver",
    age: 35,
    gender: "Male",
    contactNumber: "+91 98765 43211",
    email: "rajesh.kumar@carenest.in",
    assignedPartner: "CareNest",
    languagesSupported: ["Hindi", "English"],
    experience: 10
  },
  {
    id: 3,
    fullName: "Anita Mehta",
    role: "Trainer",
    age: 38,
    gender: "Female",
    contactNumber: "+91 98765 43212",
    email: "anita.mehta@rejuvafit.com",
    assignedPartner: "RejuvaFit",
    languagesSupported: ["Hindi", "English", "Punjabi"],
    experience: 12
  }
];

export function EmployeeManagement({ onBack }: EmployeeManagementProps) {
  const [employees, setEmployees] = useState<Employee[]>(mockEmployees);
  const [showAddDialog, setShowAddDialog] = useState(false);
  const [showEditDialog, setShowEditDialog] = useState(false);
  const [selectedEmployee, setSelectedEmployee] = useState<Employee | null>(null);
  const [searchQuery, setSearchQuery] = useState("");

  // Form state
  const [formData, setFormData] = useState({
    fullName: "",
    role: "Caregiver" as "Caregiver" | "Trainer" | "Doctor" | "Nurse" | "Therapist",
    age: 0,
    gender: "Male" as "Male" | "Female" | "Other",
    contactNumber: "",
    email: "",
    assignedPartner: "",
    languagesSupported: "",
    experience: 0
  });

  const resetForm = () => {
    setFormData({
      fullName: "",
      role: "Caregiver",
      age: 0,
      gender: "Male",
      contactNumber: "",
      email: "",
      assignedPartner: "",
      languagesSupported: "",
      experience: 0
    });
  };

  const handleAddEmployee = () => {
    const newEmployee: Employee = {
      id: employees.length + 1,
      fullName: formData.fullName,
      role: formData.role,
      age: formData.age,
      gender: formData.gender,
      contactNumber: formData.contactNumber,
      email: formData.email,
      assignedPartner: formData.assignedPartner,
      languagesSupported: formData.languagesSupported.split(",").map(lang => lang.trim()),
      experience: formData.experience
    };

    setEmployees([...employees, newEmployee]);
    toast.success(`Employee "${formData.fullName}" added successfully!`);
    setShowAddDialog(false);
    resetForm();
  };

  const handleEditEmployee = (employee: Employee) => {
    setSelectedEmployee(employee);
    setFormData({
      fullName: employee.fullName,
      role: employee.role,
      age: employee.age,
      gender: employee.gender,
      contactNumber: employee.contactNumber,
      email: employee.email,
      assignedPartner: employee.assignedPartner,
      languagesSupported: employee.languagesSupported.join(", "),
      experience: employee.experience
    });
    setShowEditDialog(true);
  };

  const handleSaveEdit = () => {
    if (!selectedEmployee) return;

    const updatedEmployees = employees.map(emp => {
      if (emp.id === selectedEmployee.id) {
        return {
          ...emp,
          fullName: formData.fullName,
          role: formData.role,
          age: formData.age,
          gender: formData.gender,
          contactNumber: formData.contactNumber,
          email: formData.email,
          assignedPartner: formData.assignedPartner,
          languagesSupported: formData.languagesSupported.split(",").map(lang => lang.trim()),
          experience: formData.experience
        };
      }
      return emp;
    });

    setEmployees(updatedEmployees);
    toast.success(`Employee "${formData.fullName}" updated successfully!`);
    setShowEditDialog(false);
    setSelectedEmployee(null);
    resetForm();
  };

  const handleDeleteEmployee = (employee: Employee) => {
    if (confirm(`Are you sure you want to delete ${employee.fullName}?`)) {
      setEmployees(employees.filter(emp => emp.id !== employee.id));
      toast.success(`Employee "${employee.fullName}" deleted successfully!`);
    }
  };

  const filteredEmployees = employees.filter(emp =>
    emp.fullName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    emp.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
    emp.role.toLowerCase().includes(searchQuery.toLowerCase()) ||
    emp.assignedPartner.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const getRoleBadgeColor = (role: string) => {
    switch (role) {
      case "Doctor":
        return "bg-[#2ECC71] text-white";
      case "Nurse":
        return "bg-[#3498db] text-white";
      case "Trainer":
        return "bg-[#F39C12] text-white";
      case "Caregiver":
        return "bg-[#2C3E50] text-white";
      case "Therapist":
        return "bg-[#9b59b6] text-white";
      default:
        return "";
    }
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
                <h1 className="text-[28px] font-semibold">Employee Management</h1>
                <p className="text-sm text-white/80 mt-1">Manage partner employees and caregivers</p>
              </div>
            </div>
            <Button 
              className="bg-[#2ECC71] hover:bg-[#27AE60] text-white"
              onClick={() => setShowAddDialog(true)}
            >
              <UserPlus className="w-4 h-4 mr-2" />
              Add Employee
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
                <CardTitle className="text-[20px] font-semibold">Employee Directory</CardTitle>
                <CardDescription>View and manage all employees across partner organizations</CardDescription>
              </div>
              <Badge variant="outline" className="text-base">
                Total: {employees.length}
              </Badge>
            </div>
            <div className="flex items-center gap-4 pt-4">
              <div className="relative flex-1 max-w-md">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  placeholder="Search employees..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="rounded-md border">
              <Table>
                <TableHeader>
                  <TableRow className="bg-[#f8f9fa]">
                    <TableHead>ID</TableHead>
                    <TableHead>Full Name</TableHead>
                    <TableHead>Role</TableHead>
                    <TableHead>Age</TableHead>
                    <TableHead>Gender</TableHead>
                    <TableHead>Contact</TableHead>
                    <TableHead>Email</TableHead>
                    <TableHead>Partner</TableHead>
                    <TableHead>Experience</TableHead>
                    <TableHead>Languages</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredEmployees.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={11} className="text-center text-muted-foreground py-8">
                        No employees found
                      </TableCell>
                    </TableRow>
                  ) : (
                    filteredEmployees.map((employee) => (
                      <TableRow key={employee.id} className="hover:bg-[#f8f9fa]">
                        <TableCell className="font-medium">{employee.id}</TableCell>
                        <TableCell className="font-medium">{employee.fullName}</TableCell>
                        <TableCell>
                          <Badge className={getRoleBadgeColor(employee.role)}>
                            {employee.role}
                          </Badge>
                        </TableCell>
                        <TableCell>{employee.age}</TableCell>
                        <TableCell className="text-muted-foreground">{employee.gender}</TableCell>
                        <TableCell className="text-muted-foreground">{employee.contactNumber}</TableCell>
                        <TableCell className="text-muted-foreground">{employee.email}</TableCell>
                        <TableCell>
                          <Badge variant="outline">{employee.assignedPartner}</Badge>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-1">
                            <Briefcase className="w-3 h-3 text-muted-foreground" />
                            <span>{employee.experience} yrs</span>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-1 text-xs">
                            <Languages className="w-3 h-3 text-muted-foreground" />
                            <span className="text-muted-foreground">
                              {employee.languagesSupported.slice(0, 2).join(", ")}
                              {employee.languagesSupported.length > 2 && ` +${employee.languagesSupported.length - 2}`}
                            </span>
                          </div>
                        </TableCell>
                        <TableCell className="text-right">
                          <div className="flex items-center justify-end gap-2">
                            <Button 
                              variant="ghost" 
                              size="sm" 
                              className="text-[#2C3E50]"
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
                        </TableCell>
                      </TableRow>
                    ))
                  )}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Add Employee Dialog */}
      <Dialog open={showAddDialog} onOpenChange={setShowAddDialog}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Add New Employee</DialogTitle>
            <DialogDescription>
              Enter the details for the new employee
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-4 py-4">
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
                <Label>Role *</Label>
                <Select
                  value={formData.role}
                  onValueChange={(value: any) => setFormData({ ...formData, role: value })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Caregiver">Caregiver</SelectItem>
                    <SelectItem value="Trainer">Trainer</SelectItem>
                    <SelectItem value="Doctor">Doctor</SelectItem>
                    <SelectItem value="Nurse">Nurse</SelectItem>
                    <SelectItem value="Therapist">Therapist</SelectItem>
                  </SelectContent>
                </Select>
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
                <Label>Contact Number *</Label>
                <Input
                  value={formData.contactNumber}
                  onChange={(e) => setFormData({ ...formData, contactNumber: e.target.value })}
                  placeholder="+91 98765 43210"
                />
              </div>

              <div className="space-y-2">
                <Label>Email *</Label>
                <Input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="email@example.com"
                />
              </div>

              <div className="space-y-2">
                <Label>Assigned Partner *</Label>
                <Input
                  value={formData.assignedPartner}
                  onChange={(e) => setFormData({ ...formData, assignedPartner: e.target.value })}
                  placeholder="Partner organization name"
                />
              </div>

              <div className="space-y-2">
                <Label>Experience (Years) *</Label>
                <Input
                  type="number"
                  value={formData.experience || ""}
                  onChange={(e) => setFormData({ ...formData, experience: parseInt(e.target.value) || 0 })}
                  placeholder="Years of experience"
                />
              </div>

              <div className="space-y-2 md:col-span-2">
                <Label>Languages Supported *</Label>
                <Input
                  value={formData.languagesSupported}
                  onChange={(e) => setFormData({ ...formData, languagesSupported: e.target.value })}
                  placeholder="Hindi, English, Marathi (comma-separated)"
                />
              </div>
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => { setShowAddDialog(false); resetForm(); }}>
              Cancel
            </Button>
            <Button 
              onClick={handleAddEmployee}
              className="bg-[#2ECC71] hover:bg-[#27AE60]"
              disabled={!formData.fullName || !formData.email || !formData.contactNumber || !formData.assignedPartner}
            >
              Add Employee
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Edit Employee Dialog */}
      <Dialog open={showEditDialog} onOpenChange={setShowEditDialog}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Edit Employee</DialogTitle>
            <DialogDescription>
              Update the employee details
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-4 py-4">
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
                <Label>Role *</Label>
                <Select
                  value={formData.role}
                  onValueChange={(value: any) => setFormData({ ...formData, role: value })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Caregiver">Caregiver</SelectItem>
                    <SelectItem value="Trainer">Trainer</SelectItem>
                    <SelectItem value="Doctor">Doctor</SelectItem>
                    <SelectItem value="Nurse">Nurse</SelectItem>
                    <SelectItem value="Therapist">Therapist</SelectItem>
                  </SelectContent>
                </Select>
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
                <Label>Contact Number *</Label>
                <Input
                  value={formData.contactNumber}
                  onChange={(e) => setFormData({ ...formData, contactNumber: e.target.value })}
                  placeholder="+91 98765 43210"
                />
              </div>

              <div className="space-y-2">
                <Label>Email *</Label>
                <Input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="email@example.com"
                />
              </div>

              <div className="space-y-2">
                <Label>Assigned Partner *</Label>
                <Input
                  value={formData.assignedPartner}
                  onChange={(e) => setFormData({ ...formData, assignedPartner: e.target.value })}
                  placeholder="Partner organization name"
                />
              </div>

              <div className="space-y-2">
                <Label>Experience (Years) *</Label>
                <Input
                  type="number"
                  value={formData.experience || ""}
                  onChange={(e) => setFormData({ ...formData, experience: parseInt(e.target.value) || 0 })}
                  placeholder="Years of experience"
                />
              </div>

              <div className="space-y-2 md:col-span-2">
                <Label>Languages Supported *</Label>
                <Input
                  value={formData.languagesSupported}
                  onChange={(e) => setFormData({ ...formData, languagesSupported: e.target.value })}
                  placeholder="Hindi, English, Marathi (comma-separated)"
                />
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
              disabled={!formData.fullName || !formData.email || !formData.contactNumber || !formData.assignedPartner}
            >
              Save Changes
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
