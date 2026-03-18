import { createContext, useContext, useState, useCallback, type ReactNode } from "react";
import { toast } from "sonner@2.0.3";
import type { Appointment, Booking } from "../types";

// Mock data - TODO: Replace with API calls
const INITIAL_APPOINTMENTS: Appointment[] = [
  { service: "Yoga Session (Single)", date: "2025-11-12", time: "10:00 AM", price: "\u20B9800", status: "upcoming", module: "RejuvaFit", partner: "Yoga Studio Plus" },
  { service: "Full Body Checkup", date: "2025-11-15", time: "9:00 AM", price: "\u20B93,999", status: "upcoming", module: "NutriScan", partner: "HealthCare Diagnostics" },
  { service: "Home Nursing (8 hours)", date: "2025-10-20", time: "8:00 AM", price: "\u20B92,500", status: "completed", module: "CareNest", partner: "CareNest Services" },
  { service: "Weekly Meal Plan - Diabetic Friendly", date: "2025-11-18", time: "11:00 AM", price: "\u20B91,500", status: "upcoming", module: "MealAura", partner: "MealAura Chef Services" },
  { service: "Head & Shoulder Massage", date: "2025-11-20", time: "2:00 PM", price: "\u20B91,200", status: "upcoming", module: "BlissTouch", partner: "Serenity Spa & Wellness" },
  { service: "Physiotherapy Session", date: "2025-10-15", time: "3:00 PM", price: "\u20B91,200", status: "completed", module: "RejuvaFit", partner: "RejuvaFit Clinic" },
];

const MOCK_BOOKING_REQUESTS: Booking[] = [
  { id: 1, service: "Yoga Session (Single)", clientName: "Rajesh Kumar", date: "2025-11-10", time: "10:00 AM", address: "A-123, Green Park, New Delhi", phone: "+91 9876543210", price: "\u20B9800" },
  { id: 2, service: "Physiotherapy Session", clientName: "Meera Sharma", date: "2025-11-12", time: "3:00 PM", address: "B-456, South Extension, Delhi", phone: "+91 9876543211", price: "\u20B91,200" },
];

const MOCK_ACCEPTED_BOOKINGS: Booking[] = [
  { id: 3, service: "Home Nursing (8 hours)", clientName: "Anita Patel", date: "2025-11-08", time: "9:00 AM", address: "C-789, Vasant Vihar, Delhi", phone: "+91 9876543210", price: "\u20B92,500" },
];

interface BookingContextType {
  // User bookings
  appointments: Appointment[];
  lastBooking: Appointment | null;
  addBooking: (booking: Appointment) => void;
  // Service selection
  selectedModule: string;
  selectedService: any;
  setSelectedModule: (module: string) => void;
  setSelectedService: (service: any) => void;
  // Partner bookings
  bookingRequests: Booking[];
  acceptedBookings: Booking[];
  acceptBooking: (id: number) => void;
  declineBooking: (id: number) => void;
}

const BookingContext = createContext<BookingContextType | null>(null);

export function BookingProvider({ children }: { children: ReactNode }) {
  // User booking state
  const [appointments, setAppointments] = useState<Appointment[]>(INITIAL_APPOINTMENTS);
  const [lastBooking, setLastBooking] = useState<Appointment | null>(null);
  const [selectedModule, setSelectedModule] = useState("");
  const [selectedService, setSelectedService] = useState<any>(null);

  // Partner booking state
  const [bookingRequests, setBookingRequests] = useState<Booking[]>(MOCK_BOOKING_REQUESTS);
  const [acceptedBookings, setAcceptedBookings] = useState<Booking[]>(MOCK_ACCEPTED_BOOKINGS);

  const addBooking = useCallback((booking: Appointment) => {
    setAppointments((prev) => [booking, ...prev]);
    setLastBooking(booking);
    toast.success("Booking confirmed successfully!", { duration: 2000, closeButton: true });
  }, []);

  const acceptBooking = useCallback((bookingId: number) => {
    setBookingRequests((prev) => {
      const booking = prev.find((b) => b.id === bookingId);
      if (booking) {
        setAcceptedBookings((acc) => [...acc, booking]);
        toast.success("Booking request accepted!", { duration: 2000, closeButton: true });
      }
      return prev.filter((b) => b.id !== bookingId);
    });
  }, []);

  const declineBooking = useCallback((bookingId: number) => {
    setBookingRequests((prev) => prev.filter((b) => b.id !== bookingId));
    toast.info("Booking request declined.", { duration: 2000, closeButton: true });
  }, []);

  return (
    <BookingContext.Provider
      value={{
        appointments,
        lastBooking,
        addBooking,
        selectedModule,
        selectedService,
        setSelectedModule,
        setSelectedService,
        bookingRequests,
        acceptedBookings,
        acceptBooking,
        declineBooking,
      }}
    >
      {children}
    </BookingContext.Provider>
  );
}

export function useBookings() {
  const context = useContext(BookingContext);
  if (!context) throw new Error("useBookings must be used within BookingProvider");
  return context;
}
