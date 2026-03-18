/**
 * API Adapter Layer
 * 
 * This file transforms Django REST API responses (snake_case) into 
 * frontend TypeScript interfaces (camelCase), ensuring data integrity
 * and type safety across the application.
 * 
 * Usage:
 * - Import adapters before setting state: `const user = adaptUserResponse(apiData)`
 * - Use reverse adapters when sending data to API: `const payload = adaptUserRequest(userData)`
 */

import type {
  User,
  UserRole,
  ServiceType,
  Appointment,
  Booking,
  Event,
  Service,
  PartnerOrganization,
  Employee,
  Client,
  EmergencyContact,
  ServiceCategory,
} from "../types";

// ============================================================================
// USER ADAPTERS
// ============================================================================

/**
 * Transforms Django User API response to frontend User interface
 * Maps snake_case backend fields to camelCase frontend fields
 */
export const adaptUserResponse = (apiData: any): User => {
  return {
    name: apiData.first_name && apiData.last_name 
      ? `${apiData.first_name} ${apiData.last_name}`
      : apiData.name || apiData.email?.split("@")[0] || "User",
    email: apiData.email,
    role: apiData.role || apiData.profile?.role || "parent",
    phone: apiData.phone || apiData.profile?.phone,
    address: apiData.address || apiData.profile?.address,
    serviceType: apiData.service_type || apiData.profile?.service_type,
    dateOfBirth: apiData.date_of_birth || apiData.profile?.date_of_birth,
    bloodGroup: apiData.blood_group || apiData.profile?.blood_group,
    governmentId: apiData.government_id || apiData.profile?.government_id,
    landmark: apiData.landmark || apiData.profile?.landmark,
    employeeID: apiData.employee_id || apiData.profile?.employee_id,
    age: apiData.age || apiData.profile?.age,
    gender: apiData.gender || apiData.profile?.gender,
    primaryContactName: apiData.primary_contact_name || apiData.profile?.primary_emergency_name,
    primaryContactRelationship: apiData.primary_contact_relationship || apiData.profile?.primary_emergency_relationship,
    primaryContactPhone: apiData.primary_contact_phone || apiData.profile?.primary_emergency_phone,
    secondaryContactName: apiData.secondary_contact_name || apiData.profile?.secondary_emergency_name,
    secondaryContactRelationship: apiData.secondary_contact_relationship || apiData.profile?.secondary_emergency_relationship,
    secondaryContactPhone: apiData.secondary_contact_phone || apiData.profile?.secondary_emergency_phone,
    organizationData: apiData.organization_data ? adaptOrganizationData(apiData.organization_data) : undefined,
  };
};

/**
 * Transforms frontend User data to Django API request format
 * Maps camelCase frontend fields to snake_case backend fields
 */
export const adaptUserRequest = (userData: Partial<User>): any => {
  const [firstName, ...lastNameParts] = (userData.name || "").split(" ");
  const lastName = lastNameParts.join(" ");

  return {
    first_name: firstName,
    last_name: lastName || "",
    email: userData.email,
    role: userData.role,
    phone: userData.phone,
    address: userData.address,
    service_type: userData.serviceType,
    date_of_birth: userData.dateOfBirth,
    blood_group: userData.bloodGroup,
    government_id: userData.governmentId,
    landmark: userData.landmark,
    employee_id: userData.employeeID,
    age: userData.age,
    gender: userData.gender,
    primary_contact_name: userData.primaryContactName,
    primary_contact_relationship: userData.primaryContactRelationship,
    primary_contact_phone: userData.primaryContactPhone,
    secondary_contact_name: userData.secondaryContactName,
    secondary_contact_relationship: userData.secondaryContactRelationship,
    secondary_contact_phone: userData.secondaryContactPhone,
    organization_data: userData.organizationData ? adaptOrganizationDataRequest(userData.organizationData) : undefined,
  };
};

// ============================================================================
// PARTNER ORGANIZATION ADAPTERS
// ============================================================================

/**
 * Helper function to adapt organization data from API response
 */
