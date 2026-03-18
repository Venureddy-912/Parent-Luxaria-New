import { createBrowserRouter, Navigate } from "react-router";
import { lazy, useState, useEffect } from "react";
import { RootLayout } from "./components/layouts/RootLayout";

// Eager-loaded (critical path)
import { LandingPage } from "./components/LandingPage";
import { LoginPage } from "./components/LoginPage";
import { RegisterPage } from "./components/RegisterPage";
import { PartnerLandingPage } from "./components/PartnerLandingPage";
import { PartnerRegisterPage } from "./components/PartnerRegisterPage";
import { ForgotPasswordPage } from "./components/ForgotPasswordPage";
import { EmployeeForgotPasswordPage } from "./components/EmployeeForgotPasswordPage";

// Lazy-loaded route components
const UserDashboard = lazy(() => import("./components/UserDashboard").then((m) => ({ default: m.UserDashboard })));
const PartnerDashboard = lazy(() => import("./components/PartnerDashboard").then((m) => ({ default: m.PartnerDashboard })));
const AdminDashboard = lazy(() => import("./components/AdminDashboard").then((m) => ({ default: m.AdminDashboard })));
const EmployeeDashboard = lazy(() => import("./components/EmployeeDashboard").then((m) => ({ default: m.EmployeeDashboard })));
const EmployeeProfilePage = lazy(() => import("./components/EmployeeProfilePage").then((m) => ({ default: m.EmployeeProfilePage })));
const ServiceListPage = lazy(() => import("./components/ServiceListPage").then((m) => ({ default: m.ServiceListPage })));
const BookingFlow = lazy(() => import("./components/BookingFlow").then((m) => ({ default: m.BookingFlow })));
const BookingSuccessPage = lazy(() => import("./components/BookingSuccessPage").then((m) => ({ default: m.BookingSuccessPage })));
const AppointmentsPage = lazy(() => import("./components/AppointmentsPage").then((m) => ({ default: m.AppointmentsPage })));
const HealthReportsPage = lazy(() => import("./components/HealthReportsPage").then((m) => ({ default: m.HealthReportsPage })));
const EventsPage = lazy(() => import("./components/EventsPage").then((m) => ({ default: m.EventsPage })));
const ProfilePage = lazy(() => import("./components/ProfilePage").then((m) => ({ default: m.ProfilePage })));
const PartnerProfilePage = lazy(() => import("./components/PartnerProfilePage").then((m) => ({ default: m.PartnerProfilePage })));
const AboutUsPage = lazy(() => import("./components/AboutUsPage").then((m) => ({ default: m.AboutUsPage })));
const OurServicesPage = lazy(() => import("./components/OurServicesPage").then((m) => ({ default: m.OurServicesPage })));
const ContactPage = lazy(() => import("./components/ContactPage").then((m) => ({ default: m.ContactPage })));
const PrivacyPolicyPage = lazy(() => import("./components/PrivacyPolicyPage").then((m) => ({ default: m.PrivacyPolicyPage })));
const TermsOfServicePage = lazy(() => import("./components/TermsOfServicePage").then((m) => ({ default: m.TermsOfServicePage })));
const RefundPolicyPage = lazy(() => import("./components/RefundPolicyPage").then((m) => ({ default: m.RefundPolicyPage })));
const PartnerRequestsManagement = lazy(() => import("./components/PartnerRequestsManagement").then((m) => ({ default: m.PartnerRequestsManagement })));
const PartnerCalendarManagement = lazy(() => import("./components/PartnerCalendarManagement").then((m) => ({ default: m.PartnerCalendarManagement })));
const PartnerServicesManagement = lazy(() => import("./components/PartnerServicesManagement").then((m) => ({ default: m.PartnerServicesManagement })));
const PartnerClientsManagement = lazy(() => import("./components/PartnerClientsManagement").then((m) => ({ default: m.PartnerClientsManagement })));
const PartnerEmployeesManagement = lazy(() => import("./components/PartnerEmployeesManagement").then((m) => ({ default: m.PartnerEmployeesManagement })));
const UnifiedSalesDashboard = lazy(() => import("./components/UnifiedSalesDashboard").then((m) => ({ default: m.UnifiedSalesDashboard })));

// ─── Route wrapper components ─────────────────────────────────────
// These connect React Router + Context to existing page components.

import { useAuth } from "./contexts/AuthContext";
import { useBookings } from "./contexts/BookingContext";
import { useAppNavigate } from "./hooks/useAppNavigate";
import { useNavigate, useParams } from "react-router";
import { SERVICE_IDS } from "./constants/services";
import { getEmployeeByID } from "./constants/mockEmployees";

