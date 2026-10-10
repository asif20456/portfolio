import type { SVGProps } from "react";
import { cn } from "@/lib/utils";

type IconProps = SVGProps<SVGSVGElement>;

function Icon({ className, children, ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      className={cn("h-4 w-4 shrink-0", className)}
      {...props}
    >
      {children}
    </svg>
  );
}

export function ArrowRight({ className, ...props }: IconProps) {
  return (
    <Icon className={className} {...props}>
      <path d="M5 12h14" />
      <path d="m13 6 6 6-6 6" />
    </Icon>
  );
}

export function ArrowLeft({ className, ...props }: IconProps) {
  return (
    <Icon className={className} {...props}>
      <path d="M19 12H5" />
      <path d="m11 18-6-6 6-6" />
    </Icon>
  );
}

export function ArrowUpRight({ className, ...props }: IconProps) {
  return (
    <Icon className={className} {...props}>
      <path d="M7 17 17 7" />
      <path d="M8 7h9v9" />
    </Icon>
  );
}

export function ArrowDown({ className, ...props }: IconProps) {
  return (
    <Icon className={className} {...props}>
      <path d="M12 5v14" />
      <path d="m18 13-6 6-6-6" />
    </Icon>
  );
}

export function Check({ className, ...props }: IconProps) {
  return (
    <Icon className={className} {...props}>
      <path d="m4 12.5 5 5L20 6.5" />
    </Icon>
  );
}

export function Close({ className, ...props }: IconProps) {
  return (
    <Icon className={className} {...props}>
      <path d="M6 6l12 12" />
      <path d="M18 6 6 18" />
    </Icon>
  );
}

export function Menu({ className, ...props }: IconProps) {
  return (
    <Icon className={className} {...props}>
      <path d="M4 8h16" />
      <path d="M4 16h16" />
    </Icon>
  );
}

export function Mail({ className, ...props }: IconProps) {
  return (
    <Icon className={className} {...props}>
      <rect x="3" y="5" width="18" height="14" rx="2.5" />
      <path d="m4 7.5 8 5.5 8-5.5" />
    </Icon>
  );
}

export function ExternalLink({ className, ...props }: IconProps) {
  return (
    <Icon className={className} {...props}>
      <path d="M14 4h6v6" />
      <path d="M20 4 11 13" />
      <path d="M18 14v4.5A1.5 1.5 0 0 1 16.5 20h-11A1.5 1.5 0 0 1 4 18.5v-11A1.5 1.5 0 0 1 5.5 6H10" />
    </Icon>
  );
}

export function CodeIcon({ className, ...props }: IconProps) {
  return (
    <Icon className={className} {...props}>
      <path d="m8 8-4 4 4 4" />
      <path d="m16 8 4 4-4 4" />
      <path d="M13.5 6 10.5 18" />
    </Icon>
  );
}

export function Send({ className, ...props }: IconProps) {
  return (
    <Icon className={className} {...props}>
      <path d="M4.5 12 20 4l-6 16-3.6-6.4L4.5 12Z" />
      <path d="M10.4 13.6 20 4" />
    </Icon>
  );
}

export function AlertCircle({ className, ...props }: IconProps) {
  return (
    <Icon className={className} {...props}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 8v4.5" />
      <path d="M12 16h.01" />
    </Icon>
  );
}

export function Spinner({ className, ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      focusable="false"
      className={cn("h-4 w-4 shrink-0 animate-spin", className)}
      {...props}
    >
      <circle
        cx="12"
        cy="12"
        r="9"
        stroke="currentColor"
        strokeOpacity="0.25"
        strokeWidth="2.5"
      />
      <path
        d="M21 12a9 9 0 0 0-9-9"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
    </svg>
  );
}
