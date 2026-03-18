import { createContext, useContext, useState, useCallback, type ReactNode } from "react";
import { toast } from "sonner@2.0.3";
import type { User, UserRole, ServiceType } from "../types";
import { PARTNER_EMAIL_PATTERNS } from "../constants/services";
import { getEmployeeByID, updateEmployeeLastLogin } from "../constants/mockEmployees";
import { adaptUserResponse, adaptAuthResponse } from "../utils/apiAdapters";

// ============================================================================
// API INTEGRATION FLAG
// ============================================================================
// Set this to true when your Django backend is ready
// For now, we use mock data with the same structure the adapters expect
const USE_REAL_API = false;
const API_BASE_URL = "/api"; // Update with your Django API URL

interface AuthContextType {
  user: User | null;
  isLoggedIn: boolean;
  registeredPartners: User[];
  login: (email: string, password: string) => Promise<{ user?: User; redirectTo?: string; error?: string }>;
  register: (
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
    organizationData?: any,
  ) => Promise<{ user: User; redirectTo: string }>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [registeredPartners, setRegisteredPartners] = useState<User[]>([]);

  // Employee ID format: PL + 4-digit year + EMP + alphanumeric (e.g. PL2026EMP00001, PL2026EMPB002A)
  const EMPLOYEE_ID_REGEX = /^PL\d{4}EMP[A-Z0-9]+$/i;

  const login = useCallback(async (email: string, password: string) => {
    // Check if it's an employee ID (format: PL2026EMP00001)
    if (EMPLOYEE_ID_REGEX.test(email.trim())) {
      // Fetch employee data from mock database
      const employeeData = getEmployeeByID(email.trim());
      
      if (!employeeData) {
        toast.error("Employee ID not found. Please contact your supervisor.", { 
          duration: 3000, 
          closeButton: true 
        });
        return { error: "Employee not found" };
      }

      // Update last login timestamp
      updateEmployeeLastLogin(email.trim());

      const newUser: User = {
        name: employeeData.fullName,
        email: employeeData.email,
        role: "employee",
        phone: employeeData.phone,
        employeeID: employeeData.employeeID,
        serviceType: employeeData.serviceType as ServiceType,
      };

      setUser(newUser);
      toast.success(`Welcome back, ${newUser.name}!`, { duration: 2000, closeButton: true });

      return {
        user: newUser,
        redirectTo: "/employee",
      };
    }

    let serviceType: ServiceType | undefined;

    if (email.includes(PARTNER_EMAIL_PATTERNS.CARENEST)) serviceType = "CareNest";
    else if (email.includes(PARTNER_EMAIL_PATTERNS.NUTRISCAN)) serviceType = "NutriScan";
    else if (email.includes(PARTNER_EMAIL_PATTERNS.MEALAURA)) serviceType = "MealAura";
    else if (email.includes(PARTNER_EMAIL_PATTERNS.REJUVAFIT)) serviceType = "RejuvaFit";
    else if (email.includes(PARTNER_EMAIL_PATTERNS.BLISSTOUCH)) serviceType = "BlissTouch";
    else if (email.includes("partner")) serviceType = "CareNest";

    const role: UserRole = email.includes(PARTNER_EMAIL_PATTERNS.ADMIN)
      ? "admin"
      : email.includes("partner")
        ? "partner"
        : "parent";

    // ========================================================================
    // REAL API INTEGRATION (currently disabled - set USE_REAL_API = true)
    // ========================================================================
    if (USE_REAL_API) {
      try {
        const response = await fetch(`${API_BASE_URL}/auth/login/`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ email, password }),
        });

        if (!response.ok) {
          const errorData = await response.json();
          toast.error(errorData.detail || "Login failed", {
            duration: 3000,
            closeButton: true,
          });
          return { error: errorData.detail || "Login failed" };
        }

        const apiData = await response.json();
        
        // CRITICAL: Use adapter to transform snake_case API response to camelCase
        const authResponse = adaptAuthResponse(apiData);
        const adaptedUser = authResponse.user;

        // Store token if provided (for authenticated requests)
        if (authResponse.token) {
          localStorage.setItem("authToken", authResponse.token);
        }

        setUser(adaptedUser);
        toast.success(`Welcome back, ${adaptedUser.name}!`, {
          duration: 2000,
          closeButton: true,
        });

        return {
          user: adaptedUser,
          redirectTo: adaptedUser.role === "admin" ? "/admin" : "/dashboard",
        };
      } catch (error) {
        console.error("Login error:", error);
        toast.error("Network error. Please try again.", {
          duration: 3000,
          closeButton: true,
        });
        return { error: "Network error" };
      }
    }

    // ========================================================================
    // MOCK DATA (for development - remove when backend is ready)
    // ========================================================================
    // TODO: Replace with API call - POST /api/auth/login
    const newUser: User = {
      name: role === "admin" ? "Administrator" : role === "partner" ? "Service Provider" : "Rajesh Kumar",
      email,
      role,
      phone: "+91 9876543210",
      address: "A-123, Green Park, New Delhi - 110016",
      serviceType,
    };

    setUser(newUser);
    toast.success(`Welcome back, ${newUser.name}!`, { duration: 2000, closeButton: true });

    return {
      user: newUser,
      redirectTo: role === "admin" ? "/admin" : "/dashboard",
    };
  }, []);

  const register = useCallback(async (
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
    organizationData?: any,
  ) => {
    // TODO: Replace with API call - POST /api/auth/register
    const newUser: User = {
      name,
      email,
      role,
      phone: contactNumber,
      address,
      dateOfBirth,
      bloodGroup,
      governmentId,
      landmark,
      age,
      gender,
      primaryContactName,
      primaryContactRelationship,
      primaryContactPhone,
      secondaryContactName,
      secondaryContactRelationship,
      secondaryContactPhone,
    };

    if (role === "partner" && organizationData) {
      // Map the selected service partner to the correct ServiceType for dashboard routing
      const selectedCategory: string = Array.isArray(organizationData.serviceCategories)
        ? organizationData.serviceCategories[0] ?? ""
        : "";

      const SERVICE_TYPE_MAP: Record<string, ServiceType> = {
        CareNest: "CareNest",
        NutriScan: "NutriScan",
        MealAura: "MealAura",
        RejuvaFit: "RejuvaFit",
        BlissTouch: "BlissTouch",
      };

      const resolvedServiceType: ServiceType = SERVICE_TYPE_MAP[selectedCategory] ?? "CareNest";
      newUser.serviceType = resolvedServiceType;

      // Store organization data in user object
      newUser.organizationData = organizationData;
      
      // Add partner to registered partners list for admin visibility
      setRegisteredPartners(prev => [...prev, newUser]);
      
      console.log("Partner Organization Data:", organizationData);
      console.log("Assigned serviceType:", resolvedServiceType);
    }

    setUser(newUser);
    toast.success(`Account created successfully! Welcome, ${name}!`, { duration: 2000, closeButton: true });

    return { user: newUser, redirectTo: "/dashboard" };
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    toast.info("You have been logged out.", { duration: 2000, closeButton: true });
  }, []);

  return (
    <AuthContext.Provider value={{ user, isLoggedIn: !!user, registeredPartners, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within AuthProvider");
  return context;
}