const adaptOrganizationData = (apiData: any) => {
  return {
    legalName: apiData.legal_name || apiData.legal_registered_name,
    brandName: apiData.brand_name,
    organizationType: apiData.organization_type,
    yearEstablished: apiData.year_established || apiData.year_of_establishment,
    numberOfEmployees: apiData.number_of_employees || apiData.employee_count,
    website: apiData.website,
    serviceCategories: apiData.service_categories || apiData.categories_offered || [],
    serviceType: apiData.service_type || apiData.service_delivery_type,
    coverageArea: apiData.coverage_area || apiData.areas_served || [],
    languagesSupported: apiData.languages_supported || [],
    emergencySupport: apiData.emergency_support || false,
  };
};

/**
 * Helper function to adapt organization data for API request
 */
const adaptOrganizationDataRequest = (orgData: any) => {
  return {
    legal_name: orgData.legalName,
    brand_name: orgData.brandName,
    organization_type: orgData.organizationType,
    year_established: orgData.yearEstablished,
    number_of_employees: orgData.numberOfEmployees,
    website: orgData.website,
    service_categories: orgData.serviceCategories,
    service_type: orgData.serviceType,
    coverage_area: orgData.coverageArea,
    languages_supported: orgData.languagesSupported,
    emergency_support: orgData.emergencySupport,
  };
};

/**
 * Transforms Django PartnerOrganization API response
 */
export const adaptPartnerOrganizationResponse = (apiData: any): PartnerOrganization => {
  return {
    id: apiData.id,
    legalName: apiData.legal_name || apiData.legal_registered_name,
    brandName: apiData.brand_name,
    organizationType: apiData.organization_type,
    yearEstablished: apiData.year_established || apiData.year_of_establishment,
    numberOfEmployees: apiData.number_of_employees || apiData.employee_count,
    website: apiData.website,
    serviceCategories: apiData.service_categories || apiData.categories_offered || [],
    serviceType: apiData.service_type || apiData.service_delivery_type,
    coverageArea: apiData.coverage_area || apiData.areas_served || [],
    languagesSupported: apiData.languages_supported || [],
    emergencySupport: apiData.emergency_support || false,
  };
};

/**
 * Transforms frontend PartnerOrganization to API request format
 */
export const adaptPartnerOrganizationRequest = (orgData: Partial<PartnerOrganization>): any => {
  return {
    legal_name: orgData.legalName,
    brand_name: orgData.brandName,
    organization_type: orgData.organizationType,
    year_established: orgData.yearEstablished,
    number_of_employees: orgData.numberOfEmployees,
    website: orgData.website,
    service_categories: orgData.serviceCategories,
    service_type: orgData.serviceType,
    coverage_area: orgData.coverageArea,
    languages_supported: orgData.languagesSupported,
    emergency_support: orgData.emergencySupport,
  };
};

// ============================================================================
// EMPLOYEE ADAPTERS
// ============================================================================

/**
 * Transforms Django Employee API response
 */
export const adaptEmployeeResponse = (apiData: any): Employee => {
  return {
    id: apiData.id,
    fullName: apiData.full_name || `${apiData.first_name} ${apiData.last_name}`,
    role: apiData.role || apiData.position,
    age: apiData.age,
    gender: apiData.gender,
    contactNumber: apiData.contact_number || apiData.phone,
    email: apiData.email,
    assignedPartner: apiData.assigned_partner || apiData.partner_organization,
    languagesSupported: apiData.languages_supported || apiData.languages || [],
    experience: apiData.experience || apiData.years_of_experience || 0,
  };
};

/**
 * Transforms frontend Employee to API request format
 */
export const adaptEmployeeRequest = (empData: Partial<Employee>): any => {
  return {
    full_name: empData.fullName,
    role: empData.role,
    age: empData.age,
    gender: empData.gender,
    contact_number: empData.contactNumber,
    email: empData.email,
    assigned_partner: empData.assignedPartner,
    languages_supported: empData.languagesSupported,
    experience: empData.experience,
  };
};

// ============================================================================
// CLIENT ADAPTERS
// ============================================================================

/**
 * Transforms Django Client API response
 */