function LandingRoute() {
  const { isLoggedIn } = useAuth();
  const { setSelectedModule } = useBookings();
  const onNavigate = useAppNavigate();
  const navigate = useNavigate();

  const handleServiceClick = (serviceId: string) => {
    if (!isLoggedIn) {
      navigate("/login");
      return;
    }
    if (serviceId === SERVICE_IDS.SILVERCIRCLE) {
      navigate("/events");
    } else {
      setSelectedModule(serviceId);
      navigate("/services/" + serviceId);
    }
  };

  return <LandingPage onNavigate={onNavigate} onServiceClick={handleServiceClick} isLoggedIn={isLoggedIn} />;
}

function LoginRoute() {
  const { login, user } = useAuth();
  const onNavigate = useAppNavigate();
  const navigate = useNavigate();
  const [pendingRedirect, setPendingRedirect] = useState<string | null>(null);

  // Wait for user state to be committed before navigating
  useEffect(() => {
    if (pendingRedirect && user) {
      navigate(pendingRedirect);
      setPendingRedirect(null);
    }
  }, [user, pendingRedirect, navigate]);

  const handleLogin = async (email: string, password: string) => {
    const result = await login(email, password);
    if (result.error) {
      // Error already shown via toast
      return;
    }
    if (result.redirectTo) {
      setPendingRedirect(result.redirectTo);
    }
  };

  return <LoginPage onLogin={handleLogin} onNavigate={onNavigate} />;
}

function RegisterRoute() {
  const { register } = useAuth();
  const onNavigate = useAppNavigate();
  const navigate = useNavigate();

  const handleRegister = async (
    name: string, email: string, password: string, role: "parent" | "partner",
    dateOfBirth?: string, bloodGroup?: string, governmentId?: string,
    address?: string, landmark?: string, contactNumber?: string,
  ) => {
    const { redirectTo } = await register(name, email, password, role, dateOfBirth, bloodGroup, governmentId, address, landmark, contactNumber);
    navigate(redirectTo);
  };

  return <RegisterPage onRegister={handleRegister} onNavigate={onNavigate} />;
}

function PartnerLandingRoute() {
  const onNavigate = useAppNavigate();
  return <PartnerLandingPage onNavigate={onNavigate} />;
}

function PartnerRegisterRoute() {
  const { login, register, user } = useAuth();
  const onNavigate = useAppNavigate();
  const navigate = useNavigate();
  const [pendingRedirect, setPendingRedirect] = useState<string | null>(null);

  // Wait for user state to be committed before navigating
  useEffect(() => {
    if (pendingRedirect && user) {
      navigate(pendingRedirect);
      setPendingRedirect(null);
    }
  }, [user, pendingRedirect, navigate]);

  const handleLogin = async (email: string, password: string) => {
    const result = await login(email, password);
    if (result.error) {
      // Error already shown via toast
      return;
    }
    if (result.redirectTo) {
      setPendingRedirect(result.redirectTo);
    }
  };

  const handleRegister = async (
    name: string, email: string, password: string, role: "partner",
    contactNumber: string, organizationData: any,
  ) => {
    const { redirectTo } = await register(name, email, password, role, undefined, undefined, undefined, undefined, undefined, contactNumber, undefined, undefined, undefined, undefined, undefined, undefined, undefined, undefined, organizationData);
    navigate(redirectTo);
  };

  return <PartnerRegisterPage onRegister={handleRegister} onLogin={handleLogin} onNavigate={onNavigate} />;
}

function ForgotPasswordRoute() {
  const onNavigate = useAppNavigate();
  return <ForgotPasswordPage onNavigate={onNavigate} />;
}

function EmployeeForgotPasswordRoute() {
  const onNavigate = useAppNavigate();
  return <EmployeeForgotPasswordPage onNavigate={onNavigate} />;
}

function DashboardRoute() {
  const { user, logout } = useAuth();
  const { appointments, bookingRequests, acceptedBookings, acceptBooking, declineBooking, setSelectedModule } = useBookings();
  const onNavigate = useAppNavigate();
  const navigate = useNavigate();

  if (!user) return <Navigate to="/" replace />;

  if (user.role === "admin") return <Navigate to="/admin" replace />;

  // Safety net: employees should never land on /dashboard
  if (user.role === "employee") return <Navigate to="/employee" replace />;

  if (user.role === "partner") {
    const handleLogout = () => {
      logout();
      navigate("/");
    };
    return (
      <PartnerDashboard
        partnerName={user.name}
        serviceType={user.serviceType as any}
        bookingRequests={bookingRequests}
        acceptedBookings={acceptedBookings}
        onAcceptBooking={acceptBooking}
        onDeclineBooking={declineBooking}
        onNavigate={onNavigate}
        onLogout={handleLogout}
      />
    );
  }

  const handleServiceClick = (serviceId: string) => {
    if (serviceId === SERVICE_IDS.SILVERCIRCLE) {
      navigate("/events");
    } else {
      setSelectedModule(serviceId);
      navigate("/services/" + serviceId);
    }
  };

  return (
    <UserDashboard
      userName={user.name}
      onServiceClick={handleServiceClick}
      onNavigate={onNavigate}
      appointments={appointments}
    />
  );
}

