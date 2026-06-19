export const APP_NAME = "PakStay";
export const APP_TAGLINE = "Your Home Across Pakistan";
export const APP_DESCRIPTION =
  "Discover rooms, hostels, and houses in Northern Areas and major cities of Pakistan — verified listings, trusted hosts, unforgettable stays.";

export interface NavLink {
  label: string;
  href: string;
}

export const navLinks: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "Explore", href: "#explore" },
  { label: "Destinations", href: "#destinations" },
  { label: "How It Works", href: "#how-it-works" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export const CTA_LABEL = "List Your Property";
export const CTA_HREF = "#contact";

export interface PropertyType {
  id: string;
  title: string;
  location: string;
  city: string;
  region: "northern" | "city";
  type: "room" | "hostel" | "house" | "apartment";
  pricePerNight: number;
  pricePerMonth?: number;
  rating: number;
  reviewCount: number;
  image: string;
  amenities: string[];
  available: boolean;
  featured?: boolean;
  whatsapp: string;
}

export interface Destination {
  id: string;
  name: string;
  region: string;
  image: string;
  listingCount: number;
  tagline: string;
}

export const BRAND_COLORS = {
  primary: "#006400",
  accent: "#FFD700",
  light: "#F5F5F5",
  white: "#FFFFFF",
} as const;