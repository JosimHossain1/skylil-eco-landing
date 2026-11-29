import { Hero } from "@/components/sections/Hero";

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
        secondaryAction={{ label: "Learn more", href: "/about", variant: "outline" }}
      />
    </main>
  );
}
