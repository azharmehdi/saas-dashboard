import Link from "next/link";
import type { ButtonHTMLAttributes, ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "secondary" | "ghost";
type ButtonSize = "sm" | "md";

type ButtonBaseProps = {
  children: ReactNode;
  className?: string;
  size?: ButtonSize;
  variant?: ButtonVariant;
};

const variants: Record<ButtonVariant, string> = {
  primary: "border-teal bg-teal text-white hover:bg-teal-strong",
  secondary: "border-line bg-panel text-foreground hover:border-teal hover:text-teal",
  ghost:
    "border-transparent bg-transparent text-muted hover:bg-panel hover:text-foreground",
};

const sizes: Record<ButtonSize, string> = {
  sm: "h-9 px-3 text-sm",
  md: "h-11 px-5 text-sm",
};

function buttonClassName({
  className,
  size = "md",
  variant = "primary",
}: Pick<ButtonBaseProps, "className" | "size" | "variant">) {
  return cn(
    "inline-flex items-center justify-center rounded-md border font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-60",
    sizes[size],
    variants[variant],
    className,
  );
}

export function Button({
  className,
  children,
  size,
  type = "button",
  variant,
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & ButtonBaseProps) {
  return (
    <button
      className={buttonClassName({ className, size, variant })}
      type={type}
      {...props}
    >
      {children}
    </button>
  );
}

export function LinkButton({
  className,
  children,
  size,
  variant,
  ...props
}: ComponentProps<typeof Link> & ButtonBaseProps) {
  return (
    <Link className={buttonClassName({ className, size, variant })} {...props}>
      {children}
    </Link>
  );
}
