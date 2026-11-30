import Image from "next/image";
import { cn } from "@/lib/utils";

/**
 * Shared light "botanical" backdrop for landing sections. Reusing one image
 * with a consistent wash keeps the light sections reading as a continuous flow
 * between the dark, full-bleed bands.
 */
export function SectionBackdrop({ className }: { className?: string }) {
  return (
    <>
      <Image
        src="/images/features-bg.webp"
        alt=""
        aria-hidden="true"
        fill
        sizes="100vw"
        className={cn("-z-20 object-cover object-center", className)}
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[#f7f8ee]/75"
      />
    </>
  );
}
