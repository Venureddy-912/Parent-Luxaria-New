import { useState, useRef } from "react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "./ui/card";
import {
  MapPin,
  Camera,
  Clock,
  CheckCircle,
  User,
  IdCard,
  Calendar,
  Upload,
  LogOut,
  Phone,
  Home,
  AlertCircle,
  Heart,
  FileText,
  File,
} from "lucide-react";
import { toast } from "sonner@2.0.3";
import { Badge } from "./ui/badge";
import { Textarea } from "./ui/textarea";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "./ui/dialog";
import { apiService } from "../utils/apiService";

// ============================================================================
// API INTEGRATION FLAG
// ============================================================================
const USE_REAL_API = false; // Set to true when Django backend is ready

interface EmployeeDashboardProps {
  employeeID: string;
  employeeName?: string;
  serviceType?: string;
  onLogout: () => void;
  onViewProfile: () => void;
}

export function EmployeeDashboard({
  employeeID,
  employeeName = "Employee",
  serviceType,
  onLogout,
  onViewProfile,
}: EmployeeDashboardProps) {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [uploadingPhoto, setUploadingPhoto] = useState(false);
  const [locationPermission, setLocationPermission] = useState<"granted" | "denied" | "prompt">("prompt");

  // NutriScan document upload states
  const [selectedDocument, setSelectedDocument] = useState<File | null>(null);
  const [uploadingDocument, setUploadingDocument] = useState(false);
  const [documentNotes, setDocumentNotes] = useState("");
  const [selectedClientForReport, setSelectedClientForReport] = useState("");
  const [showUploadDialog, setShowUploadDialog] = useState(false);
  const [currentWorkForUpload, setCurrentWorkForUpload] = useState<any>(null);

  // Refs for file inputs
  const photoInputRef = useRef<HTMLInputElement>(null);
  const documentInputRef = useRef<HTMLInputElement>(null);

  // Mock assigned work data
  const assignedWork = [
    {
      id: "W001",
      clientName: "Mrs. Sharma",
      service: "CareNest - Home Nursing",
      date: "2026-02-20",
      time: "10:00 AM - 12:00 PM",
      address: "123 Park Street, Bandra West, Mumbai",
      phone: "+91 98765 43210",
      status: "upcoming",
      instructions: "Regular health checkup and medication assistance",
    },
    {
      id: "W002",
      clientName: "Mr. Patel",
      service: "RejuvaFit - Fitness Training",
      date: "2026-02-20",
      time: "4:00 PM - 5:00 PM",
      address: "456 Marine Drive, Mumbai",
      phone: "+91 98765 43211",
      status: "upcoming",
      instructions: "Light exercises and mobility training",
    },
    {
      id: "W003",
      clientName: "Mrs. Desai",
      service: "CareNest - Home Nursing",
      date: "2026-02-19",
      time: "2:00 PM - 4:00 PM",
      address: "789 Hill Road, Bandra West, Mumbai",
      phone: "+91 98765 43212",
      status: "completed",
      instructions: "Post-surgery care and wound dressing",
    },
  ];

  const upcomingWork = assignedWork.filter(w => w.status === "upcoming");
  const completedWork = assignedWork.filter(w => w.status === "completed");

  const handleRequestLocation = () => {
    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setLocationPermission("granted");
          toast.success("Location access granted!", {
            duration: 2000,
            closeButton: true,
          });
        },
        (error) => {
          setLocationPermission("denied");
          toast.error("Location access denied. Please enable location in your browser settings.", {
            duration: 3000,
            closeButton: true,
          });
        }
      );
    } else {
      toast.error("Geolocation is not supported by your browser", {
        duration: 2000,
        closeButton: true,
      });
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.type.startsWith("image/")) {
        setSelectedFile(file);
        toast.success(`Photo selected: ${file.name}`, {
          duration: 2000,
          closeButton: true,
        });
        // Auto-upload after file selection
        uploadPhotoWithLocation(file);
      } else {
        toast.error("Please select an image file", {
          duration: 2000,
          closeButton: true,
        });
      }
    }
  };

  const uploadPhotoWithLocation = async (file: File) => {
    if (locationPermission !== "granted") {
      toast.error("Please enable location access to upload geo-tagged photos", {
        duration: 3000,
        closeButton: true,
      });
      return;
    }

    setUploadingPhoto(true);

    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(
        async (position) => {
          try {
            if (USE_REAL_API) {
              // API call with FormData (NO Content-Type header needed!)
              const workId = upcomingWork[0]?.id; // Get first upcoming work
              if (!workId) {
                throw new Error("No active work assignment");
              }

              await apiService.appointments.markComplete(
                workId,
                file,
                position.coords.latitude,
                position.coords.longitude
              );

              toast.success("Photo uploaded successfully with location data!", {
                duration: 2000,
                closeButton: true,
              });
            } else {
              // Mock - simulate upload
              setTimeout(() => {
                toast.success("Photo uploaded successfully with location data!", {
                  duration: 2000,
                  closeButton: true,
                });
                
                alert(`Photo Uploaded Successfully!\\n\\nLocation Data:\\nLatitude: ${position.coords.latitude}\\nLongitude: ${position.coords.longitude}\\nAccuracy: ${position.coords.accuracy}m\\n\\nThis proves you were at the client's location.`);
              }, 1500);
            }

            setSelectedFile(null);
          } catch (error: any) {
            toast.error(error.message || "Failed to upload photo", {
              duration: 3000,
              closeButton: true,
            });
          } finally {
            setUploadingPhoto(false);
          }
        },
        (error) => {
          setUploadingPhoto(false);
          toast.error("Failed to get location. Please try again.", {
            duration: 2000,
            closeButton: true,
          });
        }
      );
    }
  };

  const handleUploadPhotoClick = () => {
    if (locationPermission !== "granted") {
      toast.error("Please enable location access first", {
        duration: 3000,
        closeButton: true,
      });
      return;
    }
    
    photoInputRef.current?.click();
  };

  const handleMarkComplete = (workId: string) => {
    toast.success("Work marked as complete! Please upload proof photo.", {
      duration: 2000,
      closeButton: true,
    });
  };

  const handleDocumentSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const validTypes = ['application/pdf', 'image/jpeg', 'image/png', 'image/jpg'];
      if (validTypes.includes(file.type)) {
        setSelectedDocument(file);
        toast.success(`Document selected: ${file.name}`, {
          duration: 2000,
          closeButton: true,
        });
      } else {
        toast.error("Please select a PDF or image file", {
          duration: 2000,
          closeButton: true,
        });
      }
    }
  };

  const handleUploadDocument = async () => {
    if (!selectedDocument) {
      toast.error("Please select a document first", {
        duration: 2000,
        closeButton: true,
      });
      return;
    }

    setUploadingDocument(true);

    try {
      if (USE_REAL_API) {
        // API call with FormData (NO Content-Type header needed!)
        const workId = currentWorkForUpload?.id;
        if (!workId) {
          throw new Error("No work assignment selected");
        }

        await apiService.appointments.uploadDocument(
          workId,
          selectedDocument,
          documentNotes
        );

        toast.success(`Health report uploaded successfully for ${currentWorkForUpload?.clientName}!`, {
          duration: 3000,
          closeButton: true,
        });
      } else {
        // Mock - simulate upload
        await new Promise(resolve => setTimeout(resolve, 2000));
        
        toast.success(`Health report uploaded successfully for ${currentWorkForUpload?.clientName}!`, {
          duration: 3000,
          closeButton: true,
        });
        
        alert(`Document Upload Successful!\\n\\nClient: ${currentWorkForUpload?.clientName}\\nDocument: ${selectedDocument.name}\\nNotes: ${documentNotes || 'N/A'}\\n\\nThe client will be able to access this report in their Health Reports section.`);
      }

      setShowUploadDialog(false);
      setSelectedDocument(null);
      setDocumentNotes("");
      setCurrentWorkForUpload(null);
    } catch (error: any) {
      toast.error(error.message || "Failed to upload document", {
        duration: 3000,
        closeButton: true,
      });
    } finally {
      setUploadingDocument(false);
    }
  };

  const openUploadDialog = (work: any) => {
    setCurrentWorkForUpload(work);
    setShowUploadDialog(true);
    setSelectedDocument(null);
    setDocumentNotes("");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#ECF0F1] to-white">
      {/* Header */}
      <header className="bg-[#2C3E50] text-white shadow-lg">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Heart className="w-8 h-8 text-[#F39C12]" fill="#F39C12" />
              <div>
                <h1 className="text-xl font-semibold">Parents Luxuria</h1>
                <p className="text-xs text-white/80">Premium Senior Wellness Care</p>
              </div>
            </div>
            <Button
              className="bg-[#F39C12] hover:bg-[#E67E22] text-white border-none"
              onClick={onLogout}
            >
              <LogOut className="w-4 h-4 mr-2" />
              Logout
            </Button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Employee Profile Card */}
        <Card className="mb-8 shadow-lg">
          <CardHeader className="bg-gradient-to-r from-[#2C3E50] to-[#34495E] text-white">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 bg-[#F39C12] rounded-full flex items-center justify-center">
                  <User className="w-8 h-8 text-white" />
                </div>
                <div>
                  <CardTitle className="text-white">Employee Profile</CardTitle>
                  <CardDescription className="text-white/80 flex items-center gap-2 mt-1">
                    <IdCard className="w-4 h-4" />
                    {employeeID}
                  </CardDescription>
                </div>
              </div>
              <Button
                variant="outline"
                className="bg-white/10 text-white border-white/30 hover:bg-white/20"
                onClick={onViewProfile}
              >
                <User className="w-4 h-4 mr-2" />
                View Full Profile
              </Button>
            </div>
          </CardHeader>
          <CardContent className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="flex items-center gap-3 p-4 bg-blue-50 rounded-lg">
                <Calendar className="w-8 h-8 text-[#2C3E50]" />
                <div>
                  <p className="text-sm text-muted-foreground">Assignments Today</p>
                  <p className="text-2xl font-bold text-[#2C3E50]">{upcomingWork.length}</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-4 bg-green-50 rounded-lg">
                <CheckCircle className="w-8 h-8 text-[#2ECC71]" />
                <div>
                  <p className="text-sm text-muted-foreground">Completed</p>
                  <p className="text-2xl font-bold text-[#2ECC71]">{completedWork.length}</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-4 bg-amber-50 rounded-lg">
                <MapPin className="w-8 h-8 text-[#F39C12]" />
                <div>
                  <p className="text-sm text-muted-foreground">Location Status</p>
                  <Badge
                    variant={locationPermission === "granted" ? "default" : "secondary"}
                    className={locationPermission === "granted" ? "bg-[#2ECC71]" : ""}
                  >
                    {locationPermission === "granted" ? "Enabled" : "Disabled"}
                  </Badge>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Assigned Work Section */}
          <div className="lg:col-span-2 space-y-6">
            <div>
              <h2 className="text-xl text-[#2C3E50] mb-4">Today's Assignments</h2>
              
              {upcomingWork.length === 0 ? (
                <Card>
                  <CardContent className="p-8 text-center">
                    <Calendar className="w-12 h-12 text-muted-foreground mx-auto mb-3" />
                    <p className="text-muted-foreground">No assignments scheduled for today</p>
                  </CardContent>
                </Card>
              ) : (
                <div className="space-y-4">
                  {upcomingWork.map((work) => (
                    <Card key={work.id} className="shadow-md hover:shadow-lg transition-shadow">
                      <CardHeader className="pb-3">
                        <div className="flex items-start justify-between">
                          <div>
                            <CardTitle className="text-lg text-[#2C3E50]">
                              {work.clientName}
                            </CardTitle>
                            <CardDescription>{work.service}</CardDescription>
                          </div>
                          <Badge className="bg-[#F39C12]">
                            {work.id}
                          </Badge>
                        </div>
                      </CardHeader>
                      <CardContent className="space-y-3">
                        <div className="flex items-center gap-2 text-sm">
                          <Clock className="w-4 h-4 text-[#2C3E50]" />
                          <span>{work.date} • {work.time}</span>
                        </div>
                        <div className="flex items-start gap-2 text-sm">
                          <Home className="w-4 h-4 text-[#2C3E50] mt-0.5" />
                          <span>{work.address}</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm">
                          <Phone className="w-4 h-4 text-[#2C3E50]" />
                          <span>{work.phone}</span>
                        </div>
                        <div className="flex items-start gap-2 text-sm p-3 bg-blue-50 rounded-lg">
                          <AlertCircle className="w-4 h-4 text-[#2C3E50] mt-0.5" />
                          <div>
                            <p className="font-medium text-[#2C3E50]">Instructions:</p>
                            <p className="text-muted-foreground">{work.instructions}</p>
                          </div>
                        </div>
                        <div className="flex gap-2 pt-2">
                          <Button
                            className="flex-1 bg-[#2ECC71] hover:bg-[#27AE60]"
                            onClick={() => handleMarkComplete(work.id)}
                          >
                            <CheckCircle className="w-4 h-4 mr-2" />
                            Mark Complete
                          </Button>
                          {serviceType === "NutriScan" && (
                            <Button
                              variant="outline"
                              className="border-[#2C3E50] text-[#2C3E50] hover:bg-[#2C3E50] hover:text-white"
                              onClick={() => openUploadDialog(work)}
                            >
                              <FileText className="w-4 h-4 mr-2" />
                              Upload Report
                            </Button>
                          )}
                          <Button
                            variant="outline"
                            onClick={() => window.open(`https://maps.google.com/?q=${encodeURIComponent(work.address)}`, '_blank')}
                          >
                            <MapPin className="w-4 h-4 mr-2" />
                            Navigate
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              )}
            </div>

            {/* Completed Work */}
            {completedWork.length > 0 && (
              <div>
                <h2 className="text-xl text-[#2C3E50] mb-4">Recently Completed</h2>
                <div className="space-y-4">
                  {completedWork.map((work) => (
                    <Card key={work.id} className="opacity-75">
                      <CardContent className="p-4">
                        <div className="flex items-start justify-between">
                          <div>
                            <p className="font-medium text-[#2C3E50]">{work.clientName}</p>
                            <p className="text-sm text-muted-foreground">{work.service}</p>
                            <p className="text-xs text-muted-foreground mt-1">
                              {work.date} • {work.time}
                            </p>
                          </div>
                          <Badge className="bg-[#2ECC71]">
                            <CheckCircle className="w-3 h-3 mr-1" />
                            Completed
                          </Badge>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Photo Upload Section */}
          <div className="space-y-6">
            <Card className="shadow-lg sticky top-4">
              <CardHeader className="bg-gradient-to-r from-[#2ECC71] to-[#27AE60] text-white">
                <CardTitle className="text-white flex items-center gap-2">
                  <Camera className="w-5 h-5" />
                  Upload Proof Photo
                </CardTitle>
                <CardDescription className="text-white/80">
                  Geo-tagged photos verify your location
                </CardDescription>
              </CardHeader>
              <CardContent className="p-6 space-y-4">
                {/* Location Permission */}
                <div className="space-y-2">
                  <Label className="flex items-center gap-2">
                    <MapPin className="w-4 h-4" />
                    Location Access
                  </Label>
                  {locationPermission !== "granted" ? (
                    <Button
                      variant="outline"
                      className="w-full"
                      onClick={handleRequestLocation}
                    >
                      <MapPin className="w-4 h-4 mr-2" />
                      Enable Location
                    </Button>
                  ) : (
                    <div className="p-3 bg-green-50 border border-green-200 rounded-lg">
                      <p className="text-sm text-[#2ECC71] flex items-center gap-2">
                        <CheckCircle className="w-4 h-4" />
                        Location access enabled
                      </p>
                    </div>
                  )}
                </div>

                {/* File Upload - Hidden input */}
                <Input
                  id="photoUpload"
                  type="file"
                  accept="image/*"
                  capture="environment"
                  onChange={handleFileSelect}
                  className="hidden"
                  ref={photoInputRef}
                />

                {selectedFile && (
                  <div className="space-y-2">
                    <Label className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-[#2ECC71]" />
                      Selected Photo
                    </Label>
                    <p className="text-sm text-[#2ECC71] flex items-center gap-2 p-3 bg-green-50 border border-green-200 rounded-lg">
                      <Camera className="w-4 h-4" />
                      {selectedFile.name}
                    </p>
                  </div>
                )}

                {/* Upload Button */}
                <Button
                  className="w-full bg-[#2C3E50] hover:bg-[#1F2D3D]"
                  onClick={handleUploadPhotoClick}
                  disabled={uploadingPhoto}
                >
                  <Upload className="w-4 h-4 mr-2" />
                  {uploadingPhoto ? "Uploading..." : "Upload Photo"}
                </Button>

                {/* Instructions */}
                <Card className="bg-amber-50 border-amber-200">
                  <CardContent className="p-4">
                    <p className="text-sm text-[#34495E]">
                      <strong className="text-[#2C3E50]">Instructions:</strong>
                    </p>
                    <ul className="text-xs text-muted-foreground mt-2 space-y-1 ml-4">
                      <li>• Enable location access</li>
                      <li>• Take photo at client's location</li>
                      <li>• Photo will be tagged with GPS coordinates</li>
                      <li>• Upload after completing service</li>
                    </ul>
                  </CardContent>
                </Card>
              </CardContent>
            </Card>

            {/* NutriScan Document Upload - Only for NutriScan employees */}
            {serviceType === "NutriScan" && (
              null
            )}
          </div>
        </div>
      </div>

      {/* NutriScan Document Upload Dialog */}
      <Dialog open={showUploadDialog} onOpenChange={setShowUploadDialog}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-[#2C3E50]">
              <FileText className="w-5 h-5" />
              Upload Health Report
            </DialogTitle>
            <DialogDescription>
              Upload health checkup report for {currentWorkForUpload?.clientName}
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4 py-4">
            {/* Document Upload */}
            <div className="space-y-2">
              <Label htmlFor="dialogDocumentUpload" className="flex items-center gap-2">
                <File className="w-4 h-4" />
                Select Report Document *
              </Label>
              <div className="relative">
                <Input
                  id="dialogDocumentUpload"
                  type="file"
                  accept=".pdf,.jpg,.jpeg,.png"
                  onChange={handleDocumentSelect}
                  className="cursor-pointer"
                  ref={documentInputRef}
                />
              </div>
              {selectedDocument && (
                <p className="text-sm text-[#2ECC71] flex items-center gap-2">
                  <CheckCircle className="w-4 h-4" />
                  {selectedDocument.name}
                </p>
              )}
              <p className="text-xs text-muted-foreground">
                Accepted formats: PDF, JPG, PNG
              </p>
            </div>

            {/* Notes */}
            <div className="space-y-2">
              <Label htmlFor="dialogDocumentNotes" className="flex items-center gap-2">
                <FileText className="w-4 h-4" />
                Report Notes (Optional)
              </Label>
              <Textarea
                id="dialogDocumentNotes"
                placeholder="Add any notes or observations about the health report..."
                value={documentNotes}
                onChange={(e) => setDocumentNotes(e.target.value)}
                className="bg-white min-h-[100px]"
              />
            </div>
          </div>

          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setShowUploadDialog(false)}
              disabled={uploadingDocument}
            >
              Cancel
            </Button>
            <Button
              className="bg-[#2C3E50] hover:bg-[#1F2D3D]"
              onClick={handleUploadDocument}
              disabled={uploadingDocument || !selectedDocument}
            >
              <Upload className="w-4 h-4 mr-2" />
              {uploadingDocument ? "Uploading..." : "Upload Report"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}