import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

type ContainerElement = "div" | "header" | "main" | "section";

type ContainerProps = HTMLAttributes<HTMLElement> & {
  as?: ContainerElement;
  children: ReactNode;
  size?: "default" | "wide";
};

const sizes: Record<NonNullable<ContainerProps["size"]>, string> = {
  default: "max-w-6xl",
  wide: "max-w-7xl",
};

export function Container({
  as: Component = "div",
  children,
  className,
  size = "wide",
  ...props
}: ContainerProps) {
  return (
    <Component className={cn("mx-auto w-full px-6", sizes[size], className)} {...props}>
      {children}
    </Component>
  );
}
