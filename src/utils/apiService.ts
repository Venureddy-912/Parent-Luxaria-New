/**
 * API Service Layer
 * 
 * This file provides a centralized service layer for making API calls
 * with automatic snake_case/camelCase conversion using adapters.
 * 
 * Usage Example:
 * ```typescript
 * import { apiService } from '../utils/apiService';
 * 
 * // Login
 * const { user, token } = await apiService.auth.login(email, password);
 * 
 * // Get bookings
 * const bookings = await apiService.bookings.getAll();
 * 
 * // Create booking
 * const newBooking = await apiService.bookings.create(bookingData);
 * ```
 */

import {
  adaptUserResponse,
  adaptUserRequest,
  adaptAuthResponse,
  adaptBookingResponse,
  adaptBookingRequest,
  adaptAppointmentResponse,
  adaptAppointmentRequest,
  adaptPartnerOrganizationResponse,
  adaptPartnerOrganizationRequest,
  adaptEmployeeResponse,
  adaptEmployeeRequest,
  adaptClientResponse,
  adaptClientRequest,
  adaptEventResponse,
  adaptEventRequest,
  adaptServiceResponse,
  adaptServiceRequest,
  adaptPaginatedResponse,
  adaptErrorResponse,
  type AuthResponse,
  type PaginatedResponse,
  type ApiError,
} from "./apiAdapters";

import type {
  User,
  Booking,
  Appointment,
  PartnerOrganization,
  Employee,
  Client,
  Event,
  Service,
} from "../types";

// ============================================================================
// CONFIGURATION
// ============================================================================

const API_BASE_URL = process.env.REACT_APP_API_URL || "/api";

/**
 * Get authentication token from localStorage
 */
const getAuthToken = (): string | null => {
  return localStorage.getItem("authToken");
};

/**
 * Set authentication token in localStorage
 */
const setAuthToken = (token: string): void => {
  localStorage.setItem("authToken", token);
};

/**
 * Clear authentication token from localStorage
 */
const clearAuthToken = (): void => {
  localStorage.removeItem("authToken");
};

// ============================================================================
// HTTP CLIENT
// ============================================================================

/**
 * Generic fetch wrapper with error handling and auth
 */
async function fetchAPI<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<T> {
  const token = getAuthToken();
  
  const headers: HeadersInit = {
    ...options.headers,
  };

  // Only add Content-Type if body is NOT FormData
  // FormData needs browser to auto-generate boundary
  const isFormData = options.body instanceof FormData;
  
  if (!isFormData) {
    headers["Content-Type"] = "application/json";
  }

  // Add authorization header if token exists
  if (token) {
    headers["Authorization"] = `Bearer ${token}`;
  }

  try {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      ...options,
      headers,
    });

    // Handle 401 Unauthorized - token expired or invalid
    if (response.status === 401) {
      clearAuthToken();
      window.location.href = "/";
      throw new Error("Unauthorized - please login again");
    }

    // Parse response
    const data = await response.json();

    // Handle error responses
    if (!response.ok) {
      const error = adaptErrorResponse({ response: { data } });
      throw new Error(error.message);
    }

    return data;
  } catch (error: any) {
    console.error(`API Error [${endpoint}]:`, error);
    throw error;
  }
}

// ============================================================================
// AUTH API
// ============================================================================

const authAPI = {
  /**
   * Login user
   */
  async login(email: string, password: string): Promise<AuthResponse> {
    const apiData = await fetchAPI<any>("/auth/login/", {
      method: "POST",
      body: JSON.stringify({ email, password }),
    });

    const authResponse = adaptAuthResponse(apiData);
    
    // Store token
    if (authResponse.token) {
      setAuthToken(authResponse.token);
    }

    return authResponse;
  },

  /**
   * Register new user (parent or partner)
   */
  async register(userData: Partial<User>): Promise<AuthResponse> {
    const requestData = adaptUserRequest(userData);
    
    const apiData = await fetchAPI<any>("/auth/register/", {
      method: "POST",
      body: JSON.stringify(requestData),
    });

    const authResponse = adaptAuthResponse(apiData);
    
    // Store token
    if (authResponse.token) {
      setAuthToken(authResponse.token);
    }

    return authResponse;
  },

  /**
   * Logout user
   */
  async logout(): Promise<void> {
    try {
      await fetchAPI("/auth/logout/", {
        method: "POST",
      });
    } finally {
      clearAuthToken();
    }
  },

  /**
   * Get current user profile
   */
  async getCurrentUser(): Promise<User> {
    const apiData = await fetchAPI<any>("/auth/me/");
    return adaptUserResponse(apiData);
  },

  /**
   * Update user profile
   */
  async updateProfile(userData: Partial<User>): Promise<User> {
    const requestData = adaptUserRequest(userData);
    const apiData = await fetchAPI<any>("/auth/profile/", {
      method: "PATCH",
      body: JSON.stringify(requestData),
    });
    return adaptUserResponse(apiData);
  },
};