function AdminRoute() {
  const { user, logout } = useAuth();
  const onNavigate = useAppNavigate();
  const navigate = useNavigate();

  if (!user || user.role !== "admin") return <Navigate to="/" replace />;

  return (
    <AdminDashboard
      onBack={() => navigate("/")}
      onLogout={() => { logout(); navigate("/"); }}
      onNavigate={onNavigate}
    />
  );
}

function EmployeeDashboardRoute() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  if (!user) return <Navigate to="/" replace />;

  return (
    <EmployeeDashboard
      employeeID={user.employeeID || ""}
      employeeName={user.name}
      serviceType={user.serviceType}
      onLogout={() => { logout(); navigate("/"); }}
      onViewProfile={() => navigate("/employee/profile")}
    />
  );
}

function EmployeeProfileRoute() {
  const { user } = useAuth();
  const navigate = useNavigate();

  if (!user || user.role !== "employee") return <Navigate to="/" replace />;

  // Fetch employee data
  const employeeData = getEmployeeByID(user.employeeID || "");
  
  if (!employeeData) return <Navigate to="/employee" replace />;

  return (
    <EmployeeProfilePage
      employeeData={employeeData}
      onBack={() => navigate("/employee")}
    />
  );
}

function ServiceListRoute() {
  const { user } = useAuth();
  const { selectedModule, setSelectedModule, setSelectedService } = useBookings();
  const { module } = useParams();
  const navigate = useNavigate();

  if (!user) return <Navigate to="/" replace />;

  // Use URL param if available, fall back to context
  const activeModule = module || selectedModule;

  // Sync context with URL param
  if (module && module !== selectedModule) {
    setSelectedModule(module);
  }

  return (
    <ServiceListPage
      module={activeModule}
      onBack={() => navigate("/dashboard")}
      onServiceSelect={(service: any) => {
        setSelectedService(service);
        navigate("/booking");
      }}
    />
  );
}

function BookingRoute() {
  const { selectedService, addBooking } = useBookings();
  const navigate = useNavigate();

  if (!selectedService) return <Navigate to="/dashboard" replace />;

  return (
    <BookingFlow
      service={selectedService}
      onBack={() => navigate(-1 as any)}
      onComplete={(booking: any) => {
        addBooking(booking);
        navigate("/booking/success");
      }}
    />
  );
}

function BookingSuccessRoute() {
  const { lastBooking } = useBookings();
  const onNavigate = useAppNavigate();

  if (!lastBooking) return <Navigate to="/dashboard" replace />;

  return <BookingSuccessPage booking={lastBooking} onNavigate={onNavigate} />;
}

function AppointmentsRoute() {
  const { user } = useAuth();
  const { appointments } = useBookings();
  const navigate = useNavigate();

  if (!user || user.role !== "parent") return <Navigate to="/" replace />;

  return <AppointmentsPage appointments={appointments} onBack={() => navigate("/dashboard")} />;
}

function ReportsRoute() {
  const { user } = useAuth();
  const navigate = useNavigate();

  if (!user) return <Navigate to="/" replace />;

  return <HealthReportsPage onBack={() => navigate("/dashboard")} />;
}

function EventsRoute() {
  const { user } = useAuth();
  const navigate = useNavigate();

  if (!user) return <Navigate to="/" replace />;

  return <EventsPage onBack={() => navigate("/dashboard")} />;
}

function ProfileRoute() {
  const { user } = useAuth();
  const navigate = useNavigate();

  if (!user) return <Navigate to="/" replace />;

  // Use PartnerProfilePage for partners, ProfilePage for parents
  if (user.role === "partner") {
    return <PartnerProfilePage user={user} onBack={() => navigate("/dashboard")} onUpdate={() => {}} />;
  }

  return <ProfilePage user={user} onBack={() => navigate("/dashboard")} onUpdate={() => {}} />;
}

function AboutRoute() {
  return <AboutUsPage />;
}

function OurServicesRoute() {
  const onNavigate = useAppNavigate();
  return <OurServicesPage onNavigate={onNavigate} />;
}

function ContactRoute() {
  return <ContactPage />;
}

function PrivacyRoute() {
  return <PrivacyPolicyPage />;
}

function TermsRoute() {
  return <TermsOfServicePage />;
}

function RefundRoute() {
  return <RefundPolicyPage />;
}

