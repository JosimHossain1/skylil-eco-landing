import Image from "next/image";
import { featureIcons, partnerIcons } from "@/components/icons";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { Bangladesh } from "@/components/sections/Bangladesh";
import { Contact } from "@/components/sections/Contact";
import { EasyBooking } from "@/components/sections/EasyBooking";
import { Faq } from "@/components/sections/Faq";
import { Features } from "@/components/sections/Features";
import { Hero } from "@/components/sections/Hero";
import { Reviews } from "@/components/sections/Reviews";
import { Showcase } from "@/components/sections/Showcase";
import { Steps } from "@/components/sections/Steps";
import { Trusted } from "@/components/sections/Trusted";
import {
  bangladeshSection,
  bookingSection,
  contactSection,
  faqSection,
  featuresSection,
  heroContent,
  heroFeatures,
  partners,
  reviewsSection,
  showcaseSection,
  stepsSection,
  trustedContent,
} from "@/lib/content";

export default function Home() {
  const features = heroFeatures.map((feature) => {
    const Icon = featureIcons[feature.icon];
    return { icon: <Icon className="h-5 w-5" />, label: feature.label };
  });

  const trustedItems = partners.map((partner) => {
    const Icon = partnerIcons[partner.icon];
    return {
      name: partner.name,
      subtitle: partner.subtitle,
      icon: <Icon className="h-11 w-11" />,
    };
  });

  return (
    <>
      <main id="main-content" className="flex flex-1 flex-col">
      <Hero
        badge={heroContent.badge}
        title={heroContent.title}
        titleAccent={heroContent.titleAccent}
        subtitle={heroContent.subtitle}
        primaryAction={{ ...heroContent.primaryAction, icon: "arrow" }}
        secondaryAction={{ ...heroContent.secondaryAction, icon: "play" }}
        features={features}
        preview={
          <div className="relative">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-6 rounded-[40px] bg-lime/10 blur-3xl"
            />
            <Image
              src="/images/hero-dashboard.webp"
              alt="Skylil Eco resort dashboard shown on a laptop and phone"
              width={1774}
              height={887}
              loading="eager"
              fetchPriority="high"
              className="relative h-auto w-full"
            />
          </div>
        }
        backgroundImage="/images/hero.jpg"
      />

      <Trusted titleLines={trustedContent.titleLines} items={trustedItems} />

      <Features content={featuresSection} />
      <Showcase content={showcaseSection} />
      <EasyBooking content={bookingSection} />
      <Steps content={stepsSection} />
      <Reviews content={reviewsSection} />
      <Faq content={faqSection} />
      <Contact content={contactSection} />
      <Bangladesh content={bangladeshSection} />
      </main>
      <SiteFooter />
    </>
  );
}