export const adaptClientResponse = (apiData: any): Client => {
  return {
    id: apiData.id,
    fullName: apiData.full_name || `${apiData.first_name} ${apiData.last_name}`,
    age: apiData.age,
    gender: apiData.gender,
    dateOfBirth: apiData.date_of_birth,
    bloodGroup: apiData.blood_group,
    governmentId: apiData.government_id || apiData.aadhaar_number,
    address: apiData.address,
    landmark: apiData.landmark,
    primaryEmergencyContact: {
      contactName: apiData.primary_emergency_name || apiData.primary_contact_name,
      relationship: apiData.primary_emergency_relationship || apiData.primary_contact_relationship,
      phone: apiData.primary_emergency_phone || apiData.primary_contact_phone,
    },
    secondaryEmergencyContact: apiData.secondary_emergency_name ? {
      contactName: apiData.secondary_emergency_name || apiData.secondary_contact_name,
      relationship: apiData.secondary_emergency_relationship || apiData.secondary_contact_relationship,
      phone: apiData.secondary_emergency_phone || apiData.secondary_contact_phone,
    } : undefined,
    assignedPartner: apiData.assigned_partner,
  };
};

/**
 * Transforms frontend Client to API request format
 */
export const adaptClientRequest = (clientData: Partial<Client>): any => {
  return {
    full_name: clientData.fullName,
    age: clientData.age,
    gender: clientData.gender,
    date_of_birth: clientData.dateOfBirth,
    blood_group: clientData.bloodGroup,
    government_id: clientData.governmentId,
    address: clientData.address,
    landmark: clientData.landmark,
    primary_emergency_name: clientData.primaryEmergencyContact?.contactName,
    primary_emergency_relationship: clientData.primaryEmergencyContact?.relationship,
    primary_emergency_phone: clientData.primaryEmergencyContact?.phone,
    secondary_emergency_name: clientData.secondaryEmergencyContact?.contactName,
    secondary_emergency_relationship: clientData.secondaryEmergencyContact?.relationship,
    secondary_emergency_phone: clientData.secondaryEmergencyContact?.phone,
    assigned_partner: clientData.assignedPartner,
  };
};

// ============================================================================
// BOOKING ADAPTERS
// ============================================================================

/**
 * Transforms Django Booking API response
 */
export const adaptBookingResponse = (apiData: any): Booking => {
  return {
    id: apiData.id,
    service: apiData.service || apiData.service_name,
    clientName: apiData.client_name || apiData.client?.full_name,
    date: apiData.date || apiData.booking_date,
    time: apiData.time || apiData.booking_time,
    address: apiData.address || apiData.service_address,
    phone: apiData.phone || apiData.contact_number,
    price: apiData.price || apiData.service_price,
    status: apiData.status,
  };
};

/**
 * Transforms frontend Booking to API request format
 */
export const adaptBookingRequest = (bookingData: Partial<Booking>): any => {
  return {
    service: bookingData.service,
    client_name: bookingData.clientName,
    date: bookingData.date,
    time: bookingData.time,
    address: bookingData.address,
    phone: bookingData.phone,
    price: bookingData.price,
    status: bookingData.status,
  };
};

// ============================================================================
// APPOINTMENT ADAPTERS
// ============================================================================

/**
 * Transforms Django Appointment API response
 */
export const adaptAppointmentResponse = (apiData: any): Appointment => {
  return {
    service: apiData.service || apiData.service_name,
    date: apiData.date || apiData.appointment_date,
    time: apiData.time || apiData.appointment_time,
    price: apiData.price || apiData.service_price,
    status: apiData.status,
    module: apiData.module || apiData.service_module,
    partner: apiData.partner || apiData.service_provider,
  };
};

/**
 * Transforms frontend Appointment to API request format
 */
export const adaptAppointmentRequest = (apptData: Partial<Appointment>): any => {
  return {
    service: apptData.service,
    date: apptData.date,
    time: apptData.time,
    price: apptData.price,
    status: apptData.status,
    module: apptData.module,
    partner: apptData.partner,
  };
};

// ============================================================================
// EVENT ADAPTERS
// ============================================================================

