import { RouterProvider } from "react-router";
import { AuthProvider } from "./contexts/AuthContext";
import { BookingProvider } from "./contexts/BookingContext";
import { router } from "./routes";

/**
 * App - Root component for Parents Luxuria
 *
 * Architecture:
 * - AuthProvider: Global authentication state (user, login, register, logout)
 * - BookingProvider: Booking & appointment state (appointments, service selection)
 * - RouterProvider: URL-based routing via React Router
 */
export default function App() {
  return (
    <AuthProvider>
      <BookingProvider>
        <RouterProvider router={router} />
      </BookingProvider>
    </AuthProvider>
  );
}
