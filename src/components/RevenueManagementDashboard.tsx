import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Badge } from "./ui/badge";
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from "./ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "./ui/table";
import { toast } from "sonner@2.0.3";
import { 
  IndianRupee,
  TrendingUp,
  CreditCard,
  AlertCircle,
  Check,
  X,
  Edit,
  ArrowLeft,
  Heart
} from "lucide-react";

interface RevenueManagementDashboardProps {
  onBack: () => void;
  onNavigate?: (page: string) => void;
}

export function RevenueManagementDashboard({ onBack, onNavigate }: RevenueManagementDashboardProps) {
  const [selectedMonth, setSelectedMonth] = useState<number>(1); // 0-11 for months (1 = February)
  const [selectedYear, setSelectedYear] = useState<number>(2026);
  const [selectedView, setSelectedView] = useState<"monthly" | "overall">("monthly");
  
  // Commission rates state
  const [commissionRates, setCommissionRates] = useState({
    CareNest: 25,
    RejuvaFit: 25,
    NutriScan: 20,
    MealAura: 25,
    BlissTouch: 25
  });
  
  const [editingCommission, setEditingCommission] = useState<string | null>(null);
  const [tempCommissionValue, setTempCommissionValue] = useState<number>(0);

  const months = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ];

  const years = Array.from({ length: 10 }, (_, i) => 2020 + i); // 2020-2029

  const getFormattedMonthYear = () => {
    return `${months[selectedMonth]} ${selectedYear}`;
  };

  const handleCommissionChange = (brand: string, value: number) => {
    setCommissionRates(prev => ({
      ...prev,
      [brand]: value
    }));
    setEditingCommission(null);
  };

  return (
    <div className="min-h-screen bg-[#ECF0F1]">
      {/* Header */}
      <div className="bg-[#9b59b6] text-white">
        <div className="max-w-7xl mx-auto px-6 py-4">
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
              <Heart className="w-8 h-8 text-[#F39C12]" fill="#F39C12" />
              <div>
                <h1 className="text-2xl">Revenue Management</h1>
                <p className="text-sm text-white/80">Track partner revenue, commissions, and payment status</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Breadcrumb */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-6 py-3">
          
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-8">
        <Card className="mb-8">
          <CardHeader className="pb-6 bg-gradient-to-r from-[#F39C12]/10 to-transparent">
            <CardTitle className="text-[20px] font-semibold flex items-center gap-2">
              <IndianRupee className="w-6 h-6 text-[#F39C12]" />
              Partner Revenue & Financial Management
            </CardTitle>
            <CardDescription>Track partner revenue, commissions, and payment status</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Revenue Overview Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <Card className="border-l-4 border-l-[#2ECC71]">
                <CardHeader className="pb-3">
                  <CardDescription>Total Platform Revenue</CardDescription>
                  <CardTitle className="text-2xl">₹24,56,000</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center gap-2 text-sm text-[#2ECC71]">
                    <TrendingUp className="w-4 h-4" />
                    <span>+12.5% from last month</span>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-l-4 border-l-[#F39C12]">
                <CardHeader className="pb-3">
                  <CardDescription>Partner Payouts</CardDescription>
                  <CardTitle className="text-2xl">₹18,42,000</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center gap-2 text-sm text-[#F39C12]">
                    <CreditCard className="w-4 h-4" />
                    <span>75% of total revenue</span>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-l-4 border-l-[#2C3E50]">
                <CardHeader className="pb-3">
                  <CardDescription>Platform Commission</CardDescription>
                  <CardTitle className="text-2xl">₹6,14,000</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center gap-2 text-sm text-[#2C3E50]">
                    <IndianRupee className="w-4 h-4" />
                    <span>25% commission rate</span>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-l-4 border-l-[#e74c3c]">
                <CardHeader className="pb-3">
                  <CardDescription>Pending Payments</CardDescription>
                  <CardTitle className="text-2xl">₹3,28,000</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center gap-2 text-sm text-[#e74c3c]">
                    <AlertCircle className="w-4 h-4" />
                    <span>4 partners awaiting payment</span>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Partner Revenue Table */}
            <div>
              <h3 className="text-lg font-semibold text-[#2C3E50] mb-4">Partner-wise Revenue Breakdown</h3>
              
              {/* View Controls */}
              <div className="flex items-center gap-4 mb-4 flex-wrap">
                <div className="flex items-center gap-2">
                  <Label className="text-sm font-medium text-[#2C3E50]">View:</Label>
                  <Select value={selectedView} onValueChange={(value: "monthly" | "overall") => setSelectedView(value)}>
                    <SelectTrigger className="w-[140px]">
                      <SelectValue placeholder="Select view" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="monthly">Monthly</SelectItem>
                      <SelectItem value="overall">Overall</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                {selectedView === "monthly" && (
                  <div className="flex items-center gap-2">
                    <Label className="text-sm font-medium text-[#2C3E50]">Month:</Label>
                    <Select 
                      value={selectedMonth.toString()} 
                      onValueChange={(value) => setSelectedMonth(parseInt(value))}
                    >
                      <SelectTrigger className="w-[140px]">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {months.map((month, index) => (
                          <SelectItem key={index} value={index.toString()}>
                            {month}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    
                    <Label className="text-sm font-medium text-[#2C3E50]">Year:</Label>
                    <Select 
                      value={selectedYear.toString()} 
                      onValueChange={(value) => setSelectedYear(parseInt(value))}
                    >
                      <SelectTrigger className="w-[100px]">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {years.map((year) => (
                          <SelectItem key={year} value={year.toString()}>
                            {year}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                )}
              </div>

              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Partner</TableHead>
                    <TableHead>Gross Revenue</TableHead>
                    <TableHead>Commission</TableHead>
                    <TableHead>Partner Payout</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  <TableRow>
                    <TableCell className="font-medium">CareNest</TableCell>
                    <TableCell>₹12,45,000</TableCell>
                    <TableCell className="text-[#F39C12]">₹3,11,250</TableCell>
                    <TableCell className="text-[#2C3E50]">₹9,33,750</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-medium">RejuvaFit</TableCell>
                    <TableCell>₹8,92,000</TableCell>
                    <TableCell className="text-[#F39C12]">₹2,23,000</TableCell>
                    <TableCell className="text-[#2C3E50]">₹6,69,000</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-medium">MealAura</TableCell>
                    <TableCell>₹6,78,000</TableCell>
                    <TableCell className="text-[#F39C12]">₹1,69,500</TableCell>
                    <TableCell className="text-[#2C3E50]">₹5,08,500</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-medium">NutriScan</TableCell>
                    <TableCell>₹5,34,000</TableCell>
                    <TableCell className="text-[#F39C12]">₹1,33,500</TableCell>
                    <TableCell className="text-[#2C3E50]">₹4,00,500</TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </div>

            {/* Commission Structure */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg flex items-center justify-between">
                    <span>Commission Structure</span>
                    <span className="text-xs text-muted-foreground font-normal">Click pencil icon to edit</span>
                  </CardTitle>
                  {selectedView === "monthly" && (
                    <CardDescription className="text-xs text-[#F39C12] flex items-center gap-1">
                      <AlertCircle className="w-3 h-3" />
                      Changes apply to {getFormattedMonthYear()} only
                    </CardDescription>
                  )}
                </CardHeader>
                <CardContent className="space-y-3">
                  {(Object.keys(commissionRates) as Array<keyof typeof commissionRates>).map((brand) => (
                    <div key={brand} className="flex justify-between items-center pb-2 border-b last:border-b-0">
                      <span className="text-sm text-muted-foreground">
                        {brand === 'CareNest' && 'CareNest (Home Nursing)'}
                        {brand === 'RejuvaFit' && 'RejuvaFit (Fitness)'}
                        {brand === 'NutriScan' && 'NutriScan (Health Checkups)'}
                        {brand === 'MealAura' && 'MealAura (Meal Planning)'}
                        {brand === 'BlissTouch' && 'BlissTouch (Grooming)'}
                      </span>
                      <div className="flex items-center gap-2">
                        {editingCommission === brand ? (
                          <>
                            <Input
                              type="number"
                              min="0"
                              max="100"
                              value={tempCommissionValue}
                              onChange={(e) => setTempCommissionValue(parseInt(e.target.value) || 0)}
                              className="w-16 h-7 text-sm"
                              autoFocus
                            />
                            <span className="text-sm">%</span>
                            <Button
                              size="sm"
                              variant="ghost"
                              className="h-7 w-7 p-0 text-[#2ECC71] hover:text-[#27AE60] hover:bg-[#2ECC71]/10"
                              onClick={() => {
                                handleCommissionChange(brand, tempCommissionValue);
                                const monthYear = getFormattedMonthYear();
                                const message = selectedView === "monthly" 
                                  ? `Commission rate for ${brand} updated to ${tempCommissionValue}% for ${monthYear}`
                                  : `Commission rate for ${brand} updated to ${tempCommissionValue}%`;
                                toast.success(message, {
                                  duration: 3000,
                                  closeButton: true,
                                });
                              }}
                            >
                              <Check className="w-4 h-4" />
                            </Button>
                            <Button
                              size="sm"
                              variant="ghost"
                              className="h-7 w-7 p-0 text-red-600 hover:text-red-700 hover:bg-red-50"
                              onClick={() => setEditingCommission(null)}
                            >
                              <X className="w-4 h-4" />
                            </Button>
                          </>
                        ) : (
                          <>
                            <Badge variant="outline">{commissionRates[brand]}%</Badge>
                            <Button
                              size="sm"
                              variant="ghost"
                              className="h-7 w-7 p-0 text-[#2C3E50] hover:text-[#1F2D3D] hover:bg-[#2C3E50]/10"
                              onClick={() => {
                                setEditingCommission(brand);
                                setTempCommissionValue(commissionRates[brand]);
                              }}
                            >
                              <Edit className="w-3 h-3" />
                            </Button>
                          </>
                        )}
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}