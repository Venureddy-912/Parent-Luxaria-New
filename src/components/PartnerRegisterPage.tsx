import { useState } from "react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import {
  Card,
  CardContent,
} from "./ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import { Checkbox } from "./ui/checkbox";
import { Building2, IdCard, Briefcase, Mail, LogIn } from "lucide-react";
import { toast } from "sonner@2.0.3";

interface PartnerRegisterPageProps {
  onRegister: (
    name: string,
    email: string,
    password: string,
    role: "partner",
    contactNumber: string,
    organizationData: {
      legalName: string;
      brandName: string;
      organizationType: "LLP" | "Pvt Ltd" | "NGO" | "Sole Proprietor";
      yearEstablished: number;
      numberOfEmployees: number;
      website?: string;
      serviceCategories: string[];
      serviceType: "At-Home" | "Online" | "Both";
      coverageArea: string[];
      languagesSupported: string[];
      emergencySupport: boolean;
    }
  ) => void;
  onLogin: (email: string, password: string) => void;
  onNavigate: (page: string) => void;
}

// ─── Service Partner definitions ──────────────────────────────────────────────
const SERVICE_PARTNERS = [
  { id: "CareNest",   label: "CareNest"   },
  { id: "NutriScan",  label: "NutriScan"  },
  { id: "MealAura",   label: "MealAura"   },
  { id: "RejuvaFit",  label: "RejuvaFit"  },
  { id: "BlissTouch", label: "BlissTouch" },
] as const;

const availableLanguages = [
  "English", "Hindi", "Tamil", "Telugu",
  "Malayalam", "Kannada", "Bengali", "Marathi",
];

