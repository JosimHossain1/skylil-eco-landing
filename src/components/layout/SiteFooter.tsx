import Link from "next/link";
import { ArrowUpRight, Mail, MapPin } from "lucide-react";
import { Logo } from "@/components/layout/Logo";
import {
  FacebookIcon,
  InstagramIcon,
  LinkedinIcon,
  YoutubeIcon,
} from "@/components/social-icons";
import { PalmLeaves } from "@/components/section-decor";
import { Container } from "@/components/ui/Container";
import { siteConfig } from "@/lib/site";

const SOCIALS = [
  { label: "Facebook", href: "#", Icon: FacebookIcon },
  { label: "YouTube", href: "#", Icon: YoutubeIcon },
  { label: "LinkedIn", href: "#", Icon: LinkedinIcon },
  { label: "Instagram", href: "#", Icon: InstagramIcon },
] as const;

/** Site footer: brand, navigation columns, newsletter, and legal bar. */
export function SiteFooter() {
  const { footer } = siteConfig;

  return (
    <footer className="relative overflow-hidden bg-[#032820] text-white">
      <PalmLeaves className="-bottom-10 -left-16 h-80 w-80 -rotate-12 text-white/[0.035]" />
      <PalmLeaves className="-bottom-10 -right-16 h-80 w-80 rotate-[160deg] text-white/[0.035]" />

      <Container className="relative py-10 lg:py-12">
        <div className="grid gap-10 lg:grid-cols-[1.35fr_0.65fr_0.65fr_0.65fr_1.1fr] lg:gap-0 lg:divide-x lg:divide-white/10">
          <div className="lg:pr-8">
            <Logo wordmarkClassName="text-[28px]" />
            <p className="mt-2 text-[14px] text-white/85">
              Resort &amp; Hotel Management System
            </p>
            <p className="mt-3 max-w-[300px] text-[13px] leading-5 text-white/65">
              {footer.description}
            </p>
            <div className="mt-5 flex items-center gap-3">
              {SOCIALS.map(({ label, href, Icon }) => (
                <Link
                  key={label}
                  href={href}
                  aria-label={label}
                  className="text-white/80 transition-colors hover:text-lime focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime"
                >
                  <Icon className="h-[18px] w-[18px]" />
                </Link>
              ))}
            </div>
          </div>

          {footer.columns.map((column) => (
            <div key={column.title} className="lg:px-6">
              <h3 className="text-[16px] font-bold text-white">
                {column.title}
              </h3>
              <ul className="mt-3.5 space-y-2.5">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-[14px] text-white/70 transition-colors hover:text-lime focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div className="lg:px-6">
            <h3 className="text-[16px] font-bold text-white">Contact</h3>
            <ul className="mt-3.5 space-y-3 text-[13px] leading-5 text-white/70">
              <li className="flex gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-lime" />
                <span>
                  5th Floor, 7/ka, Pisciculture Housing, Ring Road,
                  Shyamoli, Dhaka-1207
                </span>
              </li>
              <li>
                <Link
                  href="mailto:info@skylil.com"
                  className="flex items-center gap-2.5 transition-colors hover:text-lime"
                >
                  <Mail className="h-4 w-4 shrink-0 text-lime" />
                  info@skylil.com
                </Link>
              </li>
            </ul>
            <Link
              href="/contact"
              className="mt-4 inline-flex items-center gap-1.5 text-[13px] font-semibold text-lime hover:underline"
            >
              Contact Us
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </Container>

      <div
        aria-hidden="true"
        className="pointer-events-none relative select-none pb-2 sm:pb-4"
      >
        <p className="whitespace-nowrap bg-gradient-to-b from-white/[0.12] via-white/[0.05] to-transparent bg-clip-text text-center text-[clamp(64px,14vw,220px)] font-extrabold leading-none tracking-[-0.055em] text-transparent">
          Skylil Eco
        </p>
      </div>

      <Container className="relative pb-8">
        <div className="border-t border-white/10 pt-5 text-center text-[13px] text-white/60">
          <p>{footer.copyright}</p>
          <p className="mt-1.5">
            Powered by{" "}
            <Link
              href="https://curlware.com"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-white/80 transition-colors hover:text-lime"
            >
              Curlware
            </Link>
          </p>
        </div>
      </Container>
    </footer>
  );
}
