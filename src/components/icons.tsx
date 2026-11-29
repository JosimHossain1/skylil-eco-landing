import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

function Icon({ children, ...props }: IconProps) {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.7}
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      {children}
    </svg>
  );
}

/** Two-leaf brand mark (filled, theme colors). */
export function LogoMark({ className, ...props }: IconProps) {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 40 40"
      className={className}
      {...props}
    >
      <path
        d="M20.5 6.5C12.2 8.1 6.5 14.8 6.9 24c.1 2.6 1 4.5 2.4 5.6 7.4.7 14.3-5.2 15.2-14.6.2-2.3-.3-4.8-4-8.5Z"
        fill="#8bde10"
      />
      <path
        d="M23.6 34.4c-.5-7 3.1-14.1 10.4-15.9 1.9 6.9-2.2 13.7-8.2 15.7-1 .3-2.1.4-2.2.2Z"
        fill="#3f8c0a"
      />
      <path
        d="M14 28.5c3.3-6 7.8-10.9 13.4-14.4"
        stroke="#ffffff"
        strokeWidth={1.6}
        strokeLinecap="round"
        fill="none"
        opacity={0.55}
      />
    </svg>
  );
}

export function BedIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M3 19v-8a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v8" />
      <path d="M3 16h18" />
      <path d="M6 9V6.5h5V9" />
      <path d="M13 9V6.5h5V9" />
    </Icon>
  );
}

export function CardIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <rect x="2" y="5" width="20" height="14" rx="2.5" />
      <path d="M2 10h20" />
      <path d="M6 15h4" />
    </Icon>
  );
}

export function ChartIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M3 20h18" />
      <path d="M6 20v-6" />
      <path d="M12 20V7" />
      <path d="M18 20v-9" />
    </Icon>
  );
}

export function PlayIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <circle cx="12" cy="12" r="9" />
      <path d="M10 9.2 15 12l-5 2.8V9.2Z" fill="currentColor" stroke="none" />
    </Icon>
  );
}

export function ArrowRightIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M4 12h15" />
      <path d="m13 6 6 6-6 6" />
    </Icon>
  );
}

export function ChevronDownIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="m6 9 6 6 6-6" />
    </Icon>
  );
}

export function MenuIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M4 7h16M4 12h16M4 17h16" />
    </Icon>
  );
}

export function CloseIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M6 6l12 12M18 6 6 18" />
    </Icon>
  );
}

export function MountainsIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M2 20 9 5l4.5 8L16 8.5 22 20H2Z" />
      <path d="m6.5 11 2.5-4 2.5 4" />
    </Icon>
  );
}

export function HillsIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M2 20 8 8l4 6.5L15 10l7 10H2Z" />
      <circle cx="17.5" cy="6.5" r="2" />
    </Icon>
  );
}

export function WavesIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M2 8.5c2.8-3 5-3 7.5 0s4.7 3 7.5 0 3.6-2.2 5-.8" />
      <path d="M2 14c2.8-3 5-3 7.5 0s4.7 3 7.5 0 3.6-2.2 5-.8" />
      <path d="M2 19.5c2.8-3 5-3 7.5 0s4.7 3 7.5 0 3.6-2.2 5-.8" />
    </Icon>
  );
}

export function LeafIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M20 4C10.5 4 4.5 9 4.5 16c0 2.2 1.3 4 3.5 4 7 0 11.5-6 12-16Z" />
      <path d="M4 20c2-5.5 6-9.8 11.5-12" />
    </Icon>
  );
}

export function HouseIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M3 11 12 3l9 8" />
      <path d="M5 10v10h14V10" />
      <path d="M10 20v-5h4v5" />
    </Icon>
  );
}

export const partnerIcons = {
  mountains: MountainsIcon,
  hills: HillsIcon,
  waves: WavesIcon,
  leaf: LeafIcon,
  house: HouseIcon,
} as const;

export const featureIcons = {
  bed: BedIcon,
  card: CardIcon,
  chart: ChartIcon,
} as const;

export type PartnerIconName = keyof typeof partnerIcons;
export type FeatureIconName = keyof typeof featureIcons;
