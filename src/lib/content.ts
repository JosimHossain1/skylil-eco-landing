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
  primaryAction: { label: "Get Started Today", href: "#contact" },
  secondaryAction: { label: "See the Product", href: "#product" },
} as const;

export const heroFeatures: Feature[] = [
  { icon: "bed", label: "Room & Booking\nManagement" },
  { icon: "card", label: "Online\nPayments" },
  { icon: "chart", label: "Reports &\nAnalytics" },
];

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

export type Review = {
  quote: string;
  initials: string;
  role: string;
  location: string;
  meta: string;
};

/**
 * Sample reviews for layout purposes — replace with real customer stories
 * (with permission) before launch.
 */
export const reviewsSection = {
  badge: "Reviews",
  title: "Loved by resort teams across Bangladesh",
  description:
    "From independent resorts to growing hotel groups, here's what running on Skylil Eco can feel like.",
  reviews: [
    {
      quote:
        "We replaced spreadsheets and WhatsApp threads with one dashboard. The front desk learned it in a day, and payments are finally simple — bKash, cards, everything in one place.",
      initials: "RM",
      role: "Resort Manager",
      location: "Sylhet",
      meta: "42 rooms",
    },
    {
      quote:
        "Guests can check availability and pay online without calling us. Direct bookings have become a real channel for our resort.",
      initials: "OW",
      role: "Owner",
      location: "Cox's Bazar",
      meta: "18 rooms",
    },
    {
      quote:
        "Occupancy and revenue are at a glance. I can pull a report before a team meeting in minutes instead of chasing numbers.",
      initials: "OL",
      role: "Operations Lead",
      location: "Gazipur",
      meta: "60 rooms",
    },
    {
      quote:
        "Setup was quick, and the team could see bookings, rooms and payments in one place from day one.",
      initials: "FO",
      role: "Front Office Lead",
      location: "Chattogram",
      meta: "28 rooms",
    },
    {
      quote:
        "Our own booking website finally looks like our resort. Guests book directly and pay with their preferred method.",
      initials: "MD",
      role: "Managing Director",
      location: "Bandarban",
      meta: "24 rooms",
    },
    {
      quote:
        "Support responds in Bangla and understands resort operations. That makes a real difference for our staff.",
      initials: "GM",
      role: "General Manager",
      location: "Dhaka",
      meta: "75 rooms",
    },
  ] satisfies Review[],
} as const;

export type FaqItem = {
  question: string;
  answer: string;
};

export const faqSection = {
  badge: "FAQ",
  title: "Frequently Asked",
  accent: "Questions",
  description:
    "Everything you need to know about setup, payments and running your property on Skylil Eco. Can't find your answer? Our team is one message away.",
  helpTitle: "Still have questions?",
  helpDescription:
    "Talk to our team and we'll walk you through the platform for your property.",
  helpAction: { label: "Contact us", href: "#contact" },
  items: [
    {
      question: "How long does it take to get started?",
      answer:
        "Most properties are up and running within a few days. We help you add rooms, pricing and policies, then publish your booking website — there's no technical setup needed on your side.",
    },
    {
      question: "Do I get my own booking website?",
      answer:
        "Yes. Every property gets a branded booking website with real-time availability, secure online payments and direct bookings — so guests can book with you without calling or using third-party platforms.",
    },
    {
      question: "Which payment methods can guests use?",
      answer:
        "Guests can pay online with the methods popular in Bangladesh — bKash, Nagad, Rocket, upay, SSLCOMMERZ and card payments — so they can book the way they already pay.",
    },
    {
      question: "Can I manage more than one property?",
      answer:
        "Yes. Run a single resort or several locations from the same account, with separate rooms, pricing, staff access and reports for each property.",
    },
    {
      question: "What happens to my existing bookings?",
      answer:
        "Keep them. During onboarding we help you set up your current room inventory and upcoming bookings, so you can switch over without losing reservations or double-booking guests.",
    },
    {
      question: "Is support available in Bangla?",
      answer:
        "Yes. Our Bangladesh-based team supports you in Bangla and English, from initial setup through day-to-day operations.",
    },
  ] satisfies FaqItem[],
} as const;

export type ContactDetail = {
  icon: "pin" | "mail" | "globe" | "clock";
  title: string;
  lines: readonly string[];
  href?: string;
};

export const contactSection = {
  badge: "Contact",
  title: "Let's Talk About",
  accent: "Your Resort",
  description:
    "Questions about setup, pricing or the live demo? Tell us about your property and our team will get back to you within one business day.",
  formTitle: "Send us a message",
  formDescription:
    "Tell us a little about your property and we'll show you how Skylil Eco fits.",
  details: [
    {
      icon: "pin",
      title: "Visit us",
      lines: [
        "5th Floor, 7/ka, Pisciculture Housing",
        "Ring Road, Shyamoli, Dhaka-1207",
      ],
    },
    {
      icon: "mail",
      title: "Email",
      lines: ["info@skylil.com"],
      href: "mailto:info@skylil.com",
    },
    {
      icon: "globe",
      title: "Website",
      lines: ["eco.skylil.com"],
      href: "https://eco.skylil.com",
    },
    {
      icon: "clock",
      title: "Response time",
      lines: ["We usually reply within one business day."],
    },
  ] satisfies ContactDetail[],
} as const;

export const trustedContent = {
  titleLines: ["Built for every", "kind of stay"],
} as const;

/** Property types the product is built for. */
export const partners: Partner[] = [
  { icon: "mountains", name: "Resorts", subtitle: "Independent & group" },
  { icon: "house", name: "Hotels", subtitle: "City & business" },
  { icon: "leaf", name: "Eco Retreats", subtitle: "Nature stays" },
  { icon: "waves", name: "Guest Houses", subtitle: "Small properties" },
  { icon: "hills", name: "Vacation Stays", subtitle: "Holiday rentals" },
];
