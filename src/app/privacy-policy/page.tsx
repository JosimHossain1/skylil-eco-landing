import type { Metadata } from "next";
import Link from "next/link";
import { Mail, MapPin } from "lucide-react";
import { PageHero } from "@/components/layout/PageHero";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { Container } from "@/components/ui/Container";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How Skylil Eco collects, uses and protects your information.",
};

const SECTIONS = [
  {
    title: "1. Information we collect",
    body: [
      "When you create an account or use Skylil Eco, we may collect your name, business name, email address, phone number, property details and login credentials.",
      "When you manage bookings, we process information about your guests such as names, contact details, stay dates and booking history on your behalf.",
    ],
    list: null,
  },
  {
    title: "2. How we use information",
    body: ["We use information to:"],
    list: [
      "provide and operate the Skylil Eco platform",
      "process bookings and online payments",
      "send service updates and respond to support requests",
      "improve features, reliability and security",
      "meet legal and accounting obligations",
    ],
  },
  {
    title: "3. Payment information",
    body: [
      "Online payments may be processed by third-party gateways such as bKash, Nagad, Rocket, Upay, Visa, Mastercard or SSLCommerz. We do not store full card numbers on our servers; payment details are handled by the relevant gateway.",
    ],
    list: null,
  },
  {
    title: "4. Cookies and analytics",
    body: [
      "We use essential cookies to keep you signed in and to secure the platform. We may also use limited analytics to understand how the product is used so we can improve it. You can control cookies through your browser settings.",
    ],
    list: null,
  },
  {
    title: "5. Sharing information",
    body: [
      "We do not sell your personal information. We may share information with payment processors, hosting and support providers who help us operate the service, or when required by law.",
    ],
    list: null,
  },
  {
    title: "6. Data security",
    body: [
      "We use reasonable technical and organizational measures to protect information, including encrypted connections and access controls. No system is completely secure, so please choose a strong password and keep your account details private.",
    ],
    list: null,
  },
  {
    title: "7. Your rights",
    body: [
      "You may request access to, correction of, or deletion of your account information by contacting us. If you are a guest of a resort using Skylil Eco, please contact that resort directly about your booking data.",
    ],
    list: null,
  },
  {
    title: "8. Children's privacy",
    body: [
      "Skylil Eco is intended for businesses and is not directed to children. We do not knowingly collect personal information from children.",
    ],
    list: null,
  },
  {
    title: "9. Changes to this policy",
    body: [
      "We may update this policy from time to time. The latest version will always be posted on this page with the updated date.",
    ],
    list: null,
  },
] as const;

export default function PrivacyPolicyPage() {
  return (
    <>
      <main id="main-content" className="flex-1">
        <PageHero
          badge="Legal"
          title="Privacy Policy"
          description="How Skylil Eco collects, uses and protects information across our resort management platform."
        />

        <section className="bg-[#fbfaf4] py-20 lg:py-24">
          <Container className="max-w-[900px]">
            <p className="text-[13px] font-medium text-zinc-500">
              Last updated: November 30, 2026
            </p>

            <div className="mt-8 space-y-9">
              {SECTIONS.map((section) => (
                <section key={section.title}>
                  <h2 className="text-[20px] font-bold text-[#08231b]">
                    {section.title}
                  </h2>
                  {section.body.map((paragraph) => (
                    <p
                      key={paragraph}
                      className="mt-2 text-[15px] leading-7 text-zinc-600"
                    >
                      {paragraph}
                    </p>
                  ))}
                  {section.list && (
                    <ul className="mt-2 list-disc space-y-1.5 pl-5 text-[15px] leading-7 text-zinc-600">
                      {section.list.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  )}
                </section>
              ))}
            </div>

            <div className="mt-12 rounded-2xl border border-[#e8e3d5] bg-white p-6">
              <h2 className="text-[18px] font-bold text-[#08231b]">
                Contact us about privacy
              </h2>
              <p className="mt-2 text-[14px] leading-6 text-zinc-600">
                Questions about this policy or your data? Reach us at:
              </p>
              <ul className="mt-4 space-y-2 text-[14px] text-zinc-600">
                <li className="flex gap-2.5">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#2f6b1f]" />
                  <Link
                    href="mailto:info@skylil.com"
                    className="hover:text-[#2f6b1f]"
                  >
                    info@skylil.com
                  </Link>
                </li>
                <li className="flex gap-2.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#2f6b1f]" />
                  <span>
                    5th Floor, 7/ka, Pisciculture Housing, Ring Road,
                    Shyamoli, Dhaka-1207
                  </span>
                </li>
              </ul>
            </div>
          </Container>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
