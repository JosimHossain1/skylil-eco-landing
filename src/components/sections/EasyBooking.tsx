import Image, { type StaticImageData } from "next/image";
import {
  BedDouble,
  CalendarDays,
  CreditCard,
  LockKeyhole,
  ShieldCheck,
} from "lucide-react";
import bkash from "@/assets/payments/bkash.png";
import mastercard from "@/assets/payments/mastercard.png";
import nagad from "@/assets/payments/nagad.png";
import rocket from "@/assets/payments/rocket.png";
import sslcommerz from "@/assets/payments/sslcommerz.png";
import upay from "@/assets/payments/upay.png";
import visa from "@/assets/payments/visa.png";
import { Badge } from "@/components/ui/Badge";
import { Container } from "@/components/ui/Container";
import { SectionBackdrop } from "@/components/ui/SectionBackdrop";
import type { BookingFeature } from "@/lib/content";
import { cn } from "@/lib/utils";

const featureIcons = {
  calendar: CalendarDays,
  bed: BedDouble,
  card: CreditCard,
} as const;

const PAYMENTS: Array<{
  name: string;
  src: StaticImageData;
  className?: string;
}> = [
  { name: "bKash", src: bkash },
  { name: "Nagad", src: nagad },
  { name: "Rocket", src: rocket },
  { name: "Upay", src: upay, className: "max-h-10" },
  { name: "Visa", src: visa },
  { name: "Mastercard", src: mastercard },
];

export type EasyBookingProps = {
  content: {
    badge: string;
    title: string;
    accent: string;
    description: string;
    features: readonly BookingFeature[];
  };
};

/** "Easy Booking & Secure Online Payments" section with payment methods. */
export function EasyBooking({ content }: EasyBookingProps) {
  return (
    <section
      id="booking"
      aria-labelledby="booking-title"
      className="relative isolate flex items-center overflow-hidden bg-[#f7f8ee] py-20 lg:min-h-[660px] lg:py-24"
    >
      <SectionBackdrop className="object-[center_75%]" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 top-10 -z-10 h-80 w-80 rounded-full bg-lime/30 blur-[100px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 bottom-0 -z-10 h-96 w-96 rounded-full bg-[#cfe6a4]/40 blur-[110px]"
      />

      <Container className="relative">
        <div className="mx-auto grid w-full max-w-[1160px] items-center gap-12 lg:grid-cols-2 lg:gap-14">
          <div className="max-w-[560px]">
            <Badge className="border-transparent bg-[#d5eaaa] px-4 py-1.5 text-[13px] font-semibold normal-case tracking-normal text-[#212f1b]">
              {content.badge}
            </Badge>
            <h2
              id="booking-title"
              className="mt-4 text-[32px] font-bold leading-[1.1] tracking-[-0.02em] text-[#08231b] sm:text-[38px] lg:text-[clamp(30px,2.7vw,52px)]"
            >
              {content.title}
              <span className="block text-[#2f6b1f]">{content.accent}</span>
            </h2>
            <p className="mt-4 max-w-[480px] text-[15px] leading-6 text-[#33453c] lg:text-[16.5px] lg:leading-7">
              {content.description}
            </p>
            <ul className="mt-7 flex flex-wrap gap-x-7 gap-y-4">
              {content.features.map((feature) => {
                const Icon = featureIcons[feature.icon];
                return (
                  <li key={feature.label} className="flex items-center gap-2.5">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#eaf3c9] text-[#1f5a12]">
                      <Icon className="h-5 w-5" strokeWidth={1.9} />
                    </span>
                    <span className="whitespace-pre-line text-[15px] font-semibold leading-[1.2] text-[#08231b]">
                      {feature.label}
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="relative mx-auto w-full max-w-[560px] overflow-hidden rounded-[28px] bg-[#0b3627] p-6 text-white shadow-[0_30px_80px_-40px_rgba(11,54,39,0.8)] sm:p-8 lg:ml-auto">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-12 -top-12 h-44 w-44 rounded-full bg-lime/20 blur-3xl"
            />

            <div className="relative">
              <span className="inline-flex items-center gap-2 rounded-full border border-lime/25 bg-white/5 px-3 py-1.5 text-[12px] font-semibold text-lime">
                <ShieldCheck className="h-3.5 w-3.5" />
                Secure payments
              </span>
              <h3 className="mt-3 text-[22px] font-bold leading-snug sm:text-[26px]">
                Pay the way your guests prefer
              </h3>
              <p className="mt-2 max-w-[420px] text-[13px] leading-5 text-white/70">
                Local wallets, cards and trusted gateways — one smooth checkout.
              </p>

              <ul className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
                {PAYMENTS.map((payment) => (
                  <li
                    key={payment.name}
                    className="flex h-[58px] items-center justify-center rounded-xl bg-white p-3 shadow-sm"
                  >
                    <Image
                      src={payment.src}
                      alt={payment.name}
                      className={cn(
                        "h-auto w-auto max-w-full object-contain",
                        payment.className ?? "max-h-8",
                      )}
                    />
                  </li>
                ))}
              </ul>

              <div className="mt-3 flex h-[56px] items-center justify-center gap-2 rounded-xl bg-white px-4">
                <Image
                  src={sslcommerz}
                  alt="SSLCommerz"
                  className="h-5 w-auto max-w-[120px] object-contain"
                />
                <span className="text-[11px] font-medium text-zinc-500">
                  Secured by SSLCommerz
                </span>
              </div>

              <div className="mt-5 flex items-center gap-2 border-t border-white/10 pt-4 text-[12px] text-white/60">
                <LockKeyhole className="h-3.5 w-3.5 text-lime" />
                256-bit SSL encrypted · PCI-ready
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