function PartnerRequestsRoute() {
  const { user } = useAuth();
  const navigate = useNavigate();
  if (!user || user.role !== "partner") return <Navigate to="/" replace />;
  return <PartnerRequestsManagement partnerName={user.name} serviceType={user.serviceType as any} onBack={() => navigate("/dashboard")} />;
}

function PartnerCalendarRoute() {
  const { user } = useAuth();
  const navigate = useNavigate();
  if (!user || user.role !== "partner") return <Navigate to="/" replace />;
  return <PartnerCalendarManagement partnerName={user.name} serviceType={user.serviceType as any} onBack={() => navigate("/dashboard")} />;
}

function PartnerServicesRoute() {
  const { user } = useAuth();
  const navigate = useNavigate();
  if (!user || user.role !== "partner") return <Navigate to="/" replace />;
  return <PartnerServicesManagement partnerName={user.name} serviceType={user.serviceType as any} onBack={() => navigate("/dashboard")} />;
}

function PartnerClientsRoute() {
  const { user } = useAuth();
  const navigate = useNavigate();
  if (!user || user.role !== "partner") return <Navigate to="/" replace />;
  return <PartnerClientsManagement partnerName={user.name} serviceType={user.serviceType as any} onBack={() => navigate("/dashboard")} />;
}

function PartnerEmployeesRoute() {
  const { user } = useAuth();
  const navigate = useNavigate();
  if (!user || user.role !== "partner") return <Navigate to="/" replace />;
  return <PartnerEmployeesManagement partnerName={user.name} serviceType={user.serviceType as any} onBack={() => navigate("/dashboard")} />;
}

function UnifiedSalesRoute() {
  const { user } = useAuth();
  const onNavigate = useAppNavigate();
  if (!user || user.role !== "partner") return <Navigate to="/" replace />;
  return <UnifiedSalesDashboard serviceType={user.serviceType as any} onNavigate={onNavigate} />;
}

function NotFoundRoute() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-[#ECF0F1]">
      <div className="text-center">
        <h1 className="text-6xl text-[#2C3E50] mb-4">404</h1>
        <p className="text-[#34495E] mb-6">Page not found</p>
        <a href="/" className="text-[#F39C12] hover:underline">Go back home</a>
      </div>
    </div>
  );
}

// ─── Router Configuration ──────────────────────────────────────────

export const router = createBrowserRouter([
  {
    path: "/",
    element: <RootLayout />,
    children: [
      // Public routes
      { index: true, Component: LandingRoute },
      { path: "login", Component: LoginRoute },
      { path: "register", Component: RegisterRoute },
      { path: "partner", Component: PartnerLandingRoute },
      { path: "partner/register", Component: PartnerRegisterRoute },
      { path: "forgot-password", Component: ForgotPasswordRoute },
      { path: "employee/forgot-password", Component: EmployeeForgotPasswordRoute },

      // Authenticated routes
      { path: "dashboard", Component: DashboardRoute },
      { path: "admin", Component: AdminRoute },
      { path: "employee", Component: EmployeeDashboardRoute },
      { path: "employee/profile", Component: EmployeeProfileRoute },
      { path: "appointments", Component: AppointmentsRoute },
      { path: "reports", Component: ReportsRoute },
      { path: "events", Component: EventsRoute },
      { path: "profile", Component: ProfileRoute },

      // Service booking flow
      { path: "services/:module", Component: ServiceListRoute },
      { path: "booking", Component: BookingRoute },
      { path: "booking/success", Component: BookingSuccessRoute },

      // Partner management
      { path: "partner-requests", Component: PartnerRequestsRoute },
      { path: "partner-calendar", Component: PartnerCalendarRoute },
      { path: "partner-services", Component: PartnerServicesRoute },
      { path: "partner-clients", Component: PartnerClientsRoute },
      { path: "partner-employees", Component: PartnerEmployeesRoute },
      
      // Sales dashboards - all route to unified dashboard
      { path: "carenest-sales", Component: UnifiedSalesRoute },
      { path: "nutriscan-sales", Component: UnifiedSalesRoute },
      { path: "mealaura-sales", Component: UnifiedSalesRoute },
      { path: "rejuvafit-sales", Component: UnifiedSalesRoute },
      { path: "blisstouch-sales", Component: UnifiedSalesRoute },

      // Static / informational pages
      { path: "about", Component: AboutRoute },
      { path: "our-services", Component: OurServicesRoute },
      { path: "contact", Component: ContactRoute },
      { path: "privacy", Component: PrivacyRoute },
      { path: "terms", Component: TermsRoute },
      { path: "refund", Component: RefundRoute },

      // Catch-all
      { path: "*", Component: NotFoundRoute },
    ],
  },
]);