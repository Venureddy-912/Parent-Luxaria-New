/**
 * Mock Employee Data Storage
 * In production, this would be fetched from backend API
 */

export interface EmployeeData {
  employeeID: string;
  fullName: string;
  email: string;
  phone: string;
  role: string;
  specialization: string;
  experience: string;
  tempPassword: string;
  status: "Active" | "Inactive";
  assignedPartner: string;
  serviceType: string;
  dateCreated: string;
  lastLogin?: string;
}

// Mock employee database - In production, this would be in a database
export const MOCK_EMPLOYEES: Record<string, EmployeeData> = {
  "PL2026EMP00001": {
    employeeID: "PL2026EMP00001",
    fullName: "Dr. Priya Sharma",
    email: "priya.sharma@example.com",
    phone: "+91 98765 43210",
    role: "Nurse",
    specialization: "Geriatric Care",
    experience: "8",
    tempPassword: "TempPass@123",
    status: "Active",
    assignedPartner: "CareNest Premium Health Services",
    serviceType: "CareNest",
    dateCreated: "2026-01-15",
    lastLogin: "2026-03-13"
  },
  "PL2026EMPB002A": {
    employeeID: "PL2026EMPB002A",
    fullName: "Rajesh Kumar",
    email: "rajesh.kumar@example.com",
    phone: "+91 98765 43211",
    role: "Trainer",
    specialization: "Senior Fitness & Mobility",
    experience: "10",
    tempPassword: "Secure#456",
    status: "Active",
    assignedPartner: "RejuvaFit Wellness Center",
    serviceType: "RejuvaFit",
    dateCreated: "2026-02-01",
    lastLogin: "2026-03-12"
  },
  "PL2026EMPC003X": {
    employeeID: "PL2026EMPC003X",
    fullName: "Anita Mehta",
    email: "anita.mehta@example.com",
    phone: "+91 98765 43212",
    role: "Therapist",
    specialization: "Massage & Relaxation Therapy",
    experience: "12",
    tempPassword: "Pass$789",
    status: "Active",
    assignedPartner: "BlissTouch Spa & Wellness",
    serviceType: "BlissTouch",
    dateCreated: "2026-02-10",
    lastLogin: "2026-03-11"
  },
  "PL2026EMPD004Y": {
    employeeID: "PL2026EMPD004Y",
    fullName: "Suresh Patel",
    email: "suresh.patel@example.com",
    phone: "+91 98765 43213",
    role: "Dietitian",
    specialization: "Nutritional Counseling",
    experience: "6",
    tempPassword: "Diet@2026",
    status: "Active",
    assignedPartner: "NutriScan Health Labs",
    serviceType: "NutriScan",
    dateCreated: "2026-02-20",
    lastLogin: "2026-03-10"
  },
  "PL2026EMPE005Z": {
    employeeID: "PL2026EMPE005Z",
    fullName: "Meera Desai",
    email: "meera.desai@example.com",
    phone: "+91 98765 43214",
    role: "Specialist",
    specialization: "Meal Planning & Preparation",
    experience: "15",
    tempPassword: "Meal#2026",
    status: "Active",
    assignedPartner: "MealAura Culinary Services",
    serviceType: "MealAura",
    dateCreated: "2026-01-25",
    lastLogin: "2026-03-09"
  },
  "PL2026EMP00002": {
    employeeID: "PL2026EMP00002",
    fullName: "Dr. Amit Verma",
    email: "amit.verma@example.com",
    phone: "+91 98765 43215",
    role: "Doctor",
    specialization: "General Physician & Health Checkups",
    experience: "12",
    tempPassword: "Doctor@123",
    status: "Active",
    assignedPartner: "NutriScan Health Labs",
    serviceType: "NutriScan",
    dateCreated: "2026-02-05",
    lastLogin: "2026-03-16"
  }
};

/**
 * Get employee data by Employee ID
 * @param employeeID - The employee ID (e.g., PL2026EMP00001)
 * @returns EmployeeData or null if not found
 */
export function getEmployeeByID(employeeID: string): EmployeeData | null {
  const normalizedID = employeeID.toUpperCase().trim();
  return MOCK_EMPLOYEES[normalizedID] || null;
}

/**
 * Validate employee credentials
 * @param employeeID - The employee ID
 * @param password - The password to validate
 * @returns boolean indicating if credentials are valid
 */
export function validateEmployeeCredentials(employeeID: string, password: string): boolean {
  const employee = getEmployeeByID(employeeID);
  if (!employee) return false;
  
  // In production, passwords would be hashed
  return employee.tempPassword === password;
}

/**
 * Update employee last login timestamp
 * @param employeeID - The employee ID
 */
export function updateEmployeeLastLogin(employeeID: string): void {
  const normalizedID = employeeID.toUpperCase().trim();
  if (MOCK_EMPLOYEES[normalizedID]) {
    MOCK_EMPLOYEES[normalizedID].lastLogin = new Date().toISOString().split('T')[0];
  }
}