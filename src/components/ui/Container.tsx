import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type ContainerWidth = "narrow" | "default" | "wide";

const widthClasses: Record<ContainerWidth, string> = {
  narrow: "max-w-3xl",
  default: "max-w-6xl",
  wide: "max-w-7xl",
};

interface ContainerProps {
  children: ReactNode;
  className?: string;
  width?: ContainerWidth;
}

export function Container({
  children,
  className,
  width = "default",
}: ContainerProps) {
  return (
    <div
      className={cn(
        "mx-auto w-full px-5 sm:px-6 lg:px-8",
        widthClasses[width],
        className,
      )}
    >
      {children}
    </div>
  );
}
