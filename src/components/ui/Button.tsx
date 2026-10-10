import Link from "next/link";
import type {
  AnchorHTMLAttributes,
  ButtonHTMLAttributes,
  ReactNode,
} from "react";
import { route } from "@/lib/routes";
import { cn } from "@/lib/utils";

export type ButtonVariant =
  | "primary"
  | "secondary"
  | "ghost"
  | "gold"
  | "invert"
  | "ghostInvert";
export type ButtonSize = "sm" | "md" | "lg";

const baseClasses =
  "group relative inline-flex select-none items-center justify-center gap-2 rounded-full font-medium transition-[transform,background-color,border-color,color,box-shadow] duration-300 ease-out focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:pointer-events-none disabled:opacity-55";

const sizeClasses: Record<ButtonSize, string> = {
  sm: "h-9 px-4 text-[0.8125rem]",
  md: "h-11 px-5 text-sm",
  lg: "h-12 px-6 text-[0.9375rem] sm:h-13 sm:px-7 sm:text-base",
};

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "bg-ink text-white shadow-soft hover:-translate-y-0.5 hover:bg-accent hover:shadow-lift",
  secondary:
    "border border-line-strong bg-paper text-ink hover:-translate-y-0.5 hover:border-ink/35 hover:bg-ink/[0.03]",
  ghost: "text-ink-muted hover:bg-ink/[0.04] hover:text-ink",
  gold: "bg-gold text-ink shadow-soft hover:-translate-y-0.5 hover:bg-ink hover:text-white hover:shadow-lift",
  invert:
    "bg-white text-ink shadow-soft hover:-translate-y-0.5 hover:bg-gold hover:shadow-lift",
  ghostInvert: "border border-white/20 text-white hover:border-white/50",
};

interface SharedButtonProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  children: ReactNode;
  icon?: ReactNode;
  iconPosition?: "left" | "right";
  fullWidth?: boolean;
}

export function buttonClasses({
  variant = "primary",
  size = "md",
  className,
  fullWidth,
}: Omit<SharedButtonProps, "children" | "icon" | "iconPosition"> = {}) {
  return cn(
    baseClasses,
    sizeClasses[size],
    variantClasses[variant],
    fullWidth && "w-full",
    className,
  );
}

function ButtonContent({
  children,
  icon,
  iconPosition = "right",
}: Pick<SharedButtonProps, "children" | "icon" | "iconPosition">) {
  return (
    <>
      {icon && iconPosition === "left" ? (
        <span className="transition-transform duration-300 ease-out group-hover:-translate-x-0.5">
          {icon}
        </span>
      ) : null}
      <span className="whitespace-nowrap">{children}</span>
      {icon && iconPosition === "right" ? (
        <span className="transition-transform duration-300 ease-out group-hover:translate-x-0.5">
          {icon}
        </span>
      ) : null}
    </>
  );
}

export type ButtonProps = SharedButtonProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, "className" | "children">;

export function Button({
  variant = "primary",
  size = "md",
  className,
  children,
  icon,
  iconPosition = "right",
  fullWidth,
  type = "button",
  ...rest
}: ButtonProps) {
  return (
    <button
      type={type}
      className={buttonClasses({ variant, size, className, fullWidth })}
      {...rest}
    >
      <ButtonContent icon={icon} iconPosition={iconPosition}>
        {children}
      </ButtonContent>
    </button>
  );
}

export type ButtonLinkProps = SharedButtonProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "className" | "children"> & {
    href: string;
  };

export function ButtonLink({
  variant = "primary",
  size = "md",
  className,
  children,
  icon,
  iconPosition = "right",
  fullWidth,
  href,
  rel,
  target,
  ...rest
}: ButtonLinkProps) {
  const classes = buttonClasses({ variant, size, className, fullWidth });
  const isExternal = /^https?:\/\//.test(href);

  if (isExternal) {
    return (
      <a
        href={href}
        className={classes}
        target={target ?? "_blank"}
        rel={rel ?? "noopener noreferrer"}
        {...rest}
      >
        <ButtonContent icon={icon} iconPosition={iconPosition}>
          {children}
        </ButtonContent>
      </a>
    );
  }

  return (
    <Link href={route(href)} className={classes} target={target} rel={rel} {...rest}>
      <ButtonContent icon={icon} iconPosition={iconPosition}>
        {children}
      </ButtonContent>
    </Link>
  );
}
