import { Outlet, useLocation, useNavigate } from "react-router";
import { useEffect, Suspense } from "react";
import { NavBar } from "../NavBar";
import { Footer } from "../Footer";
import { PageLoader } from "../PageLoader";
import { Toaster } from "../ui/sonner";
import { useAuth } from "../../contexts/AuthContext";
import { useAppNavigate } from "../../hooks/useAppNavigate";

export function RootLayout() {
  const { user, isLoggedIn, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const onNavigate = useAppNavigate();

  // Scroll to top on route change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [location.pathname]);

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  // Derive current page name from pathname for NavBar compatibility
  const currentPage = derivePageName(location.pathname);

  return (
    <div className="min-h-screen flex flex-col">
      <NavBar
        isLoggedIn={isLoggedIn}
        userRole={user?.role}
        currentPage={currentPage}
        onNavigate={onNavigate}
        onLogout={handleLogout}
      />

      <main className="flex-1">
        <Suspense fallback={<PageLoader />}>
          <Outlet />
        </Suspense>
      </main>

      {user?.role !== "admin" && <Footer onNavigate={onNavigate} />}
      <Toaster position="top-right" richColors />
    </div>
  );
}

/** Maps URL pathname back to legacy route name for NavBar active state */
function derivePageName(pathname: string): string {
  const map: Record<string, string> = {
    "/": "landing",
    "/login": "login",
    "/register": "register",
    "/partner": "partner-landing",
    "/partner/register": "partner-register",
    "/forgot-password": "forgot-password",
    "/employee/forgot-password": "employee-forgot-password",
    "/dashboard": "dashboard",
    "/admin": "admin",
    "/employee": "employee-dashboard",
    "/appointments": "appointments",
    "/reports": "reports",
    "/events": "events",
    "/profile": "profile",
    "/partner/requests": "partner-requests",
    "/partner/calendar": "partner-calendar",
    "/partner/services": "partner-services",
    "/partner/clients": "partner-clients",
    "/partner/employees": "partner-employees",
    "/partner/carenest-sales": "carenest-sales",
    "/booking": "booking",
    "/booking/success": "booking-success",
    "/about": "about",
    "/our-services": "services",
    "/contact": "contact",
    "/privacy": "privacy",
    "/terms": "terms",
    "/refund": "refund",
  };
  // Handle /services/:module
  if (pathname.startsWith("/services")) return "service-list";
  return map[pathname] || "landing";
}