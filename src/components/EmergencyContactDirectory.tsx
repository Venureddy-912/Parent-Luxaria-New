import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Badge } from "./ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "./ui/table";
import { toast } from "sonner@2.0.3";
import { 
  Phone, 
  ArrowLeft,
  Search,
  PhoneCall,
  AlertCircle,
  User
} from "lucide-react";
import type { Client } from "../types";

interface EmergencyContactDirectoryProps {
  onBack: () => void;
}

/**
 * MOCK DATA - Replace with API calls
 * Location: /components/EmergencyContactDirectory.tsx
 * Data structure: Client[] (using Client type for emergency contact data)
 */
const mockClientsWithContacts: Client[] = [
  {
    id: 1,
    fullName: "Ramesh Gupta",
    age: 72,
    gender: "Male",
    dateOfBirth: "1952-03-15",
    bloodGroup: "O+",
    address: "123, Green Park, Andheri West, Mumbai - 400053",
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
    address: "45, Coral Apartments, Bandra East, Mumbai - 400051",
    primaryEmergencyContact: {
      contactName: "Raj Iyer",
      relationship: "Son",
      phone: "+91 98765 43212"
    },
    secondaryEmergencyContact: {
      contactName: "Priya Iyer",
      relationship: "Daughter-in-law",
      phone: "+91 98765 43213"
    },
    assignedPartner: "CareNest"
  },
  {
    id: 3,
    fullName: "Arun Patel",
    age: 75,
    gender: "Male",
    dateOfBirth: "1949-11-10",
    bloodGroup: "A+",
    address: "78, Sunrise Villas, Powai, Mumbai - 400076",
    primaryEmergencyContact: {
      contactName: "Kiran Patel",
      relationship: "Daughter",
      phone: "+91 98765 43214"
    },
    assignedPartner: "RejuvaFit"
  },
  {
    id: 4,
    fullName: "Saraswati Deshmukh",
    age: 70,
    gender: "Female",
    dateOfBirth: "1954-05-28",
    bloodGroup: "B-",
    address: "12, Harmony Heights, Goregaon East, Mumbai - 400063",
    primaryEmergencyContact: {
      contactName: "Amit Deshmukh",
      relationship: "Son",
      phone: "+91 98765 43215"
    },
    secondaryEmergencyContact: {
      contactName: "Sunita Deshmukh",
      relationship: "Daughter",
      phone: "+91 98765 43216"
    },
    assignedPartner: "CareNest"
  }
];

