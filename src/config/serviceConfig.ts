import {
  Home,
  Activity,
  UtensilsCrossed,
  Dumbbell,
  Sparkles,
  type LucideIcon,
} from "lucide-react";
import type { ServiceType } from "../types";

export interface ServiceConfig {
  id: string;
  name: string;
  title: string;
  description: string;
  tagline: string;
  icon: LucideIcon;
  salesRoute: string;
  salesTitle: string;
  salesSubtitle: string;
  // Sample service categories for sales breakdown (can be replaced with API data)
  sampleServices: Array<{ name: string; value: number; color: string }>;
}

export const SERVICE_CONFIGS: Record<ServiceType, ServiceConfig> = {
  CareNest: {
    id: "carenest",
    name: "CareNest",
    title: "CareNest - Home Nursing Care Provider",
    description: "Providing compassionate home nursing and elderly care services",
    tagline: "Manage your home nursing care bookings and services",
    icon: Home,
    salesRoute: "carenest-sales",
    salesTitle: "CareNest Sales Tracker",
    salesSubtitle: "Monitor your sales performance and revenue",
    sampleServices: [
      { name: "Care Services", value: 145000, color: "#2ECC71" },
      { name: "Health Checkups", value: 98000, color: "#3498DB" },
      { name: "Nutrition Plans", value: 76000, color: "#F39C12" },
      { name: "Wellness Programs", value: 112000, color: "#9B59B6" },
    ],
  },
  NutriScan: {
    id: "nutriscan",
    name: "NutriScan",
    title: "NutriScan - Health Screening & Diagnostics",
    description: "Comprehensive health checkups and diagnostic services for seniors",
    tagline: "Manage your health screening bookings and diagnostic services",
    icon: Activity,
    salesRoute: "nutriscan-sales",
    salesTitle: "NutriScan Sales Tracker",
    salesSubtitle: "Monitor your diagnostic sales and revenue",
    sampleServices: [
      { name: "Health Checkups", value: 125000, color: "#3498DB" },
      { name: "Blood Tests", value: 88000, color: "#E74C3C" },
      { name: "Full Body Scans", value: 96000, color: "#F39C12" },
      { name: "Diagnostic Packages", value: 74000, color: "#9B59B6" },
    ],
  },
  MealAura: {
    id: "mealaura",
    name: "MealAura",
    title: "MealAura - Premium Meal Planning & Nutrition",
    description: "Customized meal plans and nutritional guidance for healthy aging",
    tagline: "Manage your meal planning and nutrition consultation services",
    icon: UtensilsCrossed,
    salesRoute: "mealaura-sales",
    salesTitle: "MealAura Sales Tracker",
    salesSubtitle: "Monitor your nutrition service performance",
    sampleServices: [
      { name: "Meal Planning", value: 110000, color: "#F39C12" },
      { name: "Diet Consultations", value: 82000, color: "#2ECC71" },
      { name: "Recipe Packages", value: 65000, color: "#3498DB" },
      { name: "Nutrition Programs", value: 95000, color: "#9B59B6" },
    ],
  },
  RejuvaFit: {
    id: "rejuvafit",
    name: "RejuvaFit",
    title: "RejuvaFit - Fitness & Physiotherapy",
    description: "Specialized fitness programs and physiotherapy for senior wellness",
    tagline: "Manage your fitness and physiotherapy service bookings",
    icon: Dumbbell,
    salesRoute: "rejuvafit-sales",
    salesTitle: "RejuvaFit Sales Tracker",
    salesSubtitle: "Track your fitness program performance",
    sampleServices: [
      { name: "Fitness Training", value: 135000, color: "#E74C3C" },
      { name: "Physiotherapy", value: 102000, color: "#3498DB" },
      { name: "Yoga Sessions", value: 78000, color: "#2ECC71" },
      { name: "Wellness Programs", value: 88000, color: "#9B59B6" },
    ],
  },
  BlissTouch: {
    id: "blisstouch",
    name: "BlissTouch",
    title: "BlissTouch - Spa & Wellness Services",
    description: "Rejuvenating spa treatments and wellness therapies for seniors",
    tagline: "Manage your spa and wellness service appointments",
    icon: Sparkles,
    salesRoute: "blisstouch-sales",
    salesTitle: "BlissTouch Sales Tracker",
    salesSubtitle: "Monitor your spa service performance",
    sampleServices: [
      { name: "Spa Treatments", value: 118000, color: "#9B59B6" },
      { name: "Massage Therapy", value: 95000, color: "#3498DB" },
      { name: "Aromatherapy", value: 72000, color: "#2ECC71" },
      { name: "Wellness Packages", value: 85000, color: "#F39C12" },
    ],
  },
};

export function getServiceConfig(serviceType: ServiceType): ServiceConfig {
  return SERVICE_CONFIGS[serviceType] || SERVICE_CONFIGS.CareNest;
}