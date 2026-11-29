import { cn } from "@/lib/utils";

/** Palm fronds used as a corner accent on light sections. */
export function PalmLeaves({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 320 320"
      className={cn("pointer-events-none absolute", className)}
    >
      <g fill="currentColor">
        <path d="M18 6c38 28 64 66 74 116-40-8-70-46-74-116Z" />
        <path d="M46 2c48 14 86 46 108 92-46 8-92-18-108-92Z" />
        <path d="M2 44c40 10 76 34 98 70-36 14-80 0-98-70Z" />
        <path d="M8 10c14 44 12 92-8 130C-18 96-12 46 8 10Z" />
        <path d="M60 14c26 36 40 78 38 124-34-24-48-76-38-124Z" />
      </g>
    </svg>
  );
}

/** Soft rolling hills used along the bottom of light sections. */
export function SoftHills({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 900 320"
      preserveAspectRatio="none"
      className={cn("pointer-events-none absolute", className)}
    >
      <path
        d="M0 320V208c96-104 196-146 320-92s164 62 270 8 190-36 310 30v166Z"
        fill="#e2e8cd"
        opacity="0.7"
      />
      <path
        d="M0 320V258c128-82 232-82 344-20s186 42 284-12 156-28 272 18v76Z"
        fill="#d3dcb6"
        opacity="0.55"
      />
    </svg>
  );
}
