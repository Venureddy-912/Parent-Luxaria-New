import { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Badge } from "./ui/badge";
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
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "./ui/table";
import { toast } from "sonner@2.0.3";
import {
  Calendar,
  Search,
  Edit,
  Plus,
  ArrowLeft,
  CheckCircle,
  XCircle,
  Clock,
  Users,
  DollarSign
} from "lucide-react";
import { apiService } from "../utils/apiService";

// ============================================================================
// API INTEGRATION FLAG
// ============================================================================
const USE_REAL_API = false; // Set to true when Django backend is ready

interface BookingManagementProps {
  onBack: () => void;
}

interface Booking {
  id: number;
  service: string;
  client: string;
  partner: string;
  date: string;
  time: string;
  status: "Confirmed" | "Pending" | "Completed" | "Cancelled";
  amount: string;
  module: string;
}

const mockBookings: Booking[] = [
  { id: 1, service: "Yoga Session", client: "Rajesh Kumar", partner: "Yoga Studio Plus", date: "2025-11-12", time: "10:00 AM", status: "Confirmed", amount: "₹800", module: "RejuvaFit" },
  { id: 2, service: "Full Body Checkup", client: "Meera Sharma", partner: "Dr. Anita Verma", date: "2025-11-15", time: "9:00 AM", status: "Pending", amount: "₹3,999", module: "NutriScan" },
  { id: 3, service: "Home Nursing", client: "Suresh Patel", partner: "CareNest Services", date: "2025-11-08", time: "8:00 AM", status: "Completed", amount: "₹2,500", module: "CareNest" },
  { id: 4, service: "Physiotherapy", client: "Rajesh Kumar", partner: "RejuvaFit Clinic", date: "2025-11-10", time: "4:00 PM", status: "Confirmed", amount: "₹1,200", module: "RejuvaFit" },
  { id: 5, service: "Meal Planning", client: "Meera Sharma", partner: "MealAura Chef", date: "2025-11-14", time: "11:00 AM", status: "Pending", amount: "₹1,500", module: "MealAura" },
];

