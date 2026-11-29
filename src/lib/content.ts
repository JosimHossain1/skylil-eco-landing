import type { FeatureIconName, PartnerIconName } from "@/components/icons";
import { siteConfig } from "@/lib/site";

export type Feature = {
  icon: FeatureIconName;
  /** May contain newlines to control the two-line wrap. */
  label: string;
};

export type Partner = {
  icon: PartnerIconName;
  name: string;
  subtitle: string;
};

export const heroContent = {
  badge: siteConfig.tagline,
  title: "Your Resort. Your Bookings.",
  titleAccent: "One Smart Management System.",
  subtitle:
    "A complete resort management and online booking solution built for Bangladeshi resorts, hotels, and vacation stays.",
  primaryAction: { label: "Get Started Today", href: "#get-started" },
  secondaryAction: { label: "Watch Demo", href: "#demo" },
} as const;

export const heroFeatures: Feature[] = [
  { icon: "bed", label: "Room & Booking\nManagement" },
  { icon: "card", label: "Online\nPayments" },
  { icon: "chart", label: "Reports &\nAnalytics" },
];

/**
 * Demo video shown by the "Watch Demo" modal. Replace `src` with your real
 * product demo file/URL (this is a clearly-placeholder CC0 sample video).
 */
export const demoVideo = {
  src: "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4",
  poster: "/images/hero.jpg",
} as const;

export type FeatureCard = {
  icon: "room" | "booking" | "payments" | "guests" | "analytics" | "website";
  title: string;
  description: string;
};

export const featuresSection = {
  badge: "All-in-One Solution",
  title: "Everything You Need to Manage Your Resort",
  description:
    "Run your resort or hotel smoothly with a complete management and booking system, built for Bangladeshi businesses.",
  cta: { label: "Explore All Features", href: "#features" },
  items: [
    {
      icon: "room",
      title: "Room Management",
      description:
        "Create, organize and manage room types, pricing and availability.",
    },
    {
      icon: "booking",
      title: "Online Booking",
      description:
        "Let guests check availability and book rooms directly from your website.",
    },
    {
      icon: "payments",
      title: "Online Payments",
      description:
        "Accept secure payments with popular local gateways in Bangladesh.",
    },
    {
      icon: "guests",
      title: "Guest Management",
      description:
        "Keep all guest details, bookings and stay history in one place.",
    },
    {
      icon: "analytics",
      title: "Reports & Analytics",
      description:
        "Track bookings, revenue, occupancy and performance with clear reports.",
    },
    {
      icon: "website",
      title: "Your Own Website",
      description:
        "Get a beautiful, branded booking website for your resort.",
    },
  ] satisfies FeatureCard[],
} as const;

export const showcaseSection = {
  badge: "Product Showcase",
  title: "Your Entire Resort",
  accent: "at a Glance",
  description:
    "A powerful and easy-to-use dashboard to manage bookings, rooms, guests, payments and overall performance.",
  checklist: [
    "Real-time booking overview",
    "Room occupancy & availability",
    "Revenue and payment tracking",
    "Guest and stay management",
  ],
} as const;

export type StepItem = {
  icon: "setup" | "publish" | "bookings";
  title: string;
  description: string;
};

export const stepsSection = {
  badge: "How It Works",
  title: "Get Started in",
  accent: "3 Simple Steps",
  description:
    "Set up your resort, launch your booking website, and start receiving online bookings — it's that easy.",
  steps: [
    {
      icon: "setup",
      title: "Set Up Your Resort",
      description: "Add your resort details, rooms and pricing.",
    },
    {
      icon: "publish",
      title: "Publish Your Website",
      description: "Get a beautiful booking website in minutes.",
    },
    {
      icon: "bookings",
      title: "Start Receiving Bookings",
      description: "Let guests book online and manage everything easily.",
    },
  ] satisfies StepItem[],
} as const;

export type BookingFeature = {
  icon: "calendar" | "bed" | "card";
  label: string;
};

export const bookingSection = {
  badge: "Seamless Booking Experience",
  title: "Easy Booking &",
  accent: "Secure Online Payments",
  description:
    "Give your guests a smooth, hassle-free booking experience with real-time availability and secure online payments.",
  features: [
    { icon: "calendar", label: "Check\nAvailability" },
    { icon: "bed", label: "Book\nYour Stay" },
    { icon: "card", label: "Pay Online\nSecurely" },
  ] satisfies BookingFeature[],
} as const;

export type BangladeshFeature = {
  icon: "pin" | "headset" | "language" | "shield";
  title: string;
  description: string;
};

export const bangladeshSection = {
  badge: "Designed for Bangladesh",
  title: "Built for Bangladeshi",
  accent: "Resorts & Hotels",
  description:
    "A solution that understands your business, your guests, and the local market.",
  features: [
    {
      icon: "pin",
      title: "Local Payment Gateways",
      description: "bKash, Nagad, Rocket and card payments.",
    },
    {
      icon: "headset",
      title: "Local Support",
      description: "Get help from a Bangladesh-based team.",
    },
    {
      icon: "language",
      title: "Bangla & English Ready",
      description: "Use the system in your preferred language.",
    },
    {
      icon: "shield",
      title: "Reliable & Scalable",
      description: "Built for resorts, hotels and eco-retreats of all sizes.",
    },
  ] satisfies BangladeshFeature[],
} as const;

export type CtaFeature = {
  icon: "calendar" | "headset" | "growth";
  label: string;
};

export const finalCta = {
  badge: "Ready to Grow Your Resort?",
  title: "Digitize Your Resort Operations",
  accent: "& Get More Direct Bookings",
  description:
    "Join Bangladeshi resorts and hotels who are already managing their bookings, operations and guests smarter with Skylil Eco.",
  primaryAction: { label: "Request a Demo", href: "https://eco.skylil.com/" },
  secondaryAction: { label: "Watch How It Works", href: "#how-it-works" },
  features: [
    { icon: "calendar", label: "Quick Setup" },
    { icon: "headset", label: "Dedicated Support" },
    { icon: "growth", label: "Built for Growth" },
  ] satisfies CtaFeature[],
} as const;

export const trustedContent = {
  titleLines: ["Trusted by", "Leading Resorts", "Across Bangladesh"],
} as const;

export const partners: Partner[] = [
  { icon: "mountains", name: "Meghbari", subtitle: "Resort" },
  { icon: "hills", name: "Hillside", subtitle: "Eco Resort" },
  { icon: "waves", name: "RiverView", subtitle: "Resort" },
  { icon: "leaf", name: "GreenLeaf", subtitle: "Resort" },
  { icon: "house", name: "The Lake House", subtitle: "Retreat" },
];
