import { featureIcons, partnerIcons } from "@/components/icons";
import { Hero } from "@/components/sections/Hero";
import { Trusted } from "@/components/sections/Trusted";
import { WatchDemoDialog } from "@/components/sections/WatchDemoDialog";
import {
  demoVideo,
  heroContent,
  heroFeatures,
  partners,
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
    <main
      id="main-content"
      className="flex flex-1 flex-col lg:min-h-[calc(100svh-86px)]"
    >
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
    </main>
  );
}
