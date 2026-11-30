# Skylil Eco — Landing

Marketing site for Skylil Eco, built with [Astro](https://astro.build) and Tailwind CSS v4.

## Stack

- **Astro 7** — static multi-page site, zero framework runtime
- **Tailwind CSS 4** via `@tailwindcss/vite`
- **Lucide** icons (`lucide-astro`) + a small custom SVG icon set
- **Fontsource** for self-hosted Poppins / Noto Sans Bengali
- Vanilla TypeScript for the few interactive pieces (header, mobile menu, reviews carousel, contact form, FAQ uses native `<details>`)

## Commands

```bash
bun install       # install dependencies
bun run dev       # start the dev server (http://localhost:4321)
bun run check     # type-check Astro + TS files
bun run build     # build the static site to dist/
bun run preview   # preview the production build
```

Astro's dev server also supports background mode:

```bash
bunx astro dev --background
bunx astro dev status
bunx astro dev logs
bunx astro dev stop
```

## Structure

```
src/
  layouts/Layout.astro      # <head>, fonts, header, skip link
  pages/                    # index, about, contact, privacy-policy
  components/
    layout/                 # Navbar, MobileMenu, Logo, NavLinks, PageHero, Footer
    sections/               # Hero, Trusted, Features, Showcase, EasyBooking,
                            # Steps, Reviews, Faq, Contact, ContactForm, Bangladesh
    ui/                     # Container, Badge, Button, ButtonLink, SectionBackdrop
    CustomIcon.astro        # brand + partner + social SVG icons
  lib/                      # site config, page content, icon types, cn helper
  styles/global.css         # Tailwind entry + theme tokens
  assets/payments/          # payment method logos
public/
  images/                   # photography and section backgrounds
  favicon.ico
```

All pages are prerendered at build time; the site can be deployed to any static host.