export function BookingManagement({ onBack }: BookingManagementProps) {
  const [bookings, setBookings] = useState<Booking[]>(mockBookings);
  const [showAddDialog, setShowAddDialog] = useState(false);
  const [showEditDialog, setShowEditDialog] = useState(false);
  const [selectedBooking, setSelectedBooking] = useState<Booking | null>(null);
  const [searchQuery, setSearchQuery] = useState("");

  // Dropdown data state
  const [availableClients, setAvailableClients] = useState<{ id: number; name: string }[]>([]);
  const [availableServices, setAvailableServices] = useState<{ id: number; name: string; module: string; partnerId: number; partnerName: string }[]>([]);
  const [loadingDropdowns, setLoadingDropdowns] = useState(false);

  // Form state - using IDs for API
  const [formData, setFormData] = useState({
    service: "",
    serviceId: 0,
    client: "",
    clientId: 0,
    partner: "",
    partnerId: 0,
    date: "",
    time: "",
    module: "CareNest" as string,
    amount: ""
  });

  // Fetch dropdown data on mount
  useEffect(() => {
    const fetchDropdownData = async () => {
      if (USE_REAL_API) {
        try {
          setLoadingDropdowns(true);
          // API calls to fetch clients and services
          // const clientsRes = await apiService.clients.list();
          // const servicesRes = await apiService.services.list();
          // setAvailableClients(clientsRes.results || []);
          // setAvailableServices(servicesRes.results || []);
        } catch (error: any) {
          toast.error(error.message || "Failed to load dropdown data");
        } finally {
          setLoadingDropdowns(false);
        }
      } else {
        // Mock data for dropdown
        setAvailableClients([
          { id: 1, name: "Rajesh Kumar" },
          { id: 2, name: "Meera Sharma" },
          { id: 3, name: "Suresh Patel" },
          { id: 4, name: "Lakshmi Iyer" },
        ]);
        setAvailableServices([
          { id: 1, name: "Yoga Session", module: "RejuvaFit", partnerId: 101, partnerName: "Yoga Studio Plus" },
          { id: 2, name: "Full Body Checkup", module: "NutriScan", partnerId: 102, partnerName: "Dr. Anita Verma" },
          { id: 3, name: "Home Nursing", module: "CareNest", partnerId: 103, partnerName: "CareNest Services" },
          { id: 4, name: "Physiotherapy", module: "RejuvaFit", partnerId: 104, partnerName: "RejuvaFit Clinic" },
          { id: 5, name: "Meal Planning", module: "MealAura", partnerId: 105, partnerName: "MealAura Chef" },
        ]);
      }
    };

    fetchDropdownData();
  }, []);

  const resetForm = () => {
    setFormData({
      service: "",
      serviceId: 0,
      client: "",
      clientId: 0,
      partner: "",
      partnerId: 0,
      date: "",
      time: "",
      module: "CareNest",
      amount: ""
    });
  };

  const handleAddBooking = () => {
    const newBooking: Booking = {
      id: bookings.length + 1,
      service: formData.service,
      client: formData.client,
      partner: formData.partner,
      date: formData.date,
      time: formData.time,
      status: "Pending",
      amount: formData.amount,
      module: formData.module
    };

    setBookings([...bookings, newBooking]);
    toast.success(`Booking for "${formData.service}" added successfully!`);
    setShowAddDialog(false);
    resetForm();
  };

  const handleEditBooking = (booking: Booking) => {
    setSelectedBooking(booking);
    setFormData({
      service: booking.service,
      serviceId: availableServices.find(s => s.name === booking.service)?.id || 0,
      client: booking.client,
      clientId: availableClients.find(c => c.name === booking.client)?.id || 0,
      partner: booking.partner,
      partnerId: availableServices.find(s => s.name === booking.service)?.partnerId || 0,
      date: booking.date,
      time: booking.time,
      module: booking.module,
      amount: booking.amount
    });
    setShowEditDialog(true);
  };

  const handleSaveEdit = () => {
    if (!selectedBooking) return;

    const updatedBookings = bookings.map(b => {
      if (b.id === selectedBooking.id) {
        return {
          ...b,
          service: formData.service,
          client: formData.client,
          partner: formData.partner,
          date: formData.date,
          time: formData.time,
          module: formData.module,
          amount: formData.amount
        };
      }
      return b;
    });

    setBookings(updatedBookings);
    toast.success(`Booking updated successfully!`);
    setShowEditDialog(false);
    setSelectedBooking(null);
    resetForm();
  };

  const handleApproveBooking = (booking: Booking) => {
    const updatedBookings = bookings.map(b =>
      b.id === booking.id ? { ...b, status: "Confirmed" as const } : b
    );
    setBookings(updatedBookings);
    toast.success(`Booking #${booking.id} confirmed!`);
  };

  const handleRejectBooking = (booking: Booking) => {
    const updatedBookings = bookings.map(b =>
      b.id === booking.id ? { ...b, status: "Cancelled" as const } : b
    );
    setBookings(updatedBookings);
    toast.error(`Booking #${booking.id} cancelled!`);
  };

  const filteredBookings = bookings.filter(booking =>
    booking.service.toLowerCase().includes(searchQuery.toLowerCase()) ||
    booking.client.toLowerCase().includes(searchQuery.toLowerCase()) ||
    booking.partner.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Calculate stats
  const totalBookings = bookings.length;
  const confirmedBookings = bookings.filter(b => b.status === "Confirmed").length;
  const pendingBookings = bookings.filter(b => b.status === "Pending").length;
  const completedBookings = bookings.filter(b => b.status === "Completed").length;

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
                <h1 className="text-[28px] font-semibold">Booking Management</h1>
                <p className="text-sm text-white/80 mt-1">View and manage all platform bookings</p>
              </div>
            </div>
            <Button
              className="bg-[#2ECC71] hover:bg-[#27AE60] text-white"
              onClick={() => setShowAddDialog(true)}
            >
              <Plus className="w-4 h-4 mr-2" />
              Add Booking
            </Button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-8 space-y-8">
        {/* Statistics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Total Bookings</p>
                  <h3 className="text-[28px] font-semibold text-[#2C3E50] mt-1">{totalBookings}</h3>
                </div>
                <Calendar className="w-8 h-8 text-[#2C3E50]" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Confirmed</p>
                  <h3 className="text-[28px] font-semibold text-[#2ECC71] mt-1">{confirmedBookings}</h3>
                </div>
                <CheckCircle className="w-8 h-8 text-[#2ECC71]" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Pending</p>
                  <h3 className="text-[28px] font-semibold text-[#F39C12] mt-1">{pendingBookings}</h3>
                </div>
                <Clock className="w-8 h-8 text-[#F39C12]" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Completed</p>
                  <h3 className="text-[28px] font-semibold text-[#2C3E50] mt-1">{completedBookings}</h3>
                </div>
                <Users className="w-8 h-8 text-[#2C3E50]" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Bookings List */}
        <Card>
          <CardHeader className="pb-6">
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-[20px] font-semibold">All Bookings</CardTitle>
                <CardDescription>Manage and track all service bookings</CardDescription>
              </div>
            </div>
            <div className="flex items-center gap-4 pt-4">
              <div className="relative flex-1 max-w-md">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  placeholder="Search bookings..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow className="bg-[#f8f9fa]">
                  <TableHead>ID</TableHead>
                  <TableHead>Service</TableHead>
                  <TableHead>Client</TableHead>
                  <TableHead>Partner</TableHead>
                  <TableHead>Date & Time</TableHead>
                  <TableHead>Module</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Amount</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredBookings.map((booking) => (
                  <TableRow key={booking.id} className="hover:bg-[#f8f9fa]">
                    <TableCell>{booking.id}</TableCell>
                    <TableCell>{booking.service}</TableCell>
                    <TableCell>{booking.client}</TableCell>
                    <TableCell className="text-muted-foreground">{booking.partner}</TableCell>
                    <TableCell>
                      <div className="flex flex-col">
                        <span>{booking.date}</span>
                        <span className="text-xs text-muted-foreground">{booking.time}</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant="secondary">{booking.module}</Badge>
                    </TableCell>
                    <TableCell>
                      <Badge
                        variant={
                          booking.status === "Completed" ? "default" :
                          booking.status === "Confirmed" ? "secondary" :
                          booking.status === "Cancelled" ? "outline" :
                          "outline"
                        }
                        className={
                          booking.status === "Completed" ? "bg-[#2ECC71]" :
                          booking.status === "Confirmed" ? "bg-[#2C3E50]" :
                          booking.status === "Cancelled" ? "text-red-600" :
                          ""
                        }
                      >
                        {booking.status}
                      </Badge>
                    </TableCell>
                    <TableCell>{booking.amount}</TableCell>
                    <TableCell className="text-right">
                      <div className="flex items-center justify-end gap-2">
                        <Button
                          variant="ghost"
                          size="sm"
                          className="text-[#2C3E50]"
                          onClick={() => handleEditBooking(booking)}
                        >
                          <Edit className="w-4 h-4" />
                        </Button>
                        {booking.status === "Pending" && (
                          <>
                            <Button
                              variant="ghost"
                              size="sm"
                              className="text-[#2ECC71]"
                              onClick={() => handleApproveBooking(booking)}
                            >
                              <CheckCircle className="w-4 h-4" />
                            </Button>
                            <Button
                              variant="ghost"
                              size="sm"
                              className="text-red-600"
                              onClick={() => handleRejectBooking(booking)}
                            >
                              <XCircle className="w-4 h-4" />
                            </Button>
                          </>
                        )}
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>

      {/* Add Booking Dialog */}
      <Dialog open={showAddDialog} onOpenChange={setShowAddDialog}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Add New Booking</DialogTitle>
            <DialogDescription>
              Create a new service booking for a client
            </DialogDescription>
          </DialogHeader>

          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Client Name *</Label>
                <Select
                  value={formData.clientId.toString()}
                  onValueChange={(value) => {
                    const client = availableClients.find(c => c.id === parseInt(value));
                    setFormData({ ...formData, client: client?.name || "", clientId: client?.id || 0 });
                  }}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {availableClients.map(client => (
                      <SelectItem key={client.id} value={client.id.toString()}>{client.name}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label>Service Module *</Label>
                <Select
                  value={formData.module}
                  onValueChange={(value) => setFormData({ ...formData, module: value })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="CareNest">CareNest</SelectItem>
                    <SelectItem value="NutriScan">NutriScan</SelectItem>
                    <SelectItem value="MealAura">MealAura</SelectItem>
                    <SelectItem value="RejuvaFit">RejuvaFit</SelectItem>
                    <SelectItem value="BlissTouch">BlissTouch</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-2">
              <Label>Service Name *</Label>
              <Select
                value={formData.serviceId.toString()}
                onValueChange={(value) => {
                  const service = availableServices.find(s => s.id === parseInt(value));
                  setFormData({ ...formData, service: service?.name || "", serviceId: service?.id || 0, partner: service?.partnerName || "", partnerId: service?.partnerId || 0 });
                }}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {availableServices.map(service => (
                    <SelectItem key={service.id} value={service.id.toString()}>{service.name}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Date *</Label>
                <Input
                  type="date"
                  value={formData.date}
                  onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                />
              </div>

              <div className="space-y-2">
                <Label>Time *</Label>
                <Input
                  type="time"
                  value={formData.time}
                  onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label>Amount *</Label>
              <Input
                value={formData.amount}
                onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                placeholder="₹1,000"
              />
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => { setShowAddDialog(false); resetForm(); }}>
              Cancel
            </Button>
            <Button
              onClick={handleAddBooking}
              className="bg-[#2ECC71] hover:bg-[#27AE60]"
              disabled={!formData.service || !formData.client || !formData.partner || !formData.date || !formData.time || !formData.amount}
            >
              Add Booking
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Edit Booking Dialog */}
      <Dialog open={showEditDialog} onOpenChange={setShowEditDialog}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Edit Booking</DialogTitle>
            <DialogDescription>
              Update booking details
            </DialogDescription>
          </DialogHeader>

          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Client Name *</Label>
                <Select
                  value={formData.clientId.toString()}
                  onValueChange={(value) => {
                    const client = availableClients.find(c => c.id === parseInt(value));
                    setFormData({ ...formData, client: client?.name || "", clientId: client?.id || 0 });
                  }}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {availableClients.map(client => (
                      <SelectItem key={client.id} value={client.id.toString()}>{client.name}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label>Service Module *</Label>
                <Select
                  value={formData.module}
                  onValueChange={(value) => setFormData({ ...formData, module: value })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="CareNest">CareNest</SelectItem>
                    <SelectItem value="NutriScan">NutriScan</SelectItem>
                    <SelectItem value="MealAura">MealAura</SelectItem>
                    <SelectItem value="RejuvaFit">RejuvaFit</SelectItem>
                    <SelectItem value="BlissTouch">BlissTouch</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-2">
              <Label>Service Name *</Label>
              <Select
                value={formData.serviceId.toString()}
                onValueChange={(value) => {
                  const service = availableServices.find(s => s.id === parseInt(value));
                  setFormData({ ...formData, service: service?.name || "", serviceId: service?.id || 0, partner: service?.partnerName || "", partnerId: service?.partnerId || 0 });
                }}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {availableServices.map(service => (
                    <SelectItem key={service.id} value={service.id.toString()}>{service.name}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Date *</Label>
                <Input
                  type="date"
                  value={formData.date}
                  onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                />
              </div>

              <div className="space-y-2">
                <Label>Time *</Label>
                <Input
                  type="time"
                  value={formData.time}
                  onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label>Amount *</Label>
              <Input
                value={formData.amount}
                onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                placeholder="₹1,000"
              />
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => { setShowEditDialog(false); resetForm(); }}>
              Cancel
            </Button>
            <Button
              onClick={handleSaveEdit}
              className="bg-[#2ECC71] hover:bg-[#27AE60]"
              disabled={!formData.service || !formData.client || !formData.partner || !formData.date || !formData.time || !formData.amount}
            >
              Save Changes
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}