// ============================================================================
// BOOKING API
// ============================================================================

const bookingAPI = {
  /**
   * Get all bookings (with optional filters)
   */
  async getAll(filters?: {
    status?: string;
    service?: string;
    date?: string;
  }): Promise<Booking[]> {
    const queryParams = new URLSearchParams(filters as any).toString();
    const endpoint = `/bookings/${queryParams ? `?${queryParams}` : ""}`;
    
    const apiData = await fetchAPI<any[]>(endpoint);
    return apiData.map(adaptBookingResponse);
  },

  /**
   * Get single booking by ID
   */
  async getById(id: number): Promise<Booking> {
    const apiData = await fetchAPI<any>(`/bookings/${id}/`);
    return adaptBookingResponse(apiData);
  },

  /**
   * Create new booking
   */
  async create(bookingData: Partial<Booking>): Promise<Booking> {
    const requestData = adaptBookingRequest(bookingData);
    const apiData = await fetchAPI<any>("/bookings/", {
      method: "POST",
      body: JSON.stringify(requestData),
    });
    return adaptBookingResponse(apiData);
  },

  /**
   * Update booking
   */
  async update(id: number, bookingData: Partial<Booking>): Promise<Booking> {
    const requestData = adaptBookingRequest(bookingData);
    const apiData = await fetchAPI<any>(`/bookings/${id}/`, {
      method: "PATCH",
      body: JSON.stringify(requestData),
    });
    return adaptBookingResponse(apiData);
  },

  /**
   * Delete booking
   */
  async delete(id: number): Promise<void> {
    await fetchAPI(`/bookings/${id}/`, {
      method: "DELETE",
    });
  },

  /**
   * Update booking status
   */
  async updateStatus(
    id: number,
    status: "Pending" | "Confirmed" | "Cancelled"
  ): Promise<Booking> {
    const apiData = await fetchAPI<any>(`/bookings/${id}/status/`, {
      method: "PATCH",
      body: JSON.stringify({ status }),
    });
    return adaptBookingResponse(apiData);
  },
};

// ============================================================================
// APPOINTMENT API
// ============================================================================

const appointmentAPI = {
  /**
   * Get all appointments for current user
   */
  async getAll(): Promise<Appointment[]> {
    const apiData = await fetchAPI<any[]>("/appointments/");
    return apiData.map(adaptAppointmentResponse);
  },

  /**
   * Create new appointment
   */
  async create(appointmentData: Partial<Appointment>): Promise<Appointment> {
    const requestData = adaptAppointmentRequest(appointmentData);
    const apiData = await fetchAPI<any>("/appointments/", {
      method: "POST",
      body: JSON.stringify(requestData),
    });
    return adaptAppointmentResponse(apiData);
  },

  /**
   * Mark appointment as complete with photo proof and geolocation
   * @param appointmentId - The appointment/work ID
   * @param photo - The completion photo file
   * @param latitude - GPS latitude
   * @param longitude - GPS longitude
   */
  async markComplete(
    appointmentId: string,
    photo: File,
    latitude: number,
    longitude: number
  ): Promise<any> {
    const formData = new FormData();
    formData.append("completion_photo", photo);
    formData.append("latitude", latitude.toString());
    formData.append("longitude", longitude.toString());

    // ✅ CRITICAL: Do NOT manually set Content-Type header!
    // fetchAPI detects FormData and lets browser auto-generate boundary
    const apiData = await fetchAPI<any>(`/appointments/${appointmentId}/verify-completion/`, {
      method: "POST",
      body: formData,
      // ❌ DO NOT ADD: headers: { 'Content-Type': 'multipart/form-data' }
    });

    return apiData;
  },

  /**
   * Upload health report/document for appointment (NutriScan, etc.)
   * @param appointmentId - The appointment/work ID
   * @param document - The document file (PDF or image)
   * @param notes - Optional notes about the document
   */
  async uploadDocument(
    appointmentId: string,
    document: File,
    notes?: string
  ): Promise<any> {
    const formData = new FormData();
    formData.append("health_report", document);
    if (notes) {
      formData.append("notes", notes);
    }

    // ✅ CRITICAL: Do NOT manually set Content-Type header!
    // fetchAPI detects FormData and lets browser auto-generate boundary
    const apiData = await fetchAPI<any>(`/appointments/${appointmentId}/upload-report/`, {
      method: "POST",
      body: formData,
      // ❌ DO NOT ADD: headers: { 'Content-Type': 'multipart/form-data' }
    });

    return apiData;
  },
};

