import { Hero } from "@/components/sections/Hero";
import { Trusted } from "@/components/sections/Trusted";

export default function Home() {
  return (
    <main id="main-content" className="flex-1">
      {/* NOTE: placeholder copy — replace with your own content. Hero media is
          a placeholder slot; no image is generated. */}
      <Hero
        eyebrow="Welcome to Skylil Eco"
        title="Sustainable choices for a greener tomorrow"
        subtitle="Discover eco-friendly products that reduce waste and protect the planet — without compromising on quality."
        primaryAction={{ label: "Shop now", href: "/products" }}
        secondaryAction={{ label: "Learn more", href: "/about" }}
        backgroundImage="/images/hero.jpg"
      />

      {/* NOTE: placeholder trusted items. Provide real brands and logo paths
          (your own assets in /public); no logos are generated or invented. */}
      <Trusted
        title="Trusted by"
        items={[
          { name: "Partner name" },
          { name: "Partner name" },
          { name: "Partner name" },
          { name: "Partner name" },
          { name: "Partner name" },
        ]}
      />
    </main>
  );
}
