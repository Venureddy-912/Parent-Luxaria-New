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
import {
  ArrowLeft,
  User,
  Phone,
  Mail,
  MapPin,
  Calendar,
  Search,
  Heart,
  AlertCircle,
} from "lucide-react";

interface PartnerClientsManagementProps {
  partnerName: string;
  serviceType: "CareNest" | "NutriScan" | "MealAura" | "RejuvaFit" | "BlissTouch";
  onBack: () => void;
}

export function PartnerClientsManagement({
  partnerName,
  serviceType,
  onBack,
}: PartnerClientsManagementProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [clients] = useState([
    {
      id: 1,
      name: "Rajesh Kumar",
      email: "rajesh.kumar@email.com",
      phone: "+91 9876543210",
      address: "A-123, Green Park, New Delhi",
      totalBookings: 12,
      lastBooking: "2025-11-08",
      status: "Active",
      medicalNotes: "Post-knee surgery care required",
    },
    {
      id: 2,
      name: "Meera Sharma",
      email: "meera.sharma@email.com",
      phone: "+91 9876543211",
      address: "B-456, South Extension, Delhi",
      totalBookings: 8,
      lastBooking: "2025-11-05",
      status: "Active",
      medicalNotes: "Cardiac health monitoring",
    },
    {
      id: 3,
      name: "Anjali Desai",
      email: "anjali.desai@email.com",
      phone: "+91 9876543212",
      address: "M-111, Janakpuri, Delhi",
      totalBookings: 15,
      lastBooking: "2025-11-10",
      status: "Active",
      medicalNotes: "Diabetic care management",
    },
    {
      id: 4,
      name: "Ramesh Patel",
      email: "ramesh.patel@email.com",
      phone: "+91 9876543213",
      address: "C-789, Vasant Vihar, Delhi",
      totalBookings: 5,
      lastBooking: "2025-10-28",
      status: "Inactive",
      medicalNotes: "Routine wellness checkups",
    },
  ]);

  const filteredClients = clients.filter(
    (client) =>
      client.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      client.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      client.phone.includes(searchQuery)
  );

  const ClientCard = ({ client }: { client: any }) => (
    <Card className="bg-white border-l-4 border-l-[#2C3E50] hover:shadow-lg transition-shadow">
      <CardContent className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-[#2C3E50] rounded-full flex items-center justify-center text-white">
              <User className="w-6 h-6" />
            </div>
            <div>
              <h3 className="mb-1">{client.name}</h3>
              <Badge
                variant={client.status === "Active" ? "default" : "outline"}
                className={client.status === "Active" ? "bg-[#2ECC71]" : ""}
              >
                {client.status}
              </Badge>
            </div>
          </div>
          <div className="text-right">
            <p className="text-sm text-muted-foreground">Total Bookings</p>
            <p className="text-2xl font-semibold text-[#2C3E50]">
              {client.totalBookings}
            </p>
          </div>
        </div>

        <div className="space-y-2 mb-4 text-sm">
          <div className="flex items-center gap-2 text-muted-foreground">
            <Mail className="w-4 h-4" />
            <span>{client.email}</span>
          </div>
          <div className="flex items-center gap-2 text-muted-foreground">
            <Phone className="w-4 h-4" />
            <span>{client.phone}</span>
          </div>
          <div className="flex items-center gap-2 text-muted-foreground">
            <MapPin className="w-4 h-4" />
            <span>{client.address}</span>
          </div>
          <div className="flex items-center gap-2 text-muted-foreground">
            <Calendar className="w-4 h-4" />
            <span>Last Booking: {client.lastBooking}</span>
          </div>
        </div>

        {client.medicalNotes && (
          <div className="bg-[#ECF0F1] p-3 rounded-lg">
            <div className="flex items-start gap-2">
              <AlertCircle className="w-4 h-4 text-[#F39C12] mt-0.5" />
              <div>
                <p className="text-sm font-semibold text-[#2C3E50] mb-1">
                  Medical Notes
                </p>
                <p className="text-sm text-muted-foreground">
                  {client.medicalNotes}
                </p>
              </div>
            </div>
          </div>
        )}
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
          <h1 className="mb-2">My Clients</h1>
          <p className="text-muted-foreground">
            Manage your client relationships and booking history
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card className="bg-gradient-to-br from-[#2C3E50] to-[#2C3E50]/90 text-white">
            <CardContent className="p-6">
              <div className="flex items-center gap-3 mb-2">
                <User className="w-5 h-5" />
                <p className="text-sm opacity-90">Total Clients</p>
              </div>
              <p className="text-3xl font-semibold">{clients.length}</p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-[#2ECC71] to-[#2ECC71]/90 text-white">
            <CardContent className="p-6">
              <div className="flex items-center gap-3 mb-2">
                <Heart className="w-5 h-5" />
                <p className="text-sm opacity-90">Active Clients</p>
              </div>
              <p className="text-3xl font-semibold">
                {clients.filter((c) => c.status === "Active").length}
              </p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-[#F39C12] to-[#F39C12]/90 text-white">
            <CardContent className="p-6">
              <div className="flex items-center gap-3 mb-2">
                <Calendar className="w-5 h-5" />
                <p className="text-sm opacity-90">Total Bookings</p>
              </div>
              <p className="text-3xl font-semibold">
                {clients.reduce((sum, c) => sum + c.totalBookings, 0)}
              </p>
            </CardContent>
          </Card>
        </div>

        <Card className="mb-6">
          <CardHeader>
            <CardTitle>Search Clients</CardTitle>
            <CardDescription>
              Find clients by name, email, or phone number
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-5 h-5" />
              <Input
                placeholder="Search clients..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
          </CardContent>
        </Card>

        <div className="grid gap-6">
          {filteredClients.length > 0 ? (
            filteredClients.map((client) => (
              <ClientCard key={client.id} client={client} />
            ))
          ) : (
            <Card className="bg-white">
              <CardContent className="p-12 text-center">
                <User className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
                <h3 className="mb-2">No Clients Found</h3>
                <p className="text-muted-foreground">
                  {searchQuery
                    ? "Try adjusting your search criteria"
                    : "Clients who book your services will appear here"}
                </p>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}