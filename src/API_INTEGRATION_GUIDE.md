# API Integration Guide - Parents Luxuria

**Complete guide for Django backend integration and production deployment**

---

## Table of Contents

1. [Overview](#overview)
2. [Architecture](#architecture)
3. [API Service Layer](#api-service-layer)
4. [Data Adapters](#data-adapters)
5. [Authentication & Authorization](#authentication--authorization)
6. [Core API Endpoints](#core-api-endpoints)
7. [File Upload Implementation](#file-upload-implementation)
8. [Booking Management Integration](#booking-management-integration)
9. [Admin Panel Integration](#admin-panel-integration)
10. [Environment Configuration](#environment-configuration)
11. [Implementation Checklist](#implementation-checklist)
12. [Common Issues & Solutions](#common-issues--solutions)

---

## Overview

This guide explains how to integrate the Parents Luxuria React frontend with a Django REST Framework backend. The system includes a complete API adapter layer for automatic data transformation between Django's `snake_case` and React's `camelCase` conventions.

### Tech Stack

**Frontend:**
- React 18.3+ with TypeScript
- React Router v6 (Data Mode)
- Context API (AuthContext, BookingContext)
- Tailwind CSS v4
- Custom API Service Layer (`/utils/apiService.ts`)

**Backend (Expected):**
- Django REST Framework
- JWT Authentication
- PostgreSQL Database
- Django Storage for file uploads

---

## Architecture

### Current Frontend Structure

```
/Parents-Luxuria
├── /components/              # UI Components
│   ├── /ui/                 # shadcn/ui components
│   ├── /common/             # Reusable components
│   ├── /layouts/            # Layout components
│   ├── AdminDashboard.tsx   # Admin panel (API ready)
│   ├── BookingManagement.tsx # Booking CRUD (API ready)
│   ├── ClientManagement.tsx  # Client CRUD (API ready)
│   ├── EmployeeDashboard.tsx # File uploads (API ready)
│   └── [50+ other components]
├── /contexts/               # State Management
│   ├── AuthContext.tsx      # Authentication state
│   └── BookingContext.tsx   # Booking state
├── /hooks/                  # Custom React hooks
├── /constants/              # App constants & config
├── /types/                  # TypeScript type definitions
│   └── index.ts             # All interface definitions
├── /utils/                  # Utility functions & API layer
│   ├── apiService.ts        # ✅ Centralized API service
│   └── apiAdapters.ts       # ✅ snake_case ↔ camelCase converters
├── /config/
│   └── serviceConfig.ts     # Service module configuration
├── routes.tsx               # React Router configuration
└── App.tsx                  # Application entry point
```

### Backend Integration Points

```
React Frontend ──────► API Service Layer ──────► Django REST API
                       (/utils/apiService.ts)
                              │
                              ├─► Request: camelCase → snake_case (apiAdapters)
                              │
                              └─► Response: snake_case → camelCase (apiAdapters)
```

---

## API Service Layer

### Location: `/utils/apiService.ts`

The API service provides a unified interface for all backend communication with automatic data transformation.

### Key Features

✅ **Automatic snake_case ↔ camelCase conversion**  
✅ **JWT token management** (localStorage)  
✅ **FormData detection** (no manual Content-Type for file uploads)  
✅ **Error handling** with user-friendly messages  
✅ **401 Auto-redirect** to login on unauthorized access  

### Usage Example

```typescript
import { apiService } from '../utils/apiService';

// Login
const { user, token } = await apiService.auth.login(email, password);

// Get bookings
const bookings = await apiService.bookings.getAll();

// Create client
const newClient = await apiService.clients.create({
  name: "John Doe",
  email: "john@example.com",
  phone: "+91-9876543210"
});

// Upload completion photo (auto-detects FormData)
await apiService.appointments.markComplete(
  appointmentId,
  photoFile,
  latitude,
  longitude
);
```

### API Toggle Flags

Each component with backend integration has a `USE_REAL_API` flag:

```typescript
// Set to false for mock data (default)
// Set to true when Django backend is ready
const USE_REAL_API = false;
```

**Components with API integration:**
- `/components/BookingManagement.tsx`
- `/components/ClientManagement.tsx`
- `/components/EmployeeDashboard.tsx`
- `/components/EmployeeManagement.tsx`
- `/components/PartnerManagement.tsx`

---

## Data Adapters

### Location: `/utils/apiAdapters.ts`

Handles automatic conversion between Django backend (snake_case) and React frontend (camelCase).

### Example Transformation

**Django Response:**
```json
{
  "parent_id": 123,
  "service_name": "Home Nursing",
  "created_at": "2026-03-18T10:00:00Z",
  "total_price": 2500
}
```

**React Receives:**
```typescript
{
  parentId: 123,
  serviceName: "Home Nursing",
  createdAt: "2026-03-18T10:00:00Z",
  totalPrice: 2500
}
```

### Available Adapters

- `adaptUserResponse()` / `adaptUserRequest()`
- `adaptBookingResponse()` / `adaptBookingRequest()`
- `adaptClientResponse()` / `adaptClientRequest()`
- `adaptEmployeeResponse()` / `adaptEmployeeRequest()`
- `adaptAppointmentResponse()` / `adaptAppointmentRequest()`
- `adaptPartnerOrganizationResponse()` / `adaptPartnerOrganizationRequest()`
- `adaptEventResponse()` / `adaptEventRequest()`
- `adaptServiceResponse()` / `adaptServiceRequest()`
- `adaptPaginatedResponse()` - For paginated lists
- `adaptErrorResponse()` - For error messages

---

## Authentication & Authorization

### JWT Token Flow

```
1. User submits login credentials
   └─► POST /api/auth/login/ { email, password }

2. Django responds with user data + JWT token
   └─► { user: {...}, token: "eyJhbGc..." }

3. Frontend stores token in localStorage
   └─► apiService.auth.login() calls setAuthToken()

4. All subsequent requests include token
   └─► Authorization: Bearer eyJhbGc...

5. On 401 response, auto-logout and redirect to /
   └─► clearAuthToken() + window.location.href = "/"
```

### Authentication Endpoints

```typescript
// POST /api/auth/login/
apiService.auth.login(email: string, password: string): Promise<AuthResponse>

// POST /api/auth/register/
apiService.auth.register(userData: Partial<User>): Promise<AuthResponse>

// POST /api/auth/logout/
apiService.auth.logout(): Promise<void>

// GET /api/auth/me/
apiService.auth.getCurrentUser(): Promise<User>

// PATCH /api/auth/profile/
apiService.auth.updateProfile(userData: Partial<User>): Promise<User>
```

---

## Core API Endpoints

### 1. Booking APIs

```typescript
// GET /api/bookings/
apiService.bookings.getAll(filters?: { status?, service?, date? }): Promise<Booking[]>

// GET /api/bookings/{id}/
apiService.bookings.getById(id: number): Promise<Booking>

// POST /api/bookings/
apiService.bookings.create(bookingData: Partial<Booking>): Promise<Booking>

// PATCH /api/bookings/{id}/
apiService.bookings.update(id: number, bookingData: Partial<Booking>): Promise<Booking>

// DELETE /api/bookings/{id}/
apiService.bookings.delete(id: number): Promise<void>

// PATCH /api/bookings/{id}/status/
apiService.bookings.updateStatus(id: number, status: "Pending" | "Confirmed" | "Cancelled"): Promise<Booking>
```

### 2. Client APIs

```typescript
// GET /api/clients/
apiService.clients.getAll(): Promise<Client[]>

// GET /api/clients/?page=1&page_size=10
apiService.clients.getPaginated(page: number, pageSize: number): Promise<PaginatedResponse<Client>>

// GET /api/clients/{id}/
apiService.clients.getById(id: number): Promise<Client>

// POST /api/clients/
apiService.clients.create(clientData: Partial<Client>): Promise<Client>

// PATCH /api/clients/{id}/
apiService.clients.update(id: number, clientData: Partial<Client>): Promise<Client>

// DELETE /api/clients/{id}/
apiService.clients.delete(id: number): Promise<void>
```

### 3. Employee APIs

```typescript
// GET /api/employees/
apiService.employees.getAll(): Promise<Employee[]>

// GET /api/employees/{id}/
apiService.employees.getById(id: number): Promise<Employee>

// POST /api/employees/
apiService.employees.create(employeeData: Partial<Employee>): Promise<Employee>

// PATCH /api/employees/{id}/
apiService.employees.update(id: number, employeeData: Partial<Employee>): Promise<Employee>

// DELETE /api/employees/{id}/
apiService.employees.delete(id: number): Promise<void>
```

### 4. Partner APIs

```typescript
// GET /api/partners/
apiService.partners.getAll(): Promise<PartnerOrganization[]>

// GET /api/partners/{id}/
apiService.partners.getById(id: number): Promise<PartnerOrganization>

// POST /api/partners/
apiService.partners.create(orgData: Partial<PartnerOrganization>): Promise<PartnerOrganization>

// PATCH /api/partners/{id}/
apiService.partners.update(id: number, orgData: Partial<PartnerOrganization>): Promise<PartnerOrganization>
```

### 5. Event APIs (SilverCircle)

```typescript
// GET /api/events/
apiService.events.getAll(): Promise<Event[]>

// GET /api/events/{id}/
apiService.events.getById(id: number): Promise<Event>

// POST /api/events/
apiService.events.create(eventData: Partial<Event>): Promise<Event>

// PATCH /api/events/{id}/
apiService.events.update(id: number, eventData: Partial<Event>): Promise<Event>

// DELETE /api/events/{id}/
apiService.events.delete(id: number): Promise<void>

// POST /api/events/{id}/register/
apiService.events.register(eventId: number): Promise<void>
```

### 6. Service APIs

```typescript
// GET /api/services/
apiService.services.getAll(): Promise<Service[]>

// GET /api/services/{id}/
apiService.services.getById(id: number): Promise<Service>

// POST /api/services/
apiService.services.create(serviceData: Partial<Service>): Promise<Service>

// PATCH /api/services/{id}/
apiService.services.update(id: number, serviceData: Partial<Service>): Promise<Service>

// PATCH /api/services/{id}/ (toggle active)
apiService.services.toggleActive(id: number, active: boolean): Promise<Service>
```

---

## File Upload Implementation

### ⚠️ CRITICAL: FormData Content-Type Issue

**DO NOT manually set `Content-Type: multipart/form-data`** when uploading files!

### ❌ WRONG (Will FAIL):

```typescript
const formData = new FormData();
formData.append('completion_photo', file);

await fetch('/api/appointments/123/verify-completion/', {
  method: 'POST',
  headers: {
    'Content-Type': 'multipart/form-data' // ❌ MISSING BOUNDARY!
  },
  body: formData
});
```

### ✅ CORRECT (Will SUCCEED):

```typescript
const formData = new FormData();
formData.append('completion_photo', file);

// Let browser auto-generate Content-Type with boundary
await fetch('/api/appointments/123/verify-completion/', {
  method: 'POST',
  // NO Content-Type header!
  body: formData
});

// Browser sends: Content-Type: multipart/form-data; boundary=----WebKitFormBoundary...
```

### File Upload Endpoints

```typescript
// POST /api/appointments/{id}/verify-completion/
// Multipart: completion_photo (File), latitude (string), longitude (string)
apiService.appointments.markComplete(
  appointmentId: string,
  photo: File,
  latitude: number,
  longitude: number
): Promise<any>

// POST /api/appointments/{id}/upload-report/
// Multipart: health_report (File), notes? (string)
apiService.appointments.uploadDocument(
  appointmentId: string,
  document: File,
  notes?: string
): Promise<any>
```

### Implementation in `/utils/apiService.ts`

```typescript
// Lines 102-108: FormData Detection
const isFormData = options.body instanceof FormData;

if (!isFormData) {
  headers["Content-Type"] = "application/json";
}
// For FormData, Content-Type is NOT set - browser auto-generates boundary
```

---

## Booking Management Integration

### File: `/components/BookingManagement.tsx`

**Status:** ✅ API Ready with Dropdown Integration

### Features

1. **Foreign Key Support**: Uses IDs instead of text strings
2. **Dropdown Population**: Fetches clients and services on mount
3. **Smart Service Selection**: Auto-populates partner when service is selected

### API Toggle

```typescript
const USE_REAL_API = false; // Set to true when backend is ready
```

### Dropdown Data Fetching

```typescript
useEffect(() => {
  const fetchDropdownData = async () => {
    if (USE_REAL_API) {
      const clientsRes = await apiService.clients.getAll();
      const servicesRes = await apiService.services.getAll();
      setAvailableClients(clientsRes);
      setAvailableServices(servicesRes);
    } else {
      // Mock data
      setAvailableClients([
        { id: 1, name: "Rajesh Kumar" },
        { id: 2, name: "Meera Sharma" },
        ...
      ]);
      setAvailableServices([
        { id: 1, name: "Yoga Session", module: "RejuvaFit", partnerId: 101, partnerName: "Yoga Studio Plus" },
        ...
      ]);
    }
  };

  fetchDropdownData();
}, []);
```

### Form Data Structure

```typescript
const [formData, setFormData] = useState({
  service: "",       // Service name (for display)
  serviceId: 0,      // Service ID (for API)
  client: "",        // Client name (for display)
  clientId: 0,       // Client ID (for API - Foreign Key)
  partner: "",       // Partner name (for display)
  partnerId: 0,      // Partner ID (for API - Foreign Key)
  date: "",
  time: "",
  module: "CareNest",
  amount: ""
});
```

### Create Booking Request

```typescript
// When USE_REAL_API = true
const newBooking = await apiService.bookings.create({
  parentId: formData.clientId,     // Foreign Key to Parent/Client
  serviceId: formData.serviceId,   // Foreign Key to Service
  date: formData.date,
  time: formData.time,
  amount: parseFloat(formData.amount)
});
```

### Expected Django Payload

```json
{
  "parent_id": 2,
  "service_id": 5,
  "date": "2025-11-14",
  "time": "11:00 AM",
  "amount": 1500
}
```

---

## Admin Panel Integration

### File: `/components/ClientManagement.tsx`

**Status:** ✅ Full CRUD API Integration

### Features

1. **Async CRUD Operations**: All operations use `apiService`
2. **Form Validation**: Comprehensive validation before API calls
3. **Error Handling**: User-friendly error messages via toast
4. **Loading States**: UI feedback during API calls

### Example: Create Client

```typescript
const handleAddClient = async () => {
  if (USE_REAL_API) {
    try {
      const newClient = await apiService.clients.create({
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        address: formData.address,
        age: parseInt(formData.age),
        healthConditions: formData.healthConditions,
      });

      setClients([...clients, newClient]);
      toast.success(`Client "${formData.name}" added successfully!`);
    } catch (error: any) {
      toast.error(error.message || "Failed to add client");
    }
  } else {
    // Mock implementation
    const newClient = { id: clients.length + 1, ...formData };
    setClients([...clients, newClient]);
    toast.success(`Client "${formData.name}" added successfully!`);
  }

  setShowAddDialog(false);
  resetForm();
};
```

### Example: Update Client

```typescript
const handleSaveEdit = async () => {
  if (!selectedClient) return;

  if (USE_REAL_API) {
    try {
      const updatedClient = await apiService.clients.update(selectedClient.id, {
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        address: formData.address,
        age: parseInt(formData.age),
        healthConditions: formData.healthConditions,
      });

      setClients(clients.map(c => c.id === selectedClient.id ? updatedClient : c));
      toast.success("Client updated successfully!");
    } catch (error: any) {
      toast.error(error.message || "Failed to update client");
    }
  } else {
    // Mock implementation
    setClients(clients.map(c => 
      c.id === selectedClient.id 
        ? { ...c, ...formData, age: parseInt(formData.age) }
        : c
    ));
    toast.success("Client updated successfully!");
  }

  setShowEditDialog(false);
  setSelectedClient(null);
  resetForm();
};
```

### Example: Delete Client

```typescript
const handleDeleteClient = async (client: Client) => {
  if (USE_REAL_API) {
    try {
      await apiService.clients.delete(client.id);
      setClients(clients.filter(c => c.id !== client.id));
      toast.success(`Client "${client.name}" deleted successfully!`);
    } catch (error: any) {
      toast.error(error.message || "Failed to delete client");
    }
  } else {
    // Mock implementation
    setClients(clients.filter(c => c.id !== client.id));
    toast.success(`Client "${client.name}" deleted successfully!`);
  }
};
```

---

## Environment Configuration

### Create `.env.local`

```env
# API Configuration
VITE_API_BASE_URL=http://localhost:8000/api

# Application
VITE_APP_NAME=Parents Luxuria
VITE_ENV=production

# Feature Flags (optional)
VITE_ENABLE_ANALYTICS=true
VITE_ENABLE_FILE_UPLOADS=true
```

### Update API Service (Optional)

```typescript
// /utils/apiService.ts
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "/api";
```

---

## Implementation Checklist

### Phase 1: Backend Setup

- [ ] Django REST Framework installed
- [ ] JWT authentication configured
- [ ] CORS configured for React frontend
- [ ] PostgreSQL database setup
- [ ] Django models created (User, Booking, Client, Employee, etc.)
- [ ] Media storage configured for file uploads

### Phase 2: API Endpoints

- [ ] Authentication endpoints (`/api/auth/*`)
- [ ] User management endpoints (`/api/users/*`)
- [ ] Booking endpoints (`/api/bookings/*`)
- [ ] Client endpoints (`/api/clients/*`)
- [ ] Employee endpoints (`/api/employees/*`)
- [ ] Partner endpoints (`/api/partners/*`)
- [ ] Event endpoints (`/api/events/*`)
- [ ] Service endpoints (`/api/services/*`)
- [ ] File upload endpoints (`/api/appointments/{id}/verify-completion/`, etc.)

### Phase 3: Frontend Integration

- [ ] Update `.env.local` with `VITE_API_BASE_URL`
- [ ] Set `USE_REAL_API = true` in:
  - [ ] `/components/BookingManagement.tsx`
  - [ ] `/components/ClientManagement.tsx`
  - [ ] `/components/EmployeeDashboard.tsx`
  - [ ] `/components/EmployeeManagement.tsx`
  - [ ] `/components/PartnerManagement.tsx`
- [ ] Test authentication flow (login/logout)
- [ ] Test CRUD operations for each entity
- [ ] Test file uploads (completion photos, health reports)
- [ ] Test error handling and 401 redirects

### Phase 4: Testing

- [ ] Test all API endpoints with Postman/Insomnia
- [ ] Verify snake_case ↔ camelCase conversion works
- [ ] Test FormData file uploads (verify boundary is auto-generated)
- [ ] Test JWT token expiration and refresh
- [ ] Test role-based access control
- [ ] Load testing for concurrent users
- [ ] Test pagination for large datasets

### Phase 5: Deployment

- [ ] Frontend: Deploy to Vercel/Netlify
- [ ] Backend: Deploy to AWS/Heroku/DigitalOcean
- [ ] Configure production environment variables
- [ ] Set up SSL certificates (HTTPS)
- [ ] Configure CDN for static assets
- [ ] Set up monitoring and logging

---

## Common Issues & Solutions

### Issue 1: FormData Upload Fails

**Problem:** Django returns 400 Bad Request when uploading files

**Solution:** Remove manual `Content-Type: multipart/form-data` header. Let browser auto-generate boundary.

```typescript
// ❌ WRONG
fetch('/api/upload/', {
  headers: { 'Content-Type': 'multipart/form-data' },
  body: formData
});

// ✅ CORRECT
fetch('/api/upload/', {
  body: formData // No Content-Type header!
});
```

### Issue 2: 401 Unauthorized on All Requests

**Problem:** Token not being sent with requests

**Solution:** Verify token is stored in localStorage and Authorization header is set

```typescript
// Check token
const token = localStorage.getItem("authToken");
console.log("Token:", token);

// Verify header in apiService.ts
if (token) {
  headers["Authorization"] = `Bearer ${token}`;
}
```

### Issue 3: CORS Errors

**Problem:** Browser blocks requests from React to Django

**Solution:** Configure Django CORS settings

```python
# settings.py
INSTALLED_APPS = [
    'corsheaders',
    ...
]

MIDDLEWARE = [
    'corsheaders.middleware.CorsMiddleware',
    ...
]

CORS_ALLOWED_ORIGINS = [
    "http://localhost:5173",  # React dev server
    "https://your-production-domain.com",
]
```

### Issue 4: snake_case Not Converting

**Problem:** Frontend receives `parent_id` instead of `parentId`

**Solution:** Verify adapter is being called in apiService

```typescript
// In apiService.ts
const apiData = await fetchAPI<any>("/clients/");
return apiData.map(adaptClientResponse); // ✅ Must call adapter!
```

### Issue 5: Dropdown Not Populating in BookingManagement

**Problem:** Client/Service dropdowns are empty

**Solution:** 
1. Verify `USE_REAL_API = true`
2. Check API endpoints return correct data
3. Verify `useEffect` is fetching data on mount

```typescript
useEffect(() => {
  console.log("Fetching dropdown data...");
  fetchDropdownData();
}, []); // Empty dependency array = run on mount
```

---

## TypeScript Types Reference

All types are defined in `/types/index.ts`:

```typescript
export interface User {
  id: number;
  email: string;
  name: string;
  role: "parent" | "partner" | "employee" | "admin";
  phone?: string;
  address?: string;
  createdAt?: string;
}

export interface Booking {
  id: number;
  parentId: number;
  serviceId: number;
  date: string;
  time: string;
  status: "Pending" | "Confirmed" | "Cancelled";
  amount: number;
  module: string;
  createdAt?: string;
}

export interface Client {
  id: number;
  name: string;
  email: string;
  phone: string;
  address: string;
  age: number;
  healthConditions?: string;
  createdAt?: string;
}

export interface Employee {
  id: number;
  employeeId: string; // Format: PL2026EMP00001
  name: string;
  email: string;
  phone: string;
  role: string;
  partnerId: number;
  serviceType: string;
  isActive: boolean;
  createdAt?: string;
}

// ... see /types/index.ts for complete definitions
```

---

## Next Steps

1. **Set Up Django Backend**: Create models, serializers, and viewsets
2. **Configure JWT Auth**: Install `djangorestframework-simplejwt`
3. **Test API Endpoints**: Use Postman to verify all endpoints work
4. **Update Environment Variables**: Set `VITE_API_BASE_URL` in `.env.local`
5. **Enable API Integration**: Set `USE_REAL_API = true` in components
6. **Test Integration**: Verify data flows correctly between frontend and backend
7. **Deploy**: Push to production (Vercel + AWS/Heroku)

---

**Last Updated:** March 18, 2026  
**Status:** ✅ API Layer Complete - Ready for Django Integration
