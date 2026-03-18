import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import {
  Search,
  ArrowUpRight,
  ArrowDownRight,
  IndianRupee,
  ShoppingCart,
  UserPlus,
  Target,
  ArrowLeft,
} from "lucide-react";
import {
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { getServiceConfig } from "../config/serviceConfig";
import type { ServiceType } from "../types";

interface UnifiedSalesDashboardProps {
  serviceType?: ServiceType;
  onNavigate: (page: string) => void;
}

export function UnifiedSalesDashboard({
  serviceType = "CareNest",
  onNavigate,
}: UnifiedSalesDashboardProps) {
  const [dateFilter, setDateFilter] = useState("monthly");

  // Get service-specific configuration
  const config = getServiceConfig(serviceType);

  // Mock data for monthly sales performance (would come from API in production)
  const monthlySalesData = [
    { month: "Jan", revenue: 45000, bookings: 28 },
    { month: "Feb", revenue: 52000, bookings: 35 },
    { month: "Mar", revenue: 48000, bookings: 30 },
    { month: "Apr", revenue: 61000, bookings: 42 },
    { month: "May", revenue: 55000, bookings: 38 },
    { month: "Jun", revenue: 67000, bookings: 45 },
    { month: "Jul", revenue: 72000, bookings: 50 },
    { month: "Aug", revenue: 68000, bookings: 47 },
  ];

  // Service sales breakdown - uses config for service-specific data
  const serviceSalesData = config.sampleServices;

  // Recent sales (would come from API in production)
  const recentSales = [
    {
      id: 1,
      clientName: "Rajesh Kumar",
      service: config.sampleServices[0].name,
      employee: "Priya Sharma",
      amount: 8500,
      date: "2026-03-10",
      status: "Completed",
    },
    {
      id: 2,
      clientName: "Anita Desai",
      service: config.sampleServices[1].name,
      employee: "Amit Patel",
      amount: 6000,
      date: "2026-03-09",
      status: "Completed",
    },
    {
      id: 3,
      clientName: "Suresh Menon",
      service: config.sampleServices[2].name,
      employee: "Kavita Iyer",
      amount: 9500,
      date: "2026-03-09",
      status: "Pending",
    },
    {
      id: 4,
      clientName: "Meera Singh",
      service: config.sampleServices[3].name,
      employee: "Ravi Kumar",
      amount: 3500,
      date: "2026-03-08",
      status: "Completed",
    },
    {
      id: 5,
      clientName: "Vikram Reddy",
      service: config.sampleServices[0].name,
      employee: "Sneha Nair",
      amount: 7000,
      date: "2026-03-08",
      status: "Cancelled",
    },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Completed":
        return "bg-green-100 text-green-700 border-green-200";
      case "Pending":
        return "bg-yellow-100 text-yellow-700 border-yellow-200";
      case "Cancelled":
        return "bg-red-100 text-red-700 border-red-200";
      default:
        return "bg-gray-100 text-gray-700 border-gray-200";
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Main Content */}
      <main className="w-full">
        {/* Top Header */}
        <header className="bg-white border-b border-gray-200 sticky top-0 z-10">
          <div className="px-8 py-4">
            {/* Back Button Row */}
            <div className="mb-4">
              <Button
                variant="ghost"
                onClick={() => onNavigate("dashboard")}
                className="text-[#2C3E50] hover:text-[#2ECC71] hover:bg-[#2ECC71]/10"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Partner Dashboard
              </Button>
            </div>

            {/* Main Header Row */}
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-2xl font-bold text-[#2C3E50]">{config.salesTitle}</h1>
                <p className="text-sm text-gray-500">{config.salesSubtitle}</p>
              </div>

              <div className="flex items-center gap-4">
                <Select value={dateFilter} onValueChange={setDateFilter}>
                  <SelectTrigger className="w-40">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="today">Today</SelectItem>
                    <SelectItem value="weekly">Weekly</SelectItem>
                    <SelectItem value="monthly">Monthly</SelectItem>
                  </SelectContent>
                </Select>

                <div className="relative">
                  <Search className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                  <Input
                    type="text"
                    placeholder="Search..."
                    className="pl-10 w-64"
                  />
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Dashboard Content */}
        <div className="p-8 space-y-6">
          {/* Sales Summary Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Total Revenue */}
            <Card className="border-none shadow-md hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-[#2ECC71] to-[#27AE60] rounded-lg flex items-center justify-center">
                    <IndianRupee className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex items-center gap-1 text-green-600 text-sm font-medium">
                    <ArrowUpRight className="w-4 h-4" />
                    12.5%
                  </div>
                </div>
                <h3 className="text-sm font-medium text-gray-500 mb-1">Total Revenue</h3>
                <p className="text-3xl font-bold text-[#2C3E50]">₹4,31,000</p>
              </CardContent>
            </Card>

            {/* Total Bookings */}
            <Card className="border-none shadow-md hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-[#3498DB] to-[#2980B9] rounded-lg flex items-center justify-center">
                    <ShoppingCart className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex items-center gap-1 text-green-600 text-sm font-medium">
                    <ArrowUpRight className="w-4 h-4" />
                    8.3%
                  </div>
                </div>
                <h3 className="text-sm font-medium text-gray-500 mb-1">Total Bookings</h3>
                <p className="text-3xl font-bold text-[#2C3E50]">315</p>
              </CardContent>
            </Card>

            {/* New Clients */}
            <Card className="border-none shadow-md hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-[#F39C12] to-[#E67E22] rounded-lg flex items-center justify-center">
                    <UserPlus className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex items-center gap-1 text-red-600 text-sm font-medium">
                    <ArrowDownRight className="w-4 h-4" />
                    2.1%
                  </div>
                </div>
                <h3 className="text-sm font-medium text-gray-500 mb-1">New Clients</h3>
                <p className="text-3xl font-bold text-[#2C3E50]">48</p>
              </CardContent>
            </Card>

            {/* Conversion Rate */}
            <Card className="border-none shadow-md hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-[#9B59B6] to-[#8E44AD] rounded-lg flex items-center justify-center">
                    <Target className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex items-center gap-1 text-green-600 text-sm font-medium">
                    <ArrowUpRight className="w-4 h-4" />
                    5.7%
                  </div>
                </div>
                <h3 className="text-sm font-medium text-gray-500 mb-1">Conversion Rate</h3>
                <p className="text-3xl font-bold text-[#2C3E50]">68.5%</p>
              </CardContent>
            </Card>
          </div>

          {/* Charts Row */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Monthly Sales Performance Chart */}
            <Card className="lg:col-span-2 border-none shadow-md">
              <CardHeader>
                <CardTitle className="text-lg font-semibold text-[#2C3E50]">
                  Monthly Sales Performance
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={monthlySalesData}>
                    <CartesianGrid key="grid" strokeDasharray="3 3" stroke="#f0f0f0" />
                    <XAxis key="xaxis" dataKey="month" stroke="#888" />
                    <YAxis key="yaxis" stroke="#888" />
                    <Tooltip key="tooltip" />
                    <Legend key="legend" />
                    <Line
                      key="revenue-line"
                      type="monotone"
                      dataKey="revenue"
                      stroke="#2ECC71"
                      strokeWidth={3}
                      name="Revenue (₹)"
                    />
                    <Line
                      key="bookings-line"
                      type="monotone"
                      dataKey="bookings"
                      stroke="#3498DB"
                      strokeWidth={3}
                      name="Bookings"
                    />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Service Sales Breakdown */}
            <Card className="border-none shadow-md">
              <CardHeader>
                <CardTitle className="text-lg font-semibold text-[#2C3E50]">
                  Service Sales Breakdown
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      key="pie"
                      data={serviceSalesData}
                      cx="50%"
                      cy="50%"
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="value"
                      label={(entry) => `₹${(entry.value / 1000).toFixed(0)}k`}
                    >
                      {serviceSalesData.map((entry, index) => (
                        <Cell key={`pie-cell-${index}-${entry.name}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip key="pie-tooltip" />
                  </PieChart>
                </ResponsiveContainer>
                <div className="mt-4 space-y-2">
                  {serviceSalesData.map((service) => (
                    <div key={service.name} className="flex items-center justify-between text-sm">
                      <div className="flex items-center gap-2">
                        <div
                          className="w-3 h-3 rounded-full"
                          style={{ backgroundColor: service.color }}
                        ></div>
                        <span className="text-gray-600">{service.name}</span>
                      </div>
                      <span className="font-semibold text-[#2C3E50]">
                        ₹{(service.value / 1000).toFixed(0)}k
                      </span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Recent Sales Table */}
          <Card className="border-none shadow-md">
            <CardHeader>
              <CardTitle className="text-lg font-semibold text-[#2C3E50]">
                Recent Sales
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-200">
                      <th className="text-left py-3 px-4 text-sm font-semibold text-gray-600">
                        Client Name
                      </th>
                      <th className="text-left py-3 px-4 text-sm font-semibold text-gray-600">
                        Service Booked
                      </th>
                      <th className="text-left py-3 px-4 text-sm font-semibold text-gray-600">
                        Employee
                      </th>
                      <th className="text-left py-3 px-4 text-sm font-semibold text-gray-600">
                        Amount
                      </th>
                      <th className="text-left py-3 px-4 text-sm font-semibold text-gray-600">
                        Date
                      </th>
                      <th className="text-left py-3 px-4 text-sm font-semibold text-gray-600">
                        Status
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {recentSales.map((sale) => (
                      <tr key={sale.id} className="border-b border-gray-100 hover:bg-gray-50">
                        <td className="py-3 px-4 text-sm font-medium text-[#2C3E50]">
                          {sale.clientName}
                        </td>
                        <td className="py-3 px-4 text-sm text-gray-600">
                          {sale.service}
                        </td>
                        <td className="py-3 px-4 text-sm text-gray-600">
                          {sale.employee}
                        </td>
                        <td className="py-3 px-4 text-sm font-semibold text-[#2C3E50]">
                          ₹{sale.amount.toLocaleString()}
                        </td>
                        <td className="py-3 px-4 text-sm text-gray-600">
                          {new Date(sale.date).toLocaleDateString("en-IN", {
                            day: "numeric",
                            month: "short",
                          })}
                        </td>
                        <td className="py-3 px-4">
                          <span
                            className={`inline-block px-3 py-1 rounded-full text-xs font-medium border ${getStatusColor(
                              sale.status
                            )}`}
                          >
                            {sale.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
