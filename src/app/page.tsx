import { featureIcons, partnerIcons } from "@/components/icons";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { Bangladesh } from "@/components/sections/Bangladesh";
import { EasyBooking } from "@/components/sections/EasyBooking";
import { FinalCta } from "@/components/sections/FinalCta";
import { Features } from "@/components/sections/Features";
import { Hero } from "@/components/sections/Hero";
import { Showcase } from "@/components/sections/Showcase";
import { Steps } from "@/components/sections/Steps";
import { Trusted } from "@/components/sections/Trusted";
import { WatchDemoDialog } from "@/components/sections/WatchDemoDialog";
import {
  bangladeshSection,
  bookingSection,
  demoVideo,
  finalCta,
  featuresSection,
  heroContent,
  heroFeatures,
  partners,
  showcaseSection,
  stepsSection,
  trustedContent,
} from "@/lib/content";

export default function Home() {
  const features = heroFeatures.map((feature) => {
    const Icon = featureIcons[feature.icon];
    return { icon: <Icon className="h-9 w-9" />, label: feature.label };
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
        secondarySlot={
          <WatchDemoDialog
            label={heroContent.secondaryAction.label}
            videoSrc={demoVideo.src}
            poster={demoVideo.poster}
          />
        }
        features={features}
        backgroundImage="/images/hero.jpg"
      />

      <Trusted titleLines={trustedContent.titleLines} items={trustedItems} />

      <Features content={featuresSection} />
      <Showcase content={showcaseSection} />
      <Steps content={stepsSection} />
      <EasyBooking content={bookingSection} />
      <Bangladesh content={bangladeshSection} />
      <FinalCta content={finalCta} />
      </main>
      <SiteFooter />
    </>
  );
}
