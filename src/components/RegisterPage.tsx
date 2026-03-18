import { useState } from "react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Textarea } from "./ui/textarea";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "./ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import { Heart } from "lucide-react";

interface RegisterPageProps {
  onRegister: (
    name: string,
    email: string,
    password: string,
    role: "parent" | "partner",
    dateOfBirth?: string,
    bloodGroup?: string,
    governmentId?: string,
    address?: string,
    landmark?: string,
    contactNumber?: string,
    age?: number,
    gender?: "Male" | "Female" | "Other",
    primaryContactName?: string,
    primaryContactRelationship?: string,
    primaryContactPhone?: string,
    secondaryContactName?: string,
    secondaryContactRelationship?: string,
    secondaryContactPhone?: string,
  ) => void;
  onNavigate: (page: string) => void;
}

export function RegisterPage({
  onRegister,
  onNavigate,
}: RegisterPageProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [dateOfBirth, setDateOfBirth] = useState("");
  const [bloodGroup, setBloodGroup] = useState("");
  const [governmentId, setGovernmentId] = useState("");
  const [address, setAddress] = useState("");
  const [landmark, setLandmark] = useState("");
  const [contactNumber, setContactNumber] = useState("");
  const [age, setAge] = useState("");
  const [gender, setGender] = useState<"Male" | "Female" | "Other" | "">("");
  const [primaryContactName, setPrimaryContactName] = useState("");
  const [primaryContactRelationship, setPrimaryContactRelationship] =
    useState("");
  const [primaryContactPhone, setPrimaryContactPhone] = useState("");
  const [secondaryContactName, setSecondaryContactName] = useState("");
  const [secondaryContactRelationship, setSecondaryContactRelationship] =
    useState("");
  const [secondaryContactPhone, setSecondaryContactPhone] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (password !== confirmPassword) {
      alert("Passwords do not match!");
      return;
    }

    onRegister(
      name,
      email,
      password,
      "parent",
      dateOfBirth,
      bloodGroup,
      governmentId,
      address,
      landmark,
      contactNumber,
      age ? Number(age) : undefined,
      gender,
      primaryContactName,
      primaryContactRelationship,
      primaryContactPhone,
      secondaryContactName,
      secondaryContactRelationship,
      secondaryContactPhone
    );
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-2xl">
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-2 mb-2">
            <Heart
              className="w-12 h-12 text-[#F39C12]"
              fill="#F39C12"
            />
            <span className="text-2xl text-[#2C3E50]">
              Parents Luxuria
            </span>
          </div>
          <p className="text-sm text-[#F39C12] mb-3">
            Premium Senior Wellness Care
          </p>
          <p className="text-muted-foreground">
            Create your account to get started.
          </p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Client Registration</CardTitle>
            <CardDescription>
              For Parents & Family Members Only
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Basic Information */}
              <div className="space-y-4">
                <h3 className="font-medium text-[#2C3E50] border-b pb-2">
                  Basic Information
                </h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">Full Name *</Label>
                    <Input
                      id="name"
                      type="text"
                      placeholder="Enter your full name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      required
                      className="bg-white"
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
                      className="bg-white"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="contactNumber">Contact Number *</Label>
                    <Input
                      id="contactNumber"
                      type="tel"
                      placeholder="+91 98765 43210"
                      value={contactNumber}
                      onChange={(e) => setContactNumber(e.target.value)}
                      required
                      className="bg-white"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="dateOfBirth">Date of Birth *</Label>
                    <Input
                      id="dateOfBirth"
                      type="date"
                      value={dateOfBirth}
                      onChange={(e) => setDateOfBirth(e.target.value)}
                      required
                      className="bg-white"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="bloodGroup">Blood Group *</Label>
                    <Select value={bloodGroup} onValueChange={setBloodGroup} required>
                      <SelectTrigger className="bg-white">
                        <SelectValue placeholder="Select blood group" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="A+">A+</SelectItem>
                        <SelectItem value="A-">A-</SelectItem>
                        <SelectItem value="B+">B+</SelectItem>
                        <SelectItem value="B-">B-</SelectItem>
                        <SelectItem value="AB+">AB+</SelectItem>
                        <SelectItem value="AB-">AB-</SelectItem>
                        <SelectItem value="O+">O+</SelectItem>
                        <SelectItem value="O-">O-</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="governmentId">Government ID (Aadhaar) *</Label>
                    <Input
                      id="governmentId"
                      type="text"
                      placeholder="1234 5678 9012"
                      value={governmentId}
                      onChange={(e) => setGovernmentId(e.target.value)}
                      required
                      className="bg-white"
                      maxLength={12}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="age">Age *</Label>
                    <Input
                      id="age"
                      type="number"
                      placeholder="Enter your age"
                      value={age}
                      onChange={(e) => setAge(e.target.value)}
                      required
                      className="bg-white"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="gender">Gender *</Label>
                    <Select value={gender} onValueChange={setGender} required>
                      <SelectTrigger className="bg-white">
                        <SelectValue placeholder="Select gender" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Male">Male</SelectItem>
                        <SelectItem value="Female">Female</SelectItem>
                        <SelectItem value="Other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </div>

              {/* Address Information */}
              <div className="space-y-4">
                <h3 className="font-medium text-[#2C3E50] border-b pb-2">
                  Address Information
                </h3>
                
                <div className="space-y-2">
                  <Label htmlFor="address">Address *</Label>
                  <Textarea
                    id="address"
                    placeholder="Enter your complete address"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    required
                    className="bg-white min-h-[80px]"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="landmark">Landmark (Optional)</Label>
                  <Input
                    id="landmark"
                    type="text"
                    placeholder="e.g., Near City Mall, Opposite Park"
                    value={landmark}
                    onChange={(e) => setLandmark(e.target.value)}
                    className="bg-white"
                  />
                </div>
              </div>

              {/* Contact Information */}
              <div className="space-y-4">
                <h3 className="font-medium text-[#2C3E50] border-b pb-2">
                  Emergency Contact Information
                </h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="primaryContactName">Primary Contact Name *</Label>
                    <Input
                      id="primaryContactName"
                      type="text"
                      placeholder="Enter primary contact name"
                      value={primaryContactName}
                      onChange={(e) => setPrimaryContactName(e.target.value)}
                      required
                      className="bg-white"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="primaryContactRelationship">
                      Primary Contact Relationship *
                    </Label>
                    <Input
                      id="primaryContactRelationship"
                      type="text"
                      placeholder="Enter primary contact relationship"
                      value={primaryContactRelationship}
                      onChange={(e) =>
                        setPrimaryContactRelationship(e.target.value)
                      }
                      required
                      className="bg-white"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="primaryContactPhone">Primary Contact Phone *</Label>
                    <Input
                      id="primaryContactPhone"
                      type="tel"
                      placeholder="+91 98765 43210"
                      value={primaryContactPhone}
                      onChange={(e) => setPrimaryContactPhone(e.target.value)}
                      required
                      className="bg-white"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="secondaryContactName">Secondary Contact Name (Optional)</Label>
                    <Input
                      id="secondaryContactName"
                      type="text"
                      placeholder="Enter secondary contact name"
                      value={secondaryContactName}
                      onChange={(e) => setSecondaryContactName(e.target.value)}
                      className="bg-white"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="secondaryContactRelationship">
                      Secondary Contact Relationship (Optional)
                    </Label>
                    <Input
                      id="secondaryContactRelationship"
                      type="text"
                      placeholder="Enter secondary contact relationship"
                      value={secondaryContactRelationship}
                      onChange={(e) =>
                        setSecondaryContactRelationship(e.target.value)
                      }
                      className="bg-white"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="secondaryContactPhone">Secondary Contact Phone (Optional)</Label>
                    <Input
                      id="secondaryContactPhone"
                      type="tel"
                      placeholder="+91 98765 43210"
                      value={secondaryContactPhone}
                      onChange={(e) => setSecondaryContactPhone(e.target.value)}
                      className="bg-white"
                    />
                  </div>
                </div>
              </div>

              {/* Security Information */}
              <div className="space-y-4">
                <h3 className="font-medium text-[#2C3E50] border-b pb-2">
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
                      className="bg-white"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="confirmPassword">
                      Confirm Password *
                    </Label>
                    <Input
                      id="confirmPassword"
                      type="password"
                      placeholder="Confirm your password"
                      value={confirmPassword}
                      onChange={(e) =>
                        setConfirmPassword(e.target.value)
                      }
                      required
                      className="bg-white"
                    />
                  </div>
                </div>
              </div>

              <Button
                type="submit"
                className="w-full bg-[#F39C12] hover:bg-[#F39C12]/90"
              >
                Register
              </Button>

              <div className="text-center pt-4">
                <p className="text-sm text-muted-foreground">
                  Already have an account?{" "}
                  <button
                    type="button"
                    className="text-[#2C3E50] hover:text-[#F39C12]"
                    onClick={() => onNavigate("login")}
                  >
                    Login here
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