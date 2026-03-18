import { Button } from "./ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "./ui/card";
import {
  Home,
  Stethoscope,
  Utensils,
  Dumbbell,
  Sparkles,
  CheckCircle,
  TrendingUp,
  Users,
  Shield,
  Clock,
  ArrowRight,
} from "lucide-react";

interface PartnerLandingPageProps {
  onNavigate: (page: string) => void;
}

export function PartnerLandingPage({ onNavigate }: PartnerLandingPageProps) {
  const services = [
    {
      id: "carenest",
      name: "CareNest",
      icon: Home,
      description: "Home Nursing & Elderly Care Services",
      details: "Provide compassionate nursing care and elderly support at home",
      color: "#2C3E50",
    },
    {
      id: "nutriscan",
      name: "NutriScan",
      icon: Stethoscope,
      description: "Health Checkup & Diagnostic Services",
      details: "Offer comprehensive health assessments and diagnostics",
      color: "#E74C3C",
    },
    {
      id: "mealaura",
      name: "MealAura",
      icon: Utensils,
      description: "Meal Planning & Nutrition Services",
      details: "Deliver customized meal plans and nutritional guidance",
      color: "#F39C12",
    },
    {
      id: "rejuvafit",
      name: "RejuvaFit",
      icon: Dumbbell,
      description: "Fitness & Wellness Training",
      details: "Provide personalized fitness training for seniors",
      color: "#2ECC71",
    },
    {
      id: "blisstouch",
      name: "BlissTouch",
      icon: Sparkles,
      description: "Grooming & Personal Care Services",
      details: "Offer premium grooming and personal care at home",
      color: "#9B59B6",
    },
  ];

  const benefits = [
    {
      icon: TrendingUp,
      title: "Grow Your Business",
      description: "Access a premium customer base actively seeking quality senior wellness services",
    },
    {
      icon: Users,
      title: "Verified Client Network",
      description: "Connect with verified families who value professional care and are willing to pay for quality",
    },
    {
      icon: Shield,
      title: "Trusted Platform",
      description: "Build credibility through our verified partner system and customer reviews",
    },
    {
      icon: Clock,
      title: "Flexible Operations",
      description: "Manage your schedule, services, and clients through our comprehensive partner dashboard",
    },
  ];

  const stats = [
    { value: "500+", label: "Active Senior Families" },
    { value: "50+", label: "Partner Organizations" },
    { value: "95%", label: "Customer Satisfaction" },
    { value: "24/7", label: "Platform Support" },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-[#2C3E50] via-[#34495E] to-[#2C3E50] text-white py-20 px-4 md:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="mb-6 text-4xl md:text-5xl">
              Partner With Parents Luxuria
            </h1>
            <p className="text-xl md:text-2xl mb-4 text-white/90">
              Join India's Premium Senior Wellness Platform
            </p>
            <p className="text-lg text-white/80 max-w-3xl mx-auto">
              Collaborate with us to deliver exceptional wellness services to seniors
              and their families. Expand your reach, grow your business, and make a
              meaningful impact in the lives of those who deserve the best care.
            </p>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
            {stats.map((stat, index) => (
              <div key={index} className="text-center p-6 bg-white/10 rounded-lg backdrop-blur-sm">
                <div className="text-3xl md:text-4xl font-bold text-[#F39C12] mb-2">
                  {stat.value}
                </div>
                <div className="text-sm md:text-base text-white/80">{stat.label}</div>
              </div>
            ))}
          </div>

          <div className="text-center">
            <Button
              className="bg-[#2ECC71] hover:bg-[#27AE60] text-white px-8 py-6 text-lg"
              onClick={() => onNavigate("partner-register")}
            >
              Register Your Organization
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </div>
        </div>
      </section>

      {/* Service Categories Section */}
      <section className="py-16 px-4 md:px-8 bg-[#ECF0F1]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="mb-4 text-[#2C3E50]">Service Categories for Partnership</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Choose one or more service categories where your organization excels.
              We welcome specialists and multi-service providers.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service) => {
              const Icon = service.icon;
              return (
                <Card
                  key={service.id}
                  className="hover:shadow-lg transition-all duration-300 border-2 hover:border-[#2ECC71]"
                >
                  <CardHeader>
                    <div
                      className="w-16 h-16 rounded-full flex items-center justify-center mb-4"
                      style={{ backgroundColor: service.color }}
                    >
                      <Icon className="w-8 h-8 text-white" />
                    </div>
                    <CardTitle className="text-xl" style={{ color: service.color }}>
                      {service.name}
                    </CardTitle>
                    <CardDescription className="text-base">
                      {service.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">{service.details}</p>
                  </CardContent>
                </Card>
              );
            })}

            {/* Multi-Service Card */}
            <Card className="bg-gradient-to-br from-[#2C3E50] to-[#34495E] text-white hover:shadow-lg transition-all duration-300 border-2 border-[#2C3E50]">
              <CardHeader>
                <div className="w-16 h-16 rounded-full bg-[#F39C12] flex items-center justify-center mb-4">
                  <CheckCircle className="w-8 h-8 text-white" />
                </div>
                <CardTitle className="text-xl text-white">
                  Multi-Service Provider
                </CardTitle>
                <CardDescription className="text-white/80 text-base">
                  Comprehensive Wellness Solutions
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-white/70">
                  Offer multiple services across categories? Register as a
                  multi-service provider and maximize your reach.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-16 px-4 md:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="mb-4 text-[#2C3E50]">Why Partner With Us?</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Join a platform that values quality, professionalism, and the
              well-being of seniors.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {benefits.map((benefit, index) => {
              const Icon = benefit.icon;
              return (
                <Card key={index} className="border-2 hover:border-[#2ECC71] transition-all">
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-lg bg-[#2ECC71]/10 flex items-center justify-center flex-shrink-0">
                        <Icon className="w-6 h-6 text-[#2ECC71]" />
                      </div>
                      <div>
                        <h3 className="text-xl font-semibold text-[#2C3E50] mb-2">
                          {benefit.title}
                        </h3>
                        <p className="text-muted-foreground">{benefit.description}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Partner Requirements Section */}
      <section className="py-16 px-4 md:px-8 bg-[#ECF0F1]">
        <div className="max-w-4xl mx-auto">
          <Card className="border-2 border-[#2C3E50]">
            <CardHeader className="bg-[#2C3E50] text-white">
              <CardTitle className="text-2xl">Partner Requirements</CardTitle>
              <CardDescription className="text-white/80">
                Ensure your organization meets these basic criteria
              </CardDescription>
            </CardHeader>
            <CardContent className="p-8">
              <div className="space-y-4">
                {[
                  "Registered business entity (LLP, Pvt Ltd, NGO, or Sole Proprietor)",
                  "Valid business licenses and certifications for your service category",
                  "Minimum 1 year of experience in senior care/wellness services",
                  "Professional team with verified credentials",
                  "Commitment to quality service and customer satisfaction",
                  "Compliance with healthcare and safety regulations",
                  "Insurance coverage for services provided",
                  "Ability to serve designated coverage areas",
                ].map((requirement, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-[#2ECC71] flex-shrink-0 mt-1" />
                    <p className="text-[#34495E]">{requirement}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Registration Process Section */}
      <section className="py-16 px-4 md:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="mb-4 text-[#2C3E50]">Simple Registration Process</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Get started in just a few steps
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
            {[
              {
                step: "1",
                title: "Register",
                description: "Complete the online registration form with your organization details",
              },
              {
                step: "2",
                title: "Verification",
                description: "Our team reviews your credentials and business documentation",
              },
              {
                step: "3",
                title: "Onboarding",
                description: "Get access to partner dashboard and training materials",
              },
              {
                step: "4",
                title: "Go Live",
                description: "Start receiving bookings and serving premium clients",
              },
            ].map((process, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 rounded-full bg-[#2ECC71] text-white text-2xl font-bold flex items-center justify-center mx-auto mb-4">
                  {process.step}
                </div>
                <h3 className="text-lg font-semibold text-[#2C3E50] mb-2">
                  {process.title}
                </h3>
                <p className="text-sm text-muted-foreground">{process.description}</p>
              </div>
            ))}
          </div>

          <div className="text-center">
            <Button
              className="bg-[#2ECC71] hover:bg-[#27AE60] text-white px-10 py-6 text-lg"
              onClick={() => onNavigate("partner-register")}
            >
              Get Started
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}