// ============================================================================
// PARTNER ORGANIZATION API
// ============================================================================

const partnerAPI = {
  /**
   * Get all partner organizations
   */
  async getAll(): Promise<PartnerOrganization[]> {
    const apiData = await fetchAPI<any[]>("/partners/");
    return apiData.map(adaptPartnerOrganizationResponse);
  },

  /**
   * Get single partner organization
   */
  async getById(id: number): Promise<PartnerOrganization> {
    const apiData = await fetchAPI<any>(`/partners/${id}/`);
    return adaptPartnerOrganizationResponse(apiData);
  },

  /**
   * Create partner organization
   */
  async create(
    orgData: Partial<PartnerOrganization>
  ): Promise<PartnerOrganization> {
    const requestData = adaptPartnerOrganizationRequest(orgData);
    const apiData = await fetchAPI<any>("/partners/", {
      method: "POST",
      body: JSON.stringify(requestData),
    });
    return adaptPartnerOrganizationResponse(apiData);
  },

  /**
   * Update partner organization
   */
  async update(
    id: number,
    orgData: Partial<PartnerOrganization>
  ): Promise<PartnerOrganization> {
    const requestData = adaptPartnerOrganizationRequest(orgData);
    const apiData = await fetchAPI<any>(`/partners/${id}/`, {
      method: "PATCH",
      body: JSON.stringify(requestData),
    });
    return adaptPartnerOrganizationResponse(apiData);
  },
};

// ============================================================================
// EMPLOYEE API
// ============================================================================

const employeeAPI = {
  /**
   * Get all employees
   */
  async getAll(): Promise<Employee[]> {
    const apiData = await fetchAPI<any[]>("/employees/");
    return apiData.map(adaptEmployeeResponse);
  },

  /**
   * Get employee by ID
   */
  async getById(id: number): Promise<Employee> {
    const apiData = await fetchAPI<any>(`/employees/${id}/`);
    return adaptEmployeeResponse(apiData);
  },

  /**
   * Create employee
   */
  async create(employeeData: Partial<Employee>): Promise<Employee> {
    const requestData = adaptEmployeeRequest(employeeData);
    const apiData = await fetchAPI<any>("/employees/", {
      method: "POST",
      body: JSON.stringify(requestData),
    });
    return adaptEmployeeResponse(apiData);
  },

  /**
   * Update employee
   */
  async update(id: number, employeeData: Partial<Employee>): Promise<Employee> {
    const requestData = adaptEmployeeRequest(employeeData);
    const apiData = await fetchAPI<any>(`/employees/${id}/`, {
      method: "PATCH",
      body: JSON.stringify(requestData),
    });
    return adaptEmployeeResponse(apiData);
  },

  /**
   * Delete employee
   */
  async delete(id: number): Promise<void> {
    await fetchAPI(`/employees/${id}/`, {
      method: "DELETE",
    });
  },
};

// ============================================================================
// CLIENT API
// ============================================================================