export function EmergencyContactDirectory({ onBack }: EmergencyContactDirectoryProps) {
  const [clients, setClients] = useState<Client[]>(mockClientsWithContacts);
  const [searchQuery, setSearchQuery] = useState("");

  const handleQuickCall = (contactName: string, phone: string, clientName: string) => {
    toast.success(`Calling ${contactName} for ${clientName}...`, {
      description: phone,
      duration: 3000,
    });
    // In production, this would integrate with a calling system
    window.open(`tel:${phone}`, '_blank');
  };

  const filteredClients = clients.filter(cli =>
    cli.fullName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    cli.primaryEmergencyContact.contactName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    cli.primaryEmergencyContact.phone.includes(searchQuery) ||
    cli.secondaryEmergencyContact?.contactName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    cli.secondaryEmergencyContact?.phone.includes(searchQuery) ||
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
                <h1 className="text-[28px] font-semibold">Emergency Contact Directory</h1>
                <p className="text-sm text-white/80 mt-1">Quick access to all client emergency contacts</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Badge variant="outline" className="bg-white/10 text-white border-white/20 text-base">
                <AlertCircle className="w-4 h-4 mr-1" />
                Emergency Access
              </Badge>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-8">
        <Card>
          <CardHeader className="pb-6">
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-[20px] font-semibold">Emergency Contact List</CardTitle>
                <CardDescription>Comprehensive directory of primary and secondary emergency contacts for all clients</CardDescription>
              </div>
              <Badge variant="outline" className="text-base">
                Total Clients: {clients.length}
              </Badge>
            </div>
            <div className="flex items-center gap-4 pt-4">
              <div className="relative flex-1 max-w-md">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  placeholder="Search by client name, contact name, or phone..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="rounded-md border overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow className="bg-[#f8f9fa]">
                    <TableHead className="w-[50px]">ID</TableHead>
                    <TableHead>Client Name</TableHead>
                    <TableHead>Age</TableHead>
                    <TableHead>Blood</TableHead>
                    <TableHead>Primary Contact</TableHead>
                    <TableHead>Primary Phone</TableHead>
                    <TableHead>Secondary Contact</TableHead>
                    <TableHead>Secondary Phone</TableHead>
                    <TableHead>Assigned Partner</TableHead>
                    <TableHead className="text-center">Quick Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredClients.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={10} className="text-center text-muted-foreground py-8">
                        No emergency contacts found
                      </TableCell>
                    </TableRow>
                  ) : (
                    filteredClients.map((client) => (
                      <TableRow key={client.id} className="hover:bg-[#f8f9fa]">
                        <TableCell className="font-medium">{client.id}</TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <User className="w-4 h-4 text-muted-foreground" />
                            <div>
                              <div className="font-medium">{client.fullName}</div>
                              <div className="text-xs text-muted-foreground">{client.gender}</div>
                            </div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge variant="outline" className="text-xs">
                            {client.age} yrs
                          </Badge>
                        </TableCell>
                        <TableCell>
                          {client.bloodGroup && (
                            <Badge variant="secondary" className="text-xs">
                              {client.bloodGroup}
                            </Badge>
                          )}
                        </TableCell>
                        
                        {/* Primary Contact */}
                        <TableCell>
                          <div>
                            <div className="font-medium">{client.primaryEmergencyContact.contactName}</div>
                            <div className="text-xs text-muted-foreground">{client.primaryEmergencyContact.relationship}</div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <Phone className="w-3 h-3 text-[#2ECC71]" />
                            <span className="font-mono text-sm">{client.primaryEmergencyContact.phone}</span>
                          </div>
                        </TableCell>

                        {/* Secondary Contact */}
                        <TableCell>
                          {client.secondaryEmergencyContact ? (
                            <div>
                              <div className="font-medium">{client.secondaryEmergencyContact.contactName}</div>
                              <div className="text-xs text-muted-foreground">{client.secondaryEmergencyContact.relationship}</div>
                            </div>
                          ) : (
                            <span className="text-xs text-muted-foreground">Not provided</span>
                          )}
                        </TableCell>
                        <TableCell>
                          {client.secondaryEmergencyContact ? (
                            <div className="flex items-center gap-2">
                              <Phone className="w-3 h-3 text-[#2ECC71]" />
                              <span className="font-mono text-sm">{client.secondaryEmergencyContact.phone}</span>
                            </div>
                          ) : (
                            <span className="text-xs text-muted-foreground">—</span>
                          )}
                        </TableCell>

                        <TableCell>
                          {client.assignedPartner ? (
                            <Badge variant="outline">{client.assignedPartner}</Badge>
                          ) : (
                            <span className="text-xs text-muted-foreground">Not assigned</span>
                          )}
                        </TableCell>

                        {/* Quick Call Buttons */}
                        <TableCell>
                          <div className="flex items-center justify-center gap-2">
                            <Button
                              size="sm"
                              className="bg-[#2ECC71] hover:bg-[#27AE60] text-white"
                              onClick={() => handleQuickCall(
                                client.primaryEmergencyContact.contactName,
                                client.primaryEmergencyContact.phone,
                                client.fullName
                              )}
                            >
                              <PhoneCall className="w-3 h-3 mr-1" />
                              Primary
                            </Button>
                            {client.secondaryEmergencyContact && (
                              <Button
                                size="sm"
                                variant="outline"
                                className="border-[#2ECC71] text-[#2ECC71] hover:bg-[#2ECC71]/10"
                                onClick={() => handleQuickCall(
                                  client.secondaryEmergencyContact!.contactName,
                                  client.secondaryEmergencyContact!.phone,
                                  client.fullName
                                )}
                              >
                                <PhoneCall className="w-3 h-3 mr-1" />
                                Secondary
                              </Button>
                            )}
                          </div>
                        </TableCell>
                      </TableRow>
                    ))
                  )}
                </TableBody>
              </Table>
            </div>

            {/* Summary Statistics */}
            <div className="mt-6 grid grid-cols-1 md:grid-cols-4 gap-4">
              <Card className="border-l-4 border-l-[#2C3E50]">
                <CardContent className="p-4">
                  <div className="text-sm text-muted-foreground mb-1">Total Clients</div>
                  <div className="text-2xl font-bold text-[#2C3E50]">{clients.length}</div>
                </CardContent>
              </Card>
              
              <Card className="border-l-4 border-l-[#2ECC71]">
                <CardContent className="p-4">
                  <div className="text-sm text-muted-foreground mb-1">Primary Contacts</div>
                  <div className="text-2xl font-bold text-[#2ECC71]">{clients.length}</div>
                </CardContent>
              </Card>
              
              <Card className="border-l-4 border-l-[#F39C12]">
                <CardContent className="p-4">
                  <div className="text-sm text-muted-foreground mb-1">Secondary Contacts</div>
                  <div className="text-2xl font-bold text-[#F39C12]">
                    {clients.filter(c => c.secondaryEmergencyContact).length}
                  </div>
                </CardContent>
              </Card>
              
              <Card className="border-l-4 border-l-[#3498db]">
                <CardContent className="p-4">
                  <div className="text-sm text-muted-foreground mb-1">Avg Contacts per Client</div>
                  <div className="text-2xl font-bold text-[#3498db]">
                    {(clients.reduce((acc, c) => acc + (c.secondaryEmergencyContact ? 2 : 1), 0) / clients.length).toFixed(1)}
                  </div>
                </CardContent>
              </Card>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