export function PartnerRegisterPage({
  onRegister,
  onLogin,
  onNavigate,
}: PartnerRegisterPageProps) {
  // Tab State
  const [activeTab, setActiveTab] = useState<"login" | "register">("login");

  // Organization Registration State
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [contactNumber, setContactNumber] = useState("");

  // Partner-specific fields
  const [legalName, setLegalName] = useState("");
  const [brandName, setBrandName] = useState("");
  const [organizationType, setOrganizationType] = useState<"LLP" | "Pvt Ltd" | "NGO" | "Sole Proprietor">("Pvt Ltd");
  const [yearEstablished, setYearEstablished] = useState(new Date().getFullYear().toString());
  const [numberOfEmployees, setNumberOfEmployees] = useState("");
  const [website, setWebsite] = useState("");
  // Single-select: one service partner per organization
  const [selectedServicePartner, setSelectedServicePartner] = useState<string>("");
  const [serviceDeliveryType, setServiceDeliveryType] = useState<"At-Home" | "Online" | "Both">("Both");
  const [coverageArea, setCoverageArea] = useState("");
  const [languagesSupported, setLanguagesSupported] = useState<string[]>([]);
  const [emergencySupport, setEmergencySupport] = useState(false);

  // Login State
  const [loginEmailOrID, setLoginEmailOrID] = useState("");
  const [loginPassword, setLoginPassword] = useState("");

  const handleLanguageToggle = (language: string) => {
    setLanguagesSupported(prev =>
      prev.includes(language)
        ? prev.filter(l => l !== language)
        : [...prev, language]
    );
  };

  // Detect if input is Employee ID
  const isEmployeeID = (input: string): boolean =>
    /^PL\d{4}EMP\d{5}$/i.test(input.trim());

  const handleOrganizationSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (password !== confirmPassword) {
      toast.error("Passwords do not match!", { duration: 2000, closeButton: true });
      return;
    }

    if (!legalName || !brandName || !selectedServicePartner) {
      toast.error("Please fill in all required organization fields and select a service partner!", {
        duration: 2500,
        closeButton: true,
      });
      return;
    }

    if (languagesSupported.length === 0) {
      toast.error("Please select at least one supported language!", { duration: 2000, closeButton: true });
      return;
    }

    const organizationData = {
      legalName,
      brandName,
      organizationType,
      yearEstablished: parseInt(yearEstablished),
      numberOfEmployees: parseInt(numberOfEmployees) || 0,
      website: website || undefined,
      serviceCategories: [selectedServicePartner],
      serviceType: serviceDeliveryType,
      coverageArea: coverageArea.split(",").map(a => a.trim()).filter(Boolean),
      languagesSupported,
      emergencySupport,
    };

    onRegister(name, email, password, "partner", contactNumber, organizationData);
  };

  const handleUnifiedLogin = (e: React.FormEvent) => {
    e.preventDefault();

    if (!loginEmailOrID || !loginPassword) {
      toast.error("Please enter both credentials", { duration: 2000, closeButton: true });
      return;
    }

    // Check if it's a client/parent email (not allowed in partner portal)
    const isClientEmail = !loginEmailOrID.includes("partner") && 
                         !loginEmailOrID.includes("admin") && 
                         !isEmployeeID(loginEmailOrID) &&
                         !loginEmailOrID.includes("@carenest.") &&
                         !loginEmailOrID.includes("@nutriscan.") &&
                         !loginEmailOrID.includes("@mealaura.") &&
                         !loginEmailOrID.includes("@rejuvafit.") &&
                         !loginEmailOrID.includes("@blisstouch.");

    if (isClientEmail) {
      toast.error("Clients cannot access the Partner Portal", {
        duration: 3000,
        closeButton: true,
        description: "Please use the main client portal to login.",
      });
      return;
    }

    // Employee IDs and partner/admin emails both go through the same login flow
    onLogin(loginEmailOrID, loginPassword);
  };

  const loginInputIcon = isEmployeeID(loginEmailOrID)
    ? <IdCard className="w-4 h-4 text-[#2ECC71]" />
    : <Mail className="w-4 h-4 text-[#2C3E50]" />;

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#ECF0F1] to-white">
      <div className="flex items-center justify-center px-4 py-12">
        <div className="w-full max-w-4xl">
          <Card className="shadow-2xl bg-white">
            <CardContent className="p-8">
              {/* Pill-Shaped Tab Toggle */}
              <div className="bg-gray-100 rounded-full p-1.5 mb-8 flex">
                <button
                  onClick={() => setActiveTab("login")}
                  className={`flex-1 py-3 px-6 rounded-full font-medium text-base transition-all flex items-center justify-center gap-2 ${
                    activeTab === "login"
                      ? "bg-white text-[#2C3E50] shadow-md"
                      : "bg-transparent text-gray-500 hover:text-gray-700"
                  }`}
                >
                  <LogIn className="w-5 h-5" />
                  Login
                </button>
                <button
                  onClick={() => setActiveTab("register")}
                  className={`flex-1 py-3 px-6 rounded-full font-medium text-base transition-all flex items-center justify-center gap-2 ${
                    activeTab === "register"
                      ? "bg-white text-[#2C3E50] shadow-md"
                      : "bg-transparent text-gray-500 hover:text-gray-700"
                  }`}
                >
                  <Building2 className="w-5 h-5" />
                  Register Your Organization
                </button>
              </div>

              {/* ── Login Tab ── */}
              {activeTab === "login" && (
                <div className="max-w-lg mx-auto">
                  <div className="flex justify-center mb-8">
                    <div className="w-24 h-24 bg-gradient-to-br from-[#2C3E50] to-[#34495E] rounded-full flex items-center justify-center shadow-lg">
                      <Briefcase className="w-12 h-12 text-white" />
                    </div>
                  </div>

                  <form onSubmit={handleUnifiedLogin} className="space-y-5">
                    <div className="space-y-2">
                      <Label htmlFor="loginEmailOrID" className="text-base flex items-center gap-2">
                        Work Email / Employee ID
                        {loginEmailOrID && (
                          <span className="ml-auto flex items-center gap-1 text-sm">
                            {loginInputIcon}
                            <span className={isEmployeeID(loginEmailOrID) ? "text-[#2ECC71] font-semibold" : "text-[#2C3E50]"}>
                              {isEmployeeID(loginEmailOrID) ? "Employee ID" : "Email"}
                            </span>
                          </span>
                        )}
                      </Label>
                      <Input
                        id="loginEmailOrID"
                        type="text"
                        placeholder="Enter your work email or Employee ID"
                        value={loginEmailOrID}
                        onChange={(e) => setLoginEmailOrID(e.target.value.trim())}
                        required
                        className="bg-white h-12 text-base border-gray-300"
                      />
                      {loginEmailOrID && isEmployeeID(loginEmailOrID) && (
                        <p className="text-sm text-[#2ECC71] flex items-center gap-2 font-medium">
                          <IdCard className="w-4 h-4" />
                          Employee ID detected — logging in as employee
                        </p>
                      )}
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="loginPassword" className="text-base">Password</Label>
                      <Input
                        id="loginPassword"
                        type="password"
                        placeholder="Enter your password"
                        value={loginPassword}
                        onChange={(e) => setLoginPassword(e.target.value)}
                        required
                        className="bg-white h-12 text-base border-gray-300"
                      />
                    </div>

                    <div className="text-right">
                      <button
                        type="button"
                        className="text-sm text-[#2C3E50] hover:text-[#F39C12] font-medium hover:underline"
                        onClick={() => onNavigate("employee-forgot-password")}
                      >
                        Forgot Password?
                      </button>
                    </div>

                    <Button
                      type="submit"
                      className="w-full bg-[#2C3E50] hover:bg-[#1F2D3D] text-white h-12 text-base font-semibold"
                    >
                      Access Portal
                    </Button>

                    <div className="text-center pt-4">
                      <p className="text-sm text-muted-foreground">
                        Want to partner with us?{" "}
                        <button
                          type="button"
                          className="text-[#2C3E50] hover:text-[#F39C12] font-semibold"
                          onClick={() => setActiveTab("register")}
                        >
                          Register your organization
                        </button>
                      </p>
                    </div>
                  </form>
                </div>
              )}

              {/* ── Register Tab ── */}
              {activeTab === "register" && (
                <div>
                  <div className="mb-6 text-center">
                    <h2 className="text-2xl font-semibold text-[#2C3E50] mb-2">Register Your Organization</h2>
                    <p className="text-muted-foreground">Become a trusted wellness service provider</p>
                  </div>

                  <form onSubmit={handleOrganizationSubmit} className="space-y-8 max-w-4xl mx-auto">

                    {/* ── Contact Person ── */}
                    <div className="space-y-4">
                      <h3 className="font-semibold text-[#2C3E50] border-b-2 border-[#F39C12] pb-2 text-lg">
                        Contact Person Information
                      </h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="name">Contact Person Name *</Label>
                          <Input
                            id="name"
                            type="text"
                            placeholder="Enter contact person's name"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            required
                            className="bg-white border-2 border-gray-300 focus:border-[#2C3E50]"
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="email">Email *</Label>
                          <Input
                            id="email"
                            type="email"
                            placeholder="your.email@example.com"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                            className="bg-white border-2 border-gray-300 focus:border-[#2C3E50]"
                          />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="contactNumber">Contact Number *</Label>
                        <Input
                          id="contactNumber"
                          type="tel"
                          placeholder="+91 98765 43210"
                          value={contactNumber}
                          onChange={(e) => setContactNumber(e.target.value)}
                          required
                          className="bg-white border-2 border-gray-300 focus:border-[#2C3E50]"
                        />
                      </div>
                    </div>

                    {/* ── Organization Information ── */}
                    <div className="space-y-4">
                      <h3 className="font-semibold text-[#2C3E50] border-b-2 border-[#F39C12] pb-2 text-lg">
                        Organization Information
                      </h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="legalName">Legal Name *</Label>
                          <Input
                            id="legalName"
                            type="text"
                            placeholder="Enter legal name of the organization"
                            value={legalName}
                            onChange={(e) => setLegalName(e.target.value)}
                            required
                            className="bg-white border-2 border-gray-300 focus:border-[#2C3E50]"
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="brandName">Brand Name *</Label>
                          <Input
                            id="brandName"
                            type="text"
                            placeholder="Enter brand name"
                            value={brandName}
                            onChange={(e) => setBrandName(e.target.value)}
                            required
                            className="bg-white border-2 border-gray-300 focus:border-[#2C3E50]"
                          />
                        </div>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="organizationType">Organization Type *</Label>
                          <Select
                            value={organizationType}
                            onValueChange={(v) => setOrganizationType(v as "LLP" | "Pvt Ltd" | "NGO" | "Sole Proprietor")}
                          >
                            <SelectTrigger className="bg-white border-2 border-gray-300">
                              <SelectValue placeholder="Select organization type" />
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
                          <Label htmlFor="yearEstablished">Year Established *</Label>
                          <Input
                            id="yearEstablished"
                            type="number"
                            placeholder="e.g., 2020"
                            value={yearEstablished}
                            onChange={(e) => setYearEstablished(e.target.value)}
                            required
                            className="bg-white border-2 border-gray-300 focus:border-[#2C3E50]"
                            min="1900"
                            max={new Date().getFullYear()}
                          />
                        </div>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="numberOfEmployees">Number of Employees *</Label>
                          <Input
                            id="numberOfEmployees"
                            type="number"
                            placeholder="Enter number of employees"
                            value={numberOfEmployees}
                            onChange={(e) => setNumberOfEmployees(e.target.value)}
                            required
                            className="bg-white border-2 border-gray-300 focus:border-[#2C3E50]"
                            min="1"
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="website">Website (Optional)</Label>
                          <Input
                            id="website"
                            type="url"
                            placeholder="https://www.example.com"
                            value={website}
                            onChange={(e) => setWebsite(e.target.value)}
                            className="bg-white border-2 border-gray-300 focus:border-[#2C3E50]"
                          />
                        </div>
                      </div>
                    </div>

                    {/* ── Service Configuration ── */}
                    <div className="space-y-4">
                      <h3 className="font-semibold text-[#2C3E50] border-b-2 border-[#F39C12] pb-2 text-lg">
                        Service Configuration
                      </h3>

                      {/* Service Partner Selector */}
                      <div className="space-y-3">
                        <Label className="text-base">
                          Service Partner Type <span className="text-red-500">*</span>
                        </Label>
                        <div className="flex flex-col gap-3 p-4 border rounded-lg bg-[#ECF0F1]">
                          {SERVICE_PARTNERS.map((partner) => (
                            <label
                              key={partner.id}
                              className="flex items-center gap-3 cursor-pointer"
                            >
                              <input
                                type="radio"
                                name="servicePartner"
                                value={partner.id}
                                checked={selectedServicePartner === partner.id}
                                onChange={() => setSelectedServicePartner(partner.id)}
                                className="w-4 h-4 accent-[#2C3E50]"
                              />
                              <span className="text-sm text-[#34495E]">{partner.label}</span>
                            </label>
                          ))}
                        </div>
                      </div>

                      {/* Service Delivery & Coverage */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                        <div className="space-y-2">
                          <Label htmlFor="serviceDeliveryType">Service Delivery Type *</Label>
                          <Select
                            value={serviceDeliveryType}
                            onValueChange={(v) => setServiceDeliveryType(v as "At-Home" | "Online" | "Both")}
                          >
                            <SelectTrigger className="bg-white border-2 border-gray-300">
                              <SelectValue placeholder="Select service type" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="At-Home">At-Home</SelectItem>
                              <SelectItem value="Online">Online</SelectItem>
                              <SelectItem value="Both">Both</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="coverageArea">Coverage Area *</Label>
                          <Input
                            id="coverageArea"
                            type="text"
                            placeholder="e.g., Mumbai, Pune, Bangalore"
                            value={coverageArea}
                            onChange={(e) => setCoverageArea(e.target.value)}
                            required
                            className="bg-white border-2 border-gray-300 focus:border-[#2C3E50]"
                          />
                          <p className="text-xs text-muted-foreground">Separate multiple areas with commas</p>
                        </div>
                      </div>

                      {/* Languages */}
                      <div className="space-y-2">
                        <Label>Languages Supported * (Select at least one)</Label>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-2 p-4 border rounded-lg bg-[#ECF0F1]">
                          {availableLanguages.map(language => (
                            <div key={language} className="flex items-center space-x-2">
                              <Checkbox
                                id={language}
                                checked={languagesSupported.includes(language)}
                                onCheckedChange={() => handleLanguageToggle(language)}
                              />
                              <Label htmlFor={language} className="cursor-pointer text-sm">
                                {language}
                              </Label>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Emergency Support */}
                      <div className="flex items-center space-x-2 p-3 border rounded-lg bg-white">
                        <Checkbox
                          id="emergencySupport"
                          checked={emergencySupport}
                          onCheckedChange={(checked) => setEmergencySupport(checked as boolean)}
                        />
                        <Label htmlFor="emergencySupport" className="cursor-pointer text-sm">
                          We provide 24/7 emergency support
                        </Label>
                      </div>
                    </div>

                    {/* ── Security Information ── */}
                    <div className="space-y-4">
                      <h3 className="font-semibold text-[#2C3E50] border-b-2 border-[#F39C12] pb-2 text-lg">
                        Security Information
                      </h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="password">Password *</Label>
                          <Input
                            id="password"
                            type="password"
                            placeholder="Create a password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                            className="bg-white border-2 border-gray-300 focus:border-[#2C3E50]"
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="confirmPassword">Confirm Password *</Label>
                          <Input
                            id="confirmPassword"
                            type="password"
                            placeholder="Confirm your password"
                            value={confirmPassword}
                            onChange={(e) => setConfirmPassword(e.target.value)}
                            required
                            className="bg-white border-2 border-gray-300 focus:border-[#2C3E50]"
                          />
                        </div>
                      </div>
                    </div>

                    {/* Dashboard preview banner */}
                    {selectedServicePartner && (() => {
                      const sp = SERVICE_PARTNERS.find(p => p.id === selectedServicePartner)!;
                      return (
                        <div className="flex items-center gap-3 p-4 rounded-xl border-2 border-[#2C3E50] bg-[#EBF5FB]">
                          <div>
                            <p className="font-semibold text-[#2C3E50]">
                              You'll be redirected to the {sp.label} Partner Dashboard
                            </p>
                          </div>
                        </div>
                      );
                    })()}

                    <Button
                      type="submit"
                      className="w-full bg-[#2ECC71] hover:bg-[#27AE60] text-white h-12 text-base font-semibold"
                    >
                      Register as Service Provider
                    </Button>

                    <div className="text-center pt-4">
                      <p className="text-sm text-muted-foreground">
                        Already have an account?{" "}
                        <button
                          type="button"
                          className="text-[#2C3E50] hover:text-[#F39C12] font-semibold"
                          onClick={() => setActiveTab("login")}
                        >
                          Login here
                        </button>
                      </p>
                    </div>
                  </form>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}