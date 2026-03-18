import { Button } from "./ui/button";
import { Heart } from "lucide-react";
import { memo } from "react";
import type { UserRole } from "../types";
import { ROUTES } from "../constants/routes";

interface NavBarProps {
  isLoggedIn: boolean;
  userRole?: UserRole;
  currentPage?: string; // Add currentPage to know which page we're on
  onNavigate: (page: string) => void;
  onLogout?: () => void;
}

export const NavBar = memo(function NavBar({
  isLoggedIn,
  userRole,
  currentPage,
  onNavigate,
  onLogout,
}: NavBarProps) {
  // Hide navbar for admin, partner, and employee
  if (userRole === "admin" || userRole === "partner" || userRole === "employee") {
    return null;
  }

  return (
    <nav className="bg-[#2C3E50] text-white py-4 px-4 md:px-8 sticky top-0 z-50 shadow-md">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div
          className="flex items-center gap-2 cursor-pointer hover:opacity-80 transition-opacity"
          onClick={() => onNavigate(ROUTES.LANDING)}
          title="Return to Home"
        >
          <Heart
            className="w-8 h-8 text-[#F39C12]"
            fill="#F39C12"
          />
          <div className="flex flex-col">
            <span className="text-xl leading-tight">
              Parents Luxuria
            </span>
            <span className="text-xs text-[#F39C12] hidden md:block">
              Premium Senior Wellness Care
            </span>
          </div>
          {/* Show "| Partner Portal" when on partner pages */}
          {(currentPage === ROUTES.PARTNER_LANDING ||
            currentPage === ROUTES.PARTNER_REGISTER) && (
            <div className="flex items-center gap-2 ml-2">
              <span className="text-white/40">|</span>
              <span className="text-[#F39C12] font-semibold">Partner Portal</span>
            </div>
          )}
        </div>

        <div className="flex items-center gap-4">
          {!isLoggedIn ? (
            <>
              {currentPage !== ROUTES.PARTNER_LANDING &&
                currentPage !== ROUTES.PARTNER_REGISTER && (
                  <>
                    <Button
                      className="bg-[#F39C12] hover:bg-[#F39C12]/90"
                      onClick={() => onNavigate(ROUTES.LOGIN)}
                    >
                      Login
                    </Button>
                    <Button
                      className="bg-[#F39C12] hover:bg-[#F39C12]/90"
                      onClick={() => onNavigate(ROUTES.REGISTER)}
                    >
                      Register
                    </Button>
                    <Button
                      className="bg-[#2ECC71] hover:bg-[#27AE60] text-white"
                      onClick={() => onNavigate(ROUTES.PARTNER_LANDING)}
                    >
                      Partner with Us
                    </Button>
                  </>
                )}
            </>
          ) : (
            <>
              <button
                className={`hover:text-[#F39C12] transition-colors ${
                  currentPage === ROUTES.DASHBOARD
                    ? "text-[#F39C12] font-semibold border-b-2 border-[#F39C12] pb-1"
                    : ""
                }`}
                onClick={() => onNavigate(ROUTES.DASHBOARD)}
              >
                Dashboard
              </button>
              {/* Only show Appointments link for parent users */}
              {userRole === "parent" && (
                <button
                  className={`hidden md:block hover:text-[#F39C12] transition-colors ${
                    currentPage === ROUTES.APPOINTMENTS
                      ? "text-[#F39C12] font-semibold border-b-2 border-[#F39C12] pb-1"
                      : ""
                  }`}
                  onClick={() =>
                    onNavigate(ROUTES.APPOINTMENTS)
                  }
                >
                  My Appointments
                </button>
              )}
              {/* Show Profile for parents and partners, not admins */}
              {userRole !== "admin" && (
                <button
                  className={`hidden lg:block hover:text-[#F39C12] transition-colors ${
                    currentPage === ROUTES.PROFILE
                      ? "text-[#F39C12] font-semibold border-b-2 border-[#F39C12] pb-1"
                      : ""
                  }`}
                  onClick={() => onNavigate(ROUTES.PROFILE)}
                >
                  Profile
                </button>
              )}
              <Button
                className="bg-[#F39C12] hover:bg-[#F39C12]/90"
                onClick={onLogout}
              >
                Logout
              </Button>
            </>
          )}
        </div>
      </div>
    </nav>
  );
});