const clientAPI = {
  /**
   * Get all clients
   */
  async getAll(): Promise<Client[]> {
    const apiData = await fetchAPI<any[]>("/clients/");
    return apiData.map(adaptClientResponse);
  },

  /**
   * Get paginated clients
   */
  async getPaginated(
    page: number = 1,
    pageSize: number = 10
  ): Promise<PaginatedResponse<Client>> {
    const apiData = await fetchAPI<any>(
      `/clients/?page=${page}&page_size=${pageSize}`
    );
    return adaptPaginatedResponse(apiData, adaptClientResponse);
  },

  /**
   * Get client by ID
   */
  async getById(id: number): Promise<Client> {
    const apiData = await fetchAPI<any>(`/clients/${id}/`);
    return adaptClientResponse(apiData);
  },

  /**
   * Create client
   */
  async create(clientData: Partial<Client>): Promise<Client> {
    const requestData = adaptClientRequest(clientData);
    const apiData = await fetchAPI<any>("/clients/", {
      method: "POST",
      body: JSON.stringify(requestData),
    });
    return adaptClientResponse(apiData);
  },

  /**
   * Update client
   */
  async update(id: number, clientData: Partial<Client>): Promise<Client> {
    const requestData = adaptClientRequest(clientData);
    const apiData = await fetchAPI<any>(`/clients/${id}/`, {
      method: "PATCH",
      body: JSON.stringify(requestData),
    });
    return adaptClientResponse(apiData);
  },

  /**
   * Delete client
   */
  async delete(id: number): Promise<void> {
    await fetchAPI(`/clients/${id}/`, {
      method: "DELETE",
    });
  },
};

// ============================================================================
// EVENT API
// ============================================================================

const eventAPI = {
  /**
   * Get all events
   */
  async getAll(): Promise<Event[]> {
    const apiData = await fetchAPI<any[]>("/events/");
    return apiData.map(adaptEventResponse);
  },

  /**
   * Get event by ID
   */
  async getById(id: number): Promise<Event> {
    const apiData = await fetchAPI<any>(`/events/${id}/`);
    return adaptEventResponse(apiData);
  },

  /**
   * Create event
   */
  async create(eventData: Partial<Event>): Promise<Event> {
    const requestData = adaptEventRequest(eventData);
    const apiData = await fetchAPI<any>("/events/", {
      method: "POST",
      body: JSON.stringify(requestData),
    });
    return adaptEventResponse(apiData);
  },

  /**
   * Update event
   */
  async update(id: number, eventData: Partial<Event>): Promise<Event> {
    const requestData = adaptEventRequest(eventData);
    const apiData = await fetchAPI<any>(`/events/${id}/`, {
      method: "PATCH",
      body: JSON.stringify(requestData),
    });
    return adaptEventResponse(apiData);
  },

  /**
   * Delete event
   */
  async delete(id: number): Promise<void> {
    await fetchAPI(`/events/${id}/`, {
      method: "DELETE",
    });
  },

  /**
   * Register for event
   */
  async register(eventId: number): Promise<void> {
    await fetchAPI(`/events/${eventId}/register/`, {
      method: "POST",
    });
  },
};

// ============================================================================
// SERVICE API
// ============================================================================

const serviceAPI = {
  /**
   * Get all services
   */
  async getAll(): Promise<Service[]> {
    const apiData = await fetchAPI<any[]>("/services/");
    return apiData.map(adaptServiceResponse);
  },

  /**
   * Get service by ID
   */
  async getById(id: number): Promise<Service> {
    const apiData = await fetchAPI<any>(`/services/${id}/`);
    return adaptServiceResponse(apiData);
  },

  /**
   * Create service
   */
  async create(serviceData: Partial<Service>): Promise<Service> {
    const requestData = adaptServiceRequest(serviceData);
    const apiData = await fetchAPI<any>("/services/", {
      method: "POST",
      body: JSON.stringify(requestData),
    });
    return adaptServiceResponse(apiData);
  },

  /**
   * Update service
   */
  async update(id: number, serviceData: Partial<Service>): Promise<Service> {
    const requestData = adaptServiceRequest(serviceData);
    const apiData = await fetchAPI<any>(`/services/${id}/`, {
      method: "PATCH",
      body: JSON.stringify(requestData),
    });
    return adaptServiceResponse(apiData);
  },

  /**
   * Toggle service active status
   */
  async toggleActive(id: number, active: boolean): Promise<Service> {
    const apiData = await fetchAPI<any>(`/services/${id}/`, {
      method: "PATCH",
      body: JSON.stringify({ active }),
    });
    return adaptServiceResponse(apiData);
  },
};

// ============================================================================
// EXPORTS
// ============================================================================

export const apiService = {
  auth: authAPI,
  bookings: bookingAPI,
  appointments: appointmentAPI,
  partners: partnerAPI,
  employees: employeeAPI,
  clients: clientAPI,
  events: eventAPI,
  services: serviceAPI,
};

// Export individual APIs for direct import
export { authAPI, bookingAPI, appointmentAPI, partnerAPI, employeeAPI, clientAPI, eventAPI, serviceAPI };

// Export utility functions
export { getAuthToken, setAuthToken, clearAuthToken };