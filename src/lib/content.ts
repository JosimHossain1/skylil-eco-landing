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
