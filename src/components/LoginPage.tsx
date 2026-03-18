import { useState } from "react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "./ui/card";
import { Heart, IdCard, AlertTriangle, ExternalLink, Building2 } from "lucide-react";
import { toast } from "sonner@2.0.3";
import { PARTNER_EMAIL_PATTERNS } from "../constants/services";

interface LoginPageProps {
  onLogin: (email: string, password: string) => void;
  onNavigate: (page: string) => void;
}

// Employee ID format: PL + 4-digit year + EMP + 5 digits (e.g. PL2026EMP00001)
const EMPLOYEE_ID_REGEX = /^PL\d{4}EMP\d{5}$/i;

export function LoginPage({
  onLogin,
  onNavigate,
}: LoginPageProps) {
  const [emailOrPhone, setEmailOrPhone] = useState("");
  const [password, setPassword] = useState("");

  const isEmployeeID = EMPLOYEE_ID_REGEX.test(emailOrPhone.trim());
  
  // Check if the email matches any partner pattern
  const emailLower = emailOrPhone.toLowerCase().trim();
  const isPartnerEmail = 
    emailLower.includes(PARTNER_EMAIL_PATTERNS.CARENEST) ||
    emailLower.includes(PARTNER_EMAIL_PATTERNS.NUTRISCAN) ||
    emailLower.includes(PARTNER_EMAIL_PATTERNS.MEALAURA) ||
    emailLower.includes(PARTNER_EMAIL_PATTERNS.REJUVAFIT) ||
    emailLower.includes(PARTNER_EMAIL_PATTERNS.BLISSTOUCH) ||
    emailLower.includes(PARTNER_EMAIL_PATTERNS.ADMIN) ||
    emailLower.includes("partner");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!emailOrPhone || !password) {
      toast.error("Please enter both email/phone and password", {
        duration: 2000,
        closeButton: true,
      });
      return;
    }

    // Block employee IDs — direct them to the Partner Portal
    if (isEmployeeID) {
      toast.error("Employees must log in through the Partner Portal.", {
        duration: 3000,
        closeButton: true,
        description: "Use your Employee ID at the Partner Portal login page.",
      });
      return;
    }

    // Block partner emails — direct them to the Partner Portal
    if (isPartnerEmail) {
      toast.error("Partners must log in through the Partner Portal.", {
        duration: 3000,
        closeButton: true,
        description: "Service partners should use the Partner Portal login page.",
      });
      return;
    }

    onLogin(emailOrPhone, password);
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-12 bg-[#F5F5F5]">
      <div className="w-full max-w-md">
        {/* Brand Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-2 mb-3">
            <Heart
              className="w-12 h-12 text-[#F39C12]"
              fill="#F39C12"
            />
            <span className="text-2xl text-[#2C3E50] font-semibold">
              Parents Luxuria
            </span>
          </div>
          <p className="text-sm text-[#34495E]">
            Premium Senior Wellness Care
          </p>
        </div>

        {/* Login Card */}
        <Card className="shadow-xl bg-white">
          <CardHeader className="text-center pb-6">
            <CardTitle className="text-3xl text-[#2C3E50]">Client Login</CardTitle>
            <p className="text-sm text-[#34495E] mt-2">
              For Parents &amp; Family Members Only
            </p>
          </CardHeader>
          <CardContent className="px-8 pb-8">
            {/* Employee redirect banner */}
            {isEmployeeID && (
              <div className="mb-5 p-4 rounded-lg border-2 border-amber-400 bg-amber-50 flex flex-col gap-2">
                <div className="flex items-center gap-2 text-amber-700">
                  <AlertTriangle className="w-5 h-5 flex-shrink-0" />
                  <span className="font-semibold text-sm">Employee ID Detected</span>
                </div>
                <p className="text-sm text-amber-700">
                  Employees cannot log in here. Please use the <strong>Partner Portal</strong> to access your account with your Employee ID.
                </p>
                <button
                  type="button"
                  onClick={() => onNavigate("partner-register")}
                  className="mt-1 flex items-center gap-1.5 text-sm font-semibold text-[#2C3E50] hover:text-[#F39C12] underline underline-offset-2 transition-colors w-fit"
                >
                  <ExternalLink className="w-4 h-4" />
                  Go to Partner Portal Login
                </button>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="space-y-2">
                <Label htmlFor="emailOrPhone" className="text-base font-medium">
                  Email Address or Phone Number
                </Label>
                <div className="relative">
                  <Input
                    id="emailOrPhone"
                    type="text"
                    placeholder="Enter your email or phone number"
                    value={emailOrPhone}
                    onChange={(e) => setEmailOrPhone(e.target.value.trim())}
                    required
                    className={`bg-white h-12 text-base border-gray-300 ${
                      isEmployeeID 
                        ? "border-amber-400 focus-visible:ring-amber-400" 
                        : ""
                    }`}
                  />
                  {isEmployeeID && (
                    <IdCard className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-amber-500" />
                  )}
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="password" className="text-base font-medium">Password</Label>
                <Input
                  id="password"
                  type="password"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="bg-white h-12 text-base border-gray-300"
                />
              </div>

              <div className="text-right">
                <button
                  type="button"
                  className="text-sm text-[#2C3E50] hover:text-[#F39C12] font-medium hover:underline"
                  onClick={() => onNavigate("forgot-password")}
                >
                  Forgot Password?
                </button>
              </div>

              <Button
                type="submit"
                disabled={isEmployeeID || isPartnerEmail}
                className="w-full bg-[#F39C12] hover:bg-[#E08C0B] text-white h-12 text-base font-semibold shadow-md disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Login
              </Button>

              <div className="text-center pt-2">
                <p className="text-sm text-[#34495E]">
                  Don't have an account?{" "}
                  <button
                    type="button"
                    className="text-[#2C3E50] hover:text-[#F39C12] font-semibold hover:underline"
                    onClick={() => onNavigate("register")}
                  >
                    Register here
                  </button>
                </p>
              </div>

              {/* Partner Portal link at the bottom */}
              <div className="border-t pt-4 text-center">
                <p className="text-xs text-[#7F8C8D]">
                  Are you a service partner or employee?{" "}
                  <button
                    type="button"
                    className="text-[#2C3E50] hover:text-[#F39C12] font-semibold hover:underline"
                    onClick={() => onNavigate("partner-register")}
                  >
                    Access Partner Portal
                  </button>
                </p>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}