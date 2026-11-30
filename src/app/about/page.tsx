import type { Metadata } from "next";
import Image from "next/image";
import {
  ArrowRight,
  HeartHandshake,
  Layers,
  MapPin,
  ShieldCheck,
} from "lucide-react";
import { PageHero } from "@/components/layout/PageHero";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/Container";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Skylil Eco is a resort and hotel management platform built in Bangladesh.",
};

const VALUES = [
  {
    icon: MapPin,
    title: "Built for Bangladesh",
    description:
      "Local payment gateways, local support and a product shaped around how resorts here operate.",
  },
  {
    icon: Layers,
    title: "Simple by design",
    description:
      "Clear screens and quick setup, so your team can focus on guests instead of software.",
  },
  {
    icon: ShieldCheck,
    title: "Reliable & secure",
    description:
      "Stable booking flows with secure online payments and dependable day-to-day operations.",
  },
  {
    icon: HeartHandshake,
    title: "Guest-first",
    description:
      "Every feature exists to make the guest experience smoother from enquiry to checkout.",
  },
] as const;

export default function AboutPage() {
  return (
    <>
      <main id="main-content" className="flex-1">
        <PageHero
          badge="About Us"
          title="Hospitality technology, built in Bangladesh"
          description="We build the tools that help independent resorts, hotels and eco-retreats run their bookings, operations and guest experience from one place."
        />

        <section className="bg-[#f7f8ee] py-20 lg:py-24">
          <Container className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
            <div className="max-w-[540px]">
              <p className="text-[12px] font-bold uppercase tracking-[0.18em] text-[#2f6b1f]">
                Our story
              </p>
              <h2 className="mt-3 text-[32px] font-bold leading-[1.08] tracking-[-0.02em] text-[#08231b] sm:text-[38px] lg:text-[44px]">
                Built for the way Bangladeshi resorts work
              </h2>
              <p className="mt-4 text-[15px] leading-7 text-[#33453c] lg:text-[16px]">
                Skylil Eco is a resort and hotel management platform built in
                Bangladesh. We help independent properties manage rooms,
                bookings, payments and guests without spreadsheets or
                disconnected tools.
              </p>
              <ul className="mt-6 space-y-3">
                {[
                  "Local payment gateways like bKash, Nagad and cards",
                  "Bangla and English support for your team and guests",
                  "Built for single properties and growing groups",
                ].map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-[14px] leading-6 text-[#33453c]"
                  >
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-lime text-[#08231b]">
                      <svg
                        aria-hidden="true"
                        viewBox="0 0 16 16"
                        className="h-3 w-3"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="m3 8 3 3 7-7" />
                      </svg>
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
              <ButtonLink
                href="/contact"
                variant="forest"
                size="nav"
                className="mt-8"
              >
                Talk to our team
                <ArrowRight className="h-4 w-4" />
              </ButtonLink>
            </div>

            <div className="relative mx-auto w-full max-w-[540px]">
              <div className="relative aspect-[4/3] overflow-hidden rounded-[28px] border-[6px] border-white shadow-[0_30px_70px_-30px_rgba(11,54,39,0.5)]">
                <Image
                  src="/images/hero.jpg"
                  alt=""
                  aria-hidden="true"
                  fill
                  sizes="(min-width: 1024px) 540px, 100vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#042f25]/70 via-[#042f25]/10 to-transparent" />
                <p className="absolute bottom-4 left-4 text-[15px] font-semibold text-white">
                  For resorts, hotels and eco-retreats
                </p>
              </div>
              <span className="absolute -bottom-4 right-5 rounded-full bg-lime px-4 py-2 text-[12px] font-bold text-forest shadow-lg">
                Made in Bangladesh
              </span>
            </div>
          </Container>
        </section>

        <section className="bg-[#fbfaf4] py-20 lg:py-24">
          <Container>
            <div className="max-w-[620px]">
              <p className="text-[12px] font-bold uppercase tracking-[0.18em] text-[#2f6b1f]">
                What we value
              </p>
              <h2 className="mt-3 text-[32px] font-bold leading-[1.08] tracking-[-0.02em] text-[#08231b] sm:text-[38px] lg:text-[44px]">
                Principles behind the product
              </h2>
            </div>
            <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {VALUES.map((value) => {
                const Icon = value.icon;
                return (
                  <li
                    key={value.title}
                    className="group rounded-2xl border border-[#e8e3d5] bg-white p-6 shadow-[0_6px_24px_-18px_rgba(18,45,29,0.35)] transition-all duration-200 hover:-translate-y-1 hover:border-[#c9dfa7] hover:shadow-[0_18px_40px_-22px_rgba(18,45,29,0.35)]"
                  >
                    <span className="flex h-11 w-11 items-center justify-center rounded-full bg-forest text-lime transition-colors group-hover:bg-[#0a4a37]">
                      <Icon className="h-5 w-5" strokeWidth={1.9} />
                    </span>
                    <h3 className="mt-4 text-[16px] font-bold text-[#08231b]">
                      {value.title}
                    </h3>
                    <p className="mt-1.5 text-[13.5px] leading-5 text-zinc-600">
                      {value.description}
                    </p>
                  </li>
                );
              })}
            </ul>
          </Container>
        </section>

        <section className="bg-[#042f25] py-16 text-white">
          <Container className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
            <div>
              <h2 className="text-[26px] font-bold sm:text-[30px]">
                Ready to see it in action?
              </h2>
              <p className="mt-1 text-[15px] text-white/70">
                Book a walkthrough with our team.
              </p>
            </div>
            <ButtonLink href="/contact" variant="brand" size="cta">
              Contact us
              <ArrowRight className="h-5 w-5" />
            </ButtonLink>
          </Container>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
