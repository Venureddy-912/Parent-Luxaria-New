import { useState } from "react";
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
  Heart,
  CheckCircle2,
  ArrowLeft,
  Shield,
  Eye,
  EyeOff,
  IdCard,
  Building2,
} from "lucide-react";
import { toast } from "sonner@2.0.3";

interface EmployeeForgotPasswordPageProps {
  onNavigate: (page: string) => void;
}

export function EmployeeForgotPasswordPage({
  onNavigate,
}: EmployeeForgotPasswordPageProps) {
  const [step, setStep] = useState<
    "employeeId" | "otp" | "password" | "success"
  >("employeeId");
  const [employeeId, setEmployeeId] = useState("");
  const [otp, setOtp] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] =
    useState(false);

  // Mock OTP for demo purposes
  const [generatedOtp] = useState("123456");

  const handleSendOtp = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validate Employee ID format
    const employeeIdPattern = /^PL\d{4}EMP[A-Z0-9]+$/i;
    if (!employeeIdPattern.test(employeeId.trim())) {
      toast.error("Invalid Employee ID format", {
        description: "Employee ID must be in format: PL2026EMP00001",
        duration: 3000,
        closeButton: true,
      });
      return;
    }

    // Simulate sending OTP
    toast.success(`OTP sent for Employee ID: ${employeeId}`, {
      description: `Demo OTP: ${generatedOtp} (for testing)`,
      duration: 2000,
      closeButton: true,
    });
    setStep("otp");
  };

  const handleVerifyOtp = (e: React.FormEvent) => {
    e.preventDefault();
    if (otp === generatedOtp) {
      toast.success("OTP verified successfully!", {
        duration: 2000,
        closeButton: true,
      });
      setStep("password");
    } else {
      toast.error("Invalid OTP. Please try again.", {
        duration: 2000,
        closeButton: true,
      });
    }
  };

  const handleResetPassword = (e: React.FormEvent) => {
    e.preventDefault();

    // Validation
    if (newPassword.length < 6) {
      toast.error(
        "Password must be at least 6 characters long",
        {
          duration: 2000,
          closeButton: true,
        }
      );
      return;
    }

    if (newPassword !== confirmPassword) {
      toast.error("Passwords do not match", {
        duration: 2000,
        closeButton: true,
      });
      return;
    }

    // Simulate password reset
    toast.success("Password reset successful!", {
      duration: 2000,
      closeButton: true,
    });
    setStep("success");

    // Redirect to partner register page (employee login tab) after 2 seconds
    setTimeout(() => {
      onNavigate("partner-register");
    }, 2000);
  };

  const handleResendOtp = () => {
    toast.success(`OTP resent for Employee ID: ${employeeId}`, {
      description: `Demo OTP: ${generatedOtp} (for testing)`,
      duration: 2000,
      closeButton: true,
    });
  };

  // Success Screen
  if (step === "success") {
    return (
      <div className="min-h-screen flex items-center justify-center px-4 py-12 bg-gradient-to-br from-[#ECF0F1] to-white">
        <div className="w-full max-w-md">
          <Card className="border-[#2ECC71] shadow-xl">
            <CardContent className="pt-6">
              <div className="text-center">
                <CheckCircle2 className="w-16 h-16 text-[#2ECC71] mx-auto mb-4" />
                <h2 className="text-2xl font-semibold text-[#2C3E50] mb-2">
                  Password Reset Successful!
                </h2>
                <p className="text-muted-foreground mb-6">
                  Your password has been reset successfully. You
                  can now login to the Employee Portal with your new password.
                </p>
                <div className="bg-[#ECF0F1] p-4 rounded-lg mb-4">
                  <p className="text-sm text-[#34495E] flex items-center justify-center gap-2">
                    <IdCard className="w-4 h-4" />
                    <span className="font-mono font-semibold">{employeeId}</span>
                  </p>
                </div>
                <p className="text-sm text-muted-foreground mb-6">
                  Redirecting to Employee Login...
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-12 bg-gradient-to-br from-[#ECF0F1] to-white">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-2 mb-2">
            <Heart
              className="w-12 h-12 text-[#F39C12]"
              fill="#F39C12"
            />
            <span className="text-2xl font-semibold text-[#2C3E50]">
              Parents Luxuria
            </span>
          </div>
          <p className="text-sm text-[#F39C12] font-medium mb-3">
            Premium Senior Wellness Care
          </p>
          <div className="flex items-center justify-center gap-2 text-[#2C3E50]">
            <Building2 className="w-5 h-5" />
            <p className="font-semibold">
              Employee Password Reset
            </p>
          </div>
        </div>

        {/* Step 1: Enter Employee ID */}
        {step === "employeeId" && (
          <Card className="shadow-xl">
            <CardHeader className="bg-gradient-to-r from-[#2C3E50] to-[#34495E]">
              <CardTitle className="text-white flex items-center gap-2">
                <IdCard className="w-5 h-5" />
                Forgot Password?
              </CardTitle>
              <CardDescription className="text-white/80">
                Enter your Employee ID and we'll send you an
                OTP to reset your password
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-6">
              <form
                onSubmit={handleSendOtp}
                className="space-y-4"
              >
                <div className="space-y-2">
                  <Label htmlFor="employeeId" className="text-[#2C3E50] font-medium">
                    Employee ID
                  </Label>
                  <Input
                    id="employeeId"
                    type="text"
                    placeholder="PL2026EMP00001"
                    value={employeeId}
                    onChange={(e) => setEmployeeId(e.target.value.toUpperCase())}
                    required
                    className="bg-white h-12 text-base font-mono"
                  />
                  <p className="text-xs text-muted-foreground">
                    Format: PL2026EMP00001 (letters and numbers)
                  </p>
                </div>

                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                  <p className="text-sm text-[#34495E]">
                    <strong className="flex items-center gap-2 mb-1">
                      <Shield className="w-4 h-4 text-[#2C3E50]" />
                      Security Note:
                    </strong>
                    If your Employee ID is valid, an OTP will be sent to your registered contact information.
                  </p>
                </div>

                <Button
                  type="submit"
                  className="w-full bg-[#2C3E50] hover:bg-[#1F2D3D] h-12 text-base font-semibold"
                >
                  Send OTP
                </Button>

                <div className="text-center pt-4">
                  <button
                    type="button"
                    className="text-sm text-[#2C3E50] hover:text-[#F39C12] inline-flex items-center gap-1 font-medium hover:underline"
                    onClick={() => onNavigate("partner-register")}
                  >
                    <ArrowLeft className="w-4 h-4" />
                    Back to Employee Login
                  </button>
                </div>
              </form>
            </CardContent>
          </Card>
        )}

        {/* Step 2: Verify OTP */}
        {step === "otp" && (
          <Card className="shadow-xl">
            <CardHeader className="bg-gradient-to-r from-[#2C3E50] to-[#34495E]">
              <CardTitle className="text-white flex items-center gap-2">
                <Shield className="w-5 h-5 text-[#2ECC71]" />
                Verify OTP
              </CardTitle>
              <CardDescription className="text-white/80">
                Enter the 6-digit OTP sent for Employee ID:{" "}
                <span className="font-semibold font-mono text-white">
                  {employeeId}
                </span>
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-6">
              <form
                onSubmit={handleVerifyOtp}
                className="space-y-4"
              >
                <div className="space-y-2">
                  <Label htmlFor="otp" className="text-[#2C3E50] font-medium">
                    One-Time Password (OTP)
                  </Label>
                  <Input
                    id="otp"
                    type="text"
                    placeholder="Enter 6-digit OTP"
                    value={otp}
                    onChange={(e) =>
                      setOtp(
                        e.target.value
                          .replace(/\D/g, "")
                          .slice(0, 6),
                      )
                    }
                    required
                    maxLength={6}
                    className="bg-white text-center text-2xl tracking-widest h-14"
                  />
                  <p className="text-xs text-muted-foreground text-center">
                    Demo OTP: <span className="font-mono font-semibold">{generatedOtp}</span> (for testing
                    purposes)
                  </p>
                </div>

                <Button
                  type="submit"
                  className="w-full bg-[#2C3E50] hover:bg-[#1F2D3D] h-12 text-base font-semibold"
                  disabled={otp.length !== 6}
                >
                  Verify OTP
                </Button>

                <div className="text-center pt-4 space-y-2">
                  <p className="text-sm text-muted-foreground">
                    Didn't receive the OTP?{" "}
                    <button
                      type="button"
                      className="text-[#2C3E50] hover:text-[#F39C12] font-medium hover:underline"
                      onClick={handleResendOtp}
                    >
                      Resend OTP
                    </button>
                  </p>
                  <button
                    type="button"
                    className="text-sm text-[#2C3E50] hover:text-[#F39C12] inline-flex items-center gap-1 font-medium hover:underline"
                    onClick={() => setStep("employeeId")}
                  >
                    <ArrowLeft className="w-4 h-4" />
                    Change Employee ID
                  </button>
                </div>
              </form>
            </CardContent>
          </Card>
        )}

        {/* Step 3: Enter New Password */}
        {step === "password" && (
          <Card className="shadow-xl">
            <CardHeader className="bg-gradient-to-r from-[#2C3E50] to-[#34495E]">
              <CardTitle className="text-white">Create New Password</CardTitle>
              <CardDescription className="text-white/80">
                Enter your new password. Make sure it's strong
                and secure.
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-6">
              <form
                onSubmit={handleResetPassword}
                className="space-y-4"
              >
                <div className="space-y-2">
                  <Label htmlFor="newPassword" className="text-[#2C3E50] font-medium">
                    New Password
                  </Label>
                  <div className="relative">
                    <Input
                      id="newPassword"
                      type={showPassword ? "text" : "password"}
                      placeholder="Enter new password"
                      value={newPassword}
                      onChange={(e) =>
                        setNewPassword(e.target.value)
                      }
                      required
                      className="bg-white pr-10 h-12"
                    />
                    <button
                      type="button"
                      onClick={() =>
                        setShowPassword(!showPassword)
                      }
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-[#2C3E50]"
                    >
                      {showPassword ? (
                        <EyeOff className="w-4 h-4" />
                      ) : (
                        <Eye className="w-4 h-4" />
                      )}
                    </button>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="confirmPassword" className="text-[#2C3E50] font-medium">
                    Confirm Password
                  </Label>
                  <div className="relative">
                    <Input
                      id="confirmPassword"
                      type={
                        showConfirmPassword
                          ? "text"
                          : "password"
                      }
                      placeholder="Confirm new password"
                      value={confirmPassword}
                      onChange={(e) =>
                        setConfirmPassword(e.target.value)
                      }
                      required
                      className="bg-white pr-10 h-12"
                    />
                    <button
                      type="button"
                      onClick={() =>
                        setShowConfirmPassword(
                          !showConfirmPassword,
                        )
                      }
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-[#2C3E50]"
                    >
                      {showConfirmPassword ? (
                        <EyeOff className="w-4 h-4" />
                      ) : (
                        <Eye className="w-4 h-4" />
                      )}
                    </button>
                  </div>
                </div>

                <div className="bg-[#ECF0F1] p-4 rounded-lg border border-gray-200">
                  <p className="text-sm font-semibold text-[#2C3E50] mb-2">
                    Password requirements:
                  </p>
                  <ul className="text-sm text-[#34495E] space-y-1">
                    <li
                      className={
                        newPassword.length >= 6
                          ? "text-[#2ECC71] font-medium"
                          : ""
                      }
                    >
                      • At least 6 characters long
                    </li>
                    <li
                      className={
                        newPassword === confirmPassword &&
                        newPassword !== ""
                          ? "text-[#2ECC71] font-medium"
                          : ""
                      }
                    >
                      • Passwords match
                    </li>
                  </ul>
                </div>

                <Button
                  type="submit"
                  className="w-full bg-[#2C3E50] hover:bg-[#1F2D3D] h-12 text-base font-semibold"
                >
                  Reset Password
                </Button>

                <div className="text-center pt-4">
                  <button
                    type="button"
                    className="text-sm text-[#2C3E50] hover:text-[#F39C12] inline-flex items-center gap-1 font-medium hover:underline"
                    onClick={() => onNavigate("partner-register")}
                  >
                    <ArrowLeft className="w-4 h-4" />
                    Back to Employee Login
                  </button>
                </div>
              </form>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
