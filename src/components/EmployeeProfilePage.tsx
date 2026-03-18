import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import {
  ArrowLeft,
  User,
  Mail,
  Phone,
  Briefcase,
  Award,
  Calendar,
  Building2,
  IdCard,
  CheckCircle,
  Clock,
  MapPin,
  Heart
} from "lucide-react";

interface EmployeeProfilePageProps {
  employeeData: {
    employeeID: string;
    fullName: string;
    email: string;
    phone: string;
    role: string;
    specialization: string;
    experience: string;
    status: "Active" | "Inactive";
    assignedPartner: string;
    serviceType: string;
    dateCreated: string;
    lastLogin?: string;
  };
  onBack: () => void;
}

export function EmployeeProfilePage({ employeeData, onBack }: EmployeeProfilePageProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#ECF0F1] to-white">
      {/* Header */}
      <header className="bg-[#2C3E50] text-white shadow-lg">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center gap-3">
            <Heart className="w-8 h-8 text-[#F39C12]" fill="#F39C12" />
            <div>
              <h1 className="text-xl font-semibold">Parents Luxuria</h1>
              <p className="text-xs text-white/80">Premium Senior Wellness Care</p>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-5xl mx-auto px-4 py-8">
        {/* Back Button */}
        <Button
          variant="ghost"
          onClick={onBack}
          className="mb-6 text-[#2C3E50] hover:bg-[#ECF0F1] hover:text-[#2C3E50] active:bg-[#ECF0F1] active:text-[#2C3E50] focus:text-[#2C3E50]"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Dashboard
        </Button>

        {/* Profile Header Card */}
        <Card className="mb-6 shadow-lg border-t-4 border-t-[#F39C12]">
          <CardHeader className="bg-gradient-to-r from-[#2C3E50] to-[#34495E] text-white">
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-4">
                <div className="w-20 h-20 bg-[#F39C12] rounded-full flex items-center justify-center">
                  <User className="w-10 h-10 text-white" />
                </div>
                <div>
                  <CardTitle className="text-white text-2xl mb-1">
                    {employeeData.fullName}
                  </CardTitle>
                  <CardDescription className="text-white/80 flex items-center gap-2">
                    <IdCard className="w-4 h-4" />
                    {employeeData.employeeID}
                  </CardDescription>
                  <div className="mt-2">
                    <Badge
                      variant={employeeData.status === "Active" ? "default" : "secondary"}
                      className={
                        employeeData.status === "Active"
                          ? "bg-[#2ECC71] hover:bg-[#27AE60]"
                          : "bg-gray-400"
                      }
                    >
                      <CheckCircle className="w-3 h-3 mr-1" />
                      {employeeData.status}
                    </Badge>
                  </div>
                </div>
              </div>
            </div>
          </CardHeader>
        </Card>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Personal Information */}
          <Card className="shadow-lg">
            <CardHeader className="bg-[#ECF0F1]">
              <CardTitle className="text-[#2C3E50] flex items-center gap-2">
                <User className="w-5 h-5" />
                Personal Information
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6 space-y-4">
              <div className="space-y-3">
                <div className="flex items-start gap-3 p-3 bg-blue-50 rounded-lg">
                  <Mail className="w-5 h-5 text-[#2C3E50] mt-0.5" />
                  <div className="flex-1">
                    <p className="text-xs text-muted-foreground mb-1">Email Address</p>
                    <p className="text-sm font-medium text-[#2C3E50] break-all">
                      {employeeData.email}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-3 bg-green-50 rounded-lg">
                  <Phone className="w-5 h-5 text-[#2C3E50] mt-0.5" />
                  <div className="flex-1">
                    <p className="text-xs text-muted-foreground mb-1">Phone Number</p>
                    <p className="text-sm font-medium text-[#2C3E50]">
                      {employeeData.phone}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-3 bg-amber-50 rounded-lg">
                  <Briefcase className="w-5 h-5 text-[#2C3E50] mt-0.5" />
                  <div className="flex-1">
                    <p className="text-xs text-muted-foreground mb-1">Role</p>
                    <p className="text-sm font-medium text-[#2C3E50]">{employeeData.role}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-3 bg-purple-50 rounded-lg">
                  <Award className="w-5 h-5 text-[#2C3E50] mt-0.5" />
                  <div className="flex-1">
                    <p className="text-xs text-muted-foreground mb-1">Specialization</p>
                    <p className="text-sm font-medium text-[#2C3E50]">
                      {employeeData.specialization}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-3 bg-indigo-50 rounded-lg">
                  <Clock className="w-5 h-5 text-[#2C3E50] mt-0.5" />
                  <div className="flex-1">
                    <p className="text-xs text-muted-foreground mb-1">Experience</p>
                    <p className="text-sm font-medium text-[#2C3E50]">
                      {employeeData.experience} {parseInt(employeeData.experience) === 1 ? 'year' : 'years'}
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Organization Information */}
          <Card className="shadow-lg">
            <CardHeader className="bg-[#ECF0F1]">
              <CardTitle className="text-[#2C3E50] flex items-center gap-2">
                <Building2 className="w-5 h-5" />
                Organization Details
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6 space-y-4">
              <div className="space-y-3">
                <div className="flex items-start gap-3 p-3 bg-blue-50 rounded-lg">
                  <Building2 className="w-5 h-5 text-[#2C3E50] mt-0.5" />
                  <div className="flex-1">
                    <p className="text-xs text-muted-foreground mb-1">Assigned Partner</p>
                    <p className="text-sm font-medium text-[#2C3E50]">
                      {employeeData.assignedPartner}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-3 bg-green-50 rounded-lg">
                  <MapPin className="w-5 h-5 text-[#2C3E50] mt-0.5" />
                  <div className="flex-1">
                    <p className="text-xs text-muted-foreground mb-1">Service Type</p>
                    <Badge className="bg-[#2C3E50] hover:bg-[#2C3E50]/90">
                      {employeeData.serviceType}
                    </Badge>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-3 bg-amber-50 rounded-lg">
                  <Calendar className="w-5 h-5 text-[#2C3E50] mt-0.5" />
                  <div className="flex-1">
                    <p className="text-xs text-muted-foreground mb-1">Date Joined</p>
                    <p className="text-sm font-medium text-[#2C3E50]">
                      {new Date(employeeData.dateCreated).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric'
                      })}
                    </p>
                  </div>
                </div>

                {employeeData.lastLogin && (
                  <div className="flex items-start gap-3 p-3 bg-purple-50 rounded-lg">
                    <Clock className="w-5 h-5 text-[#2C3E50] mt-0.5" />
                    <div className="flex-1">
                      <p className="text-xs text-muted-foreground mb-1">Last Login</p>
                      <p className="text-sm font-medium text-[#2C3E50]">
                        {new Date(employeeData.lastLogin).toLocaleDateString('en-US', {
                          year: 'numeric',
                          month: 'long',
                          day: 'numeric'
                        })}
                      </p>
                    </div>
                  </div>
                )}

                <div className="flex items-start gap-3 p-3 bg-indigo-50 rounded-lg">
                  <IdCard className="w-5 h-5 text-[#2C3E50] mt-0.5" />
                  <div className="flex-1">
                    <p className="text-xs text-muted-foreground mb-1">Employee ID</p>
                    <p className="text-sm font-medium text-[#2C3E50] font-mono">
                      {employeeData.employeeID}
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Additional Information */}
        
      </div>
    </div>
  );
}