import type { Metadata } from "next";
import Link from "next/link";
import { Clock, Globe, Mail, MapPin } from "lucide-react";
import { PageHero } from "@/components/layout/PageHero";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { ContactForm } from "@/components/sections/ContactForm";
import { Container } from "@/components/ui/Container";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Skylil Eco about resort management, bookings and the demo.",
};

const CONTACT_ITEMS = [
  {
    icon: MapPin,
    title: "Visit us",
    lines: [
      "5th Floor, 7/ka, Pisciculture Housing",
      "Ring Road, Shyamoli, Dhaka-1207",
    ],
  },
  {
    icon: Mail,
    title: "Email",
    lines: ["info@skylil.com"],
    href: "mailto:info@skylil.com",
  },
  {
    icon: Globe,
    title: "Website",
    lines: ["skylil.com"],
    href: "https://skylil.com",
  },
  {
    icon: Clock,
    title: "Response time",
    lines: ["We usually reply within one business day."],
  },
] as const;

export default function ContactPage() {
  return (
    <>
      <main id="main-content" className="flex-1">
        <PageHero
          badge="Contact"
          title="Let's talk about your resort"
          description="Questions about setup, pricing or the live demo? Send us a message and our team will get back to you."
        />

        <section className="bg-[#f7f8ee] py-20 lg:py-24">
          <Container className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
            <div className="space-y-4">
              {CONTACT_ITEMS.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="flex gap-3.5 rounded-2xl border border-[#e8e3d5] bg-white p-5 shadow-[0_6px_24px_-18px_rgba(18,45,29,0.35)]"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-forest text-lime">
                      <Icon className="h-[18px] w-[18px]" strokeWidth={1.9} />
                    </span>
                    <div>
                      <h2 className="text-[14px] font-bold text-[#08231b]">
                        {item.title}
                      </h2>
                      {item.lines.map((line) =>
                        "href" in item && item.href ? (
                          <Link
                            key={line}
                            href={item.href}
                            className="mt-0.5 block text-[13.5px] leading-5 text-zinc-600 transition-colors hover:text-[#2f6b1f]"
                          >
                            {line}
                          </Link>
                        ) : (
                          <p
                            key={line}
                            className="mt-0.5 text-[13.5px] leading-5 text-zinc-600"
                          >
                            {line}
                          </p>
                        ),
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="rounded-[28px] border border-[#e8e3d5] bg-white p-6 shadow-[0_20px_60px_-30px_rgba(18,45,29,0.35)] sm:p-8">
              <h2 className="text-[24px] font-bold text-[#08231b]">
                Send a message
              </h2>
              <p className="mt-2 text-[14px] leading-6 text-zinc-600">
                Tell us a little about your property and we&apos;ll show you how
                Skylil Eco fits.
              </p>
              <div className="mt-6">
                <ContactForm />
              </div>
            </div>
          </Container>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