/**
 * Transforms Django Event API response
 */
export const adaptEventResponse = (apiData: any): Event => {
  return {
    id: apiData.id,
    name: apiData.name || apiData.event_name,
    date: apiData.date || apiData.event_date,
    time: apiData.time || apiData.event_time,
    location: apiData.location || apiData.venue,
    attendees: apiData.attendees || apiData.current_attendees || 0,
    maxAttendees: apiData.max_attendees || apiData.capacity,
    category: apiData.category || apiData.event_category,
    description: apiData.description,
    status: apiData.status,
    imageUrl: apiData.image_url || apiData.image,
  };
};

/**
 * Transforms frontend Event to API request format
 */
export const adaptEventRequest = (eventData: Partial<Event>): any => {
  return {
    name: eventData.name,
    date: eventData.date,
    time: eventData.time,
    location: eventData.location,
    attendees: eventData.attendees,
    max_attendees: eventData.maxAttendees,
    category: eventData.category,
    description: eventData.description,
    status: eventData.status,
    image_url: eventData.imageUrl,
  };
};

// ============================================================================
// SERVICE ADAPTERS
// ============================================================================

/**
 * Transforms Django Service API response
 */
export const adaptServiceResponse = (apiData: any): Service => {
  return {
    id: apiData.id,
    name: apiData.name || apiData.service_name,
    module: apiData.module || apiData.service_module,
    price: apiData.price || apiData.service_price,
    active: apiData.active !== undefined ? apiData.active : apiData.is_active,
    description: apiData.description,
    duration: apiData.duration || apiData.service_duration,
  };
};

/**
 * Transforms frontend Service to API request format
 */
export const adaptServiceRequest = (serviceData: Partial<Service>): any => {
  return {
    name: serviceData.name,
    module: serviceData.module,
    price: serviceData.price,
    active: serviceData.active,
    description: serviceData.description,
    duration: serviceData.duration,
  };
};

// ============================================================================
// AUTH RESPONSE ADAPTERS
// ============================================================================

/**
 * Transforms Django Auth Login/Register API response
 * Typically includes user, token, and other metadata
 */
export interface AuthResponse {
  user: User;
  token?: string;
  refreshToken?: string;
  expiresIn?: number;
}

export const adaptAuthResponse = (apiData: any): AuthResponse => {
  return {
    user: adaptUserResponse(apiData.user || apiData),
    token: apiData.token || apiData.access_token || apiData.access,
    refreshToken: apiData.refresh_token || apiData.refresh,
    expiresIn: apiData.expires_in || apiData.exp,
  };
};

// ============================================================================
// PAGINATION ADAPTERS
// ============================================================================

/**
 * Django REST Framework pagination response
 */
export interface PaginatedResponse<T> {
  count: number;
  next: string | null;
  previous: string | null;
  results: T[];
}

export function adaptPaginatedResponse<T>(
  apiData: any,
  itemAdapter: (item: any) => T
): PaginatedResponse<T> {
  return {
    count: apiData.count,
    next: apiData.next,
    previous: apiData.previous,
    results: apiData.results.map(itemAdapter),
  };
}

// ============================================================================
// ERROR ADAPTERS
// ============================================================================

/**
 * Transforms Django error responses to user-friendly messages
 */
export interface ApiError {
  message: string;
  code?: string;
  field?: string;
  details?: any;
}

export const adaptErrorResponse = (error: any): ApiError => {
  // Handle Django REST Framework validation errors
  if (error.response?.data) {
    const data = error.response.data;
    
    // Field-specific errors
    if (typeof data === "object" && !data.detail) {
      const firstField = Object.keys(data)[0];
      const firstError = Array.isArray(data[firstField]) 
        ? data[firstField][0] 
        : data[firstField];
      
      return {
        message: firstError,
        field: firstField,
        details: data,
      };
    }
    
    // General error with detail
    if (data.detail) {
      return {
        message: data.detail,
        code: data.code,
        details: data,
      };
    }
  }
  
  // Network or other errors
  return {
    message: error.message || "An unexpected error occurred",
    details: error,
  };
};