import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import { ArrowLeft, TrendingUp, DollarSign, Users, Target } from "lucide-react";

interface PartnerAnalyticsDashboardProps {
  onBack: () => void;
  onNavigate?: (page: string) => void;
}

export function PartnerAnalyticsDashboard({ onBack, onNavigate }: PartnerAnalyticsDashboardProps) {
  const [selectedPartner, setSelectedPartner] = useState<string | null>(null); // null means "All Partners"

  const partners = [
    { id: "carenest", name: "CareNest - Home Nursing", route: "carenest-sales" },
    { id: "nutriscan", name: "NutriScan - Health Checkups", route: "nutriscan-sales" },
    { id: "mealaura", name: "MealAura - Meal Planning", route: "mealaura-sales" },
    { id: "rejuvafit", name: "RejuvaFit - Fitness", route: "rejuvafit-sales" },
    { id: "blisstouch", name: "BlissTouch - Grooming", route: "blisstouch-sales" },
  ];

  const partnerStats = {
    carenest: {
      revenue: "₹4,31,000",
      revenueNum: 431000,
      bookings: 315,
      clients: 48,
      conversionRate: "68.5%",
      conversionNum: 68.5,
    },
    nutriscan: {
      revenue: "₹3,85,000",
      revenueNum: 385000,
      bookings: 267,
      clients: 42,
      conversionRate: "72.3%",
      conversionNum: 72.3,
    },
    mealaura: {
      revenue: "₹2,95,000",
      revenueNum: 295000,
      bookings: 198,
      clients: 35,
      conversionRate: "65.8%",
      conversionNum: 65.8,
    },
    rejuvafit: {
      revenue: "₹3,45,000",
      revenueNum: 345000,
      bookings: 225,
      clients: 38,
      conversionRate: "69.2%",
      conversionNum: 69.2,
    },
    blisstouch: {
      revenue: "₹2,75,000",
      revenueNum: 275000,
      bookings: 182,
      clients: 32,
      conversionRate: "64.5%",
      conversionNum: 64.5,
    },
  };

  // Calculate aggregated stats for all partners
  const calculateAllPartnersStats = () => {
    const allStats = Object.values(partnerStats);
    const totalRevenue = allStats.reduce((sum, stat) => sum + stat.revenueNum, 0);
    const totalBookings = allStats.reduce((sum, stat) => sum + stat.bookings, 0);
    const totalClients = allStats.reduce((sum, stat) => sum + stat.clients, 0);
    const avgConversion = allStats.reduce((sum, stat) => sum + stat.conversionNum, 0) / allStats.length;

    return {
      revenue: `₹${(totalRevenue / 100000).toFixed(2)}L`,
      bookings: totalBookings,
      clients: totalClients,
      conversionRate: `${avgConversion.toFixed(1)}%`,
    };
  };

  const currentPartner = selectedPartner ? partners.find((p) => p.id === selectedPartner) : null;
  const currentStats = selectedPartner 
    ? partnerStats[selectedPartner as keyof typeof partnerStats]
    : calculateAllPartnersStats();

  const handlePartnerClick = (partnerId: string) => {
    // Toggle selection: if clicking the same partner, deselect it
    setSelectedPartner(selectedPartner === partnerId ? null : partnerId);
  };

  const handleViewDashboard = () => {
    if (currentPartner && onNavigate) {
      onNavigate(currentPartner.route);
    }
  };

  return (
    <div className="min-h-screen bg-[#ECF0F1]">
      {/* Header */}
      <div className="bg-[#417690] text-white">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <TrendingUp className="w-8 h-8 text-[#F39C12]" />
              <div>
                <h1 className="text-2xl">Partner Analytics Dashboard</h1>
                <p className="text-sm text-white/80">View detailed sales and performance metrics</p>
              </div>
            </div>
            <Button 
              variant="outline"
              className="bg-white/10 border-white/20 text-white hover:bg-white/20"
              onClick={onBack}
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Admin
            </Button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-8">
        {/* Partner Selector */}
        

        {/* Partner Overview */}
        <div className="mb-8">
          <h2 className="text-2xl font-semibold text-[#2C3E50] mb-6">
            {selectedPartner ? currentPartner?.name : "All Partners"} - Performance Overview
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="border-l-4 border-l-[#2ECC71]">
              <CardHeader className="pb-3">
                <CardDescription>Total Revenue</CardDescription>
                <CardTitle className="text-3xl flex items-center gap-2">
                  <DollarSign className="w-8 h-8 text-[#2ECC71]" />
                  {currentStats.revenue}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-2 text-sm text-[#2ECC71]">
                  <TrendingUp className="w-4 h-4" />
                  <span>+12.5% from last month</span>
                </div>
              </CardContent>
            </Card>

            <Card className="border-l-4 border-l-[#3498DB]">
              <CardHeader className="pb-3">
                <CardDescription>Total Bookings</CardDescription>
                <CardTitle className="text-3xl">{currentStats.bookings}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-2 text-sm text-[#3498DB]">
                  <TrendingUp className="w-4 h-4" />
                  <span>+8.3% growth</span>
                </div>
              </CardContent>
            </Card>

            <Card className="border-l-4 border-l-[#F39C12]">
              <CardHeader className="pb-3">
                <CardDescription>New Clients</CardDescription>
                <CardTitle className="text-3xl flex items-center gap-2">
                  <Users className="w-8 h-8 text-[#F39C12]" />
                  {currentStats.clients}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-2 text-sm text-[#F39C12]">
                  <span>This month</span>
                </div>
              </CardContent>
            </Card>

            <Card className="border-l-4 border-l-[#9B59B6]">
              <CardHeader className="pb-3">
                <CardDescription>Conversion Rate</CardDescription>
                <CardTitle className="text-3xl flex items-center gap-2">
                  <Target className="w-8 h-8 text-[#9B59B6]" />
                  {currentStats.conversionRate}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-2 text-sm text-[#9B59B6]">
                  <TrendingUp className="w-4 h-4" />
                  <span>+5.7% improvement</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Action Card */}
        <Card className="bg-gradient-to-r from-[#2C3E50] to-[#34495E] text-white">
          
        </Card>

        {/* Quick Stats Grid */}
        <div className="mt-8">
          <h3 className="text-xl font-semibold text-[#2C3E50] mb-4">
            {selectedPartner ? "Other Partners" : "Select a Partner"} - Quick Overview
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            {partners.map((partner) => {
              const stats = partnerStats[partner.id as keyof typeof partnerStats];
              return (
                <Card
                  key={partner.id}
                  className={`cursor-pointer transition-all hover:shadow-lg ${
                    selectedPartner === partner.id ? "ring-2 ring-[#2ECC71]" : ""
                  }`}
                  onClick={() => handlePartnerClick(partner.id)}
                >
                  <CardHeader>
                    <CardTitle className="text-sm">{partner.name.split(" - ")[0]}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Revenue</span>
                        <span className="font-semibold">{stats.revenue}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Bookings</span>
                        <span className="font-semibold">{stats.bookings}</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}