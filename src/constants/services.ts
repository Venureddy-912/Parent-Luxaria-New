import { Home, Stethoscope, UtensilsCrossed, Dumbbell, Sparkles, Users } from "lucide-react";

/** Unique identifiers for each service module */
export const SERVICE_IDS = {
  CARENEST: "carenest",
  NUTRISCAN: "nutriscan",
  MEALAURA: "mealaura",
  REJUVAFIT: "rejuvafit",
  BLISSTOUCH: "blisstouch",
  SILVERCIRCLE: "silvercircle",
} as const;

/** Service module configuration displayed across the application */
export const SERVICES = [
  { id: SERVICE_IDS.CARENEST, title: "CareNest", description: "Home nursing, elder care, and comprehensive medical support", icon: Home },
  { id: SERVICE_IDS.NUTRISCAN, title: "NutriScan", description: "Health checkups, doctor consultation, and report management", icon: Stethoscope },
  { id: SERVICE_IDS.MEALAURA, title: "MealAura", description: "Customized meal planning and healthy food delivery", icon: UtensilsCrossed },
  { id: SERVICE_IDS.REJUVAFIT, title: "RejuvaFit", description: "Yoga, physiotherapy, and at-home fitness programs", icon: Dumbbell },
  { id: SERVICE_IDS.BLISSTOUCH, title: "BlissTouch", description: "Professional salon, grooming, and massage services", icon: Sparkles },
  { id: SERVICE_IDS.SILVERCIRCLE, title: "SilverCircle", description: "Community events, social clubs, and activities for seniors", icon: Users },
] as const;

/**
 * Email patterns for demo authentication.
 * TODO: Remove in production - user roles should come from backend.
 */
export const PARTNER_EMAIL_PATTERNS = {
  CARENEST: "carenest",
  NUTRISCAN: "nutriscan",
  MEALAURA: "mealaura",
  REJUVAFIT: "rejuvafit",
  BLISSTOUCH: "blisstouch",
  ADMIN: "admin",
} as const;
