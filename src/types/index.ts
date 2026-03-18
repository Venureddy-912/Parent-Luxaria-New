// Shared TypeScript types and interfaces

export type UserRole = "parent" | "partner" | "admin" | "employee";

export type ServiceType =
  | "CareNest"
  | "NutriScan"
  | "MealAura"
  | "RejuvaFit"
  | "BlissTouch";

export interface User {
  name: string;
  email: string;
  role: UserRole;
  phone?: string;
  address?: string;
  serviceType?: ServiceType;
  dateOfBirth?: string;
  bloodGroup?: string;
  governmentId?: string;
  landmark?: string;
  employeeID?: string;
  age?: number;
  gender?: "Male" | "Female" | "Other";
  primaryContactName?: string;
  primaryContactRelationship?: string;
  primaryContactPhone?: string;
  secondaryContactName?: string;
  secondaryContactRelationship?: string;
  secondaryContactPhone?: string;
  organizationData?: {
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
  };
}

export interface Appointment {
  service: string;
  date: string;
  time: string;
  price: string;
  status: "upcoming" | "completed" | "cancelled";
  module?: string;    // Service module (CareNest, NutriScan, etc.)
  partner?: string;   // Service provider name
}

export interface Booking {
  id: number;
  service: string;
  clientName: string;
  date: string;
  time: string;
  address: string;
  phone: string;
  price: string;
  status?: "Pending" | "Confirmed" | "Cancelled";
}

export interface Event {
  id: number;
  name: string;
  date: string;
  time: string;
  location: string;
  attendees: number;
  maxAttendees: number;
  category: string;
  description: string;
  status?: string;
  imageUrl?: string;
}

export interface Service {
  id: number;
  name: string;
  module: string;
  price: string;
  active: boolean;
  description?: string;
  duration?: string;
}

// New Admin Types for Partner, Employee, and Client Management

export interface PartnerOrganization {
  id: number;
  legalName: string;
  brandName: string;
  organizationType: "LLP" | "Pvt Ltd" | "NGO" | "Sole Proprietor";
  yearEstablished: number;
  numberOfEmployees: number;
  website?: string;
  serviceCategories: ServiceCategory[];
  serviceType: "At-Home" | "Online" | "Both";
  coverageArea: string[];
  languagesSupported: string[];
  emergencySupport: boolean;
}

export type ServiceCategory = 
  | "Home Care" 
  | "Nursing" 
  | "Physiotherapy" 
  | "Fitness Training" 
  | "Mental Therapy" 
  | "Nutrition" 
  | "Emergency Support";

export interface Employee {
  id: number;
  fullName: string;
  role: "Caregiver" | "Trainer" | "Doctor" | "Nurse" | "Therapist";
  age: number;
  gender: "Male" | "Female" | "Other";
  contactNumber: string;
  email: string;
  assignedPartner: string;
  languagesSupported: string[];
  experience: number; // in years
}

export interface EmergencyContact {
  contactName: string;
  relationship: string;
  phone: string;
}

export interface Client {
  id: number;
  fullName: string;
  age: number;
  gender: "Male" | "Female" | "Other";
  dateOfBirth: string;
  bloodGroup?: string;
  governmentId?: string;
  address: string;
  landmark?: string;
  primaryEmergencyContact: EmergencyContact;
  secondaryEmergencyContact?: EmergencyContact;
  assignedPartner?: string;
}