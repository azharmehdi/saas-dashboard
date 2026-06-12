import type { InputHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

type TextInputProps = InputHTMLAttributes<HTMLInputElement> & {
  hint?: string;
  label: string;
};

export function TextInput({ className, hint, id, label, ...props }: TextInputProps) {
  const inputId = id ?? label.toLowerCase().replace(/\s+/g, "-");

  return (
    <label className="grid gap-2 text-sm font-medium text-foreground" htmlFor={inputId}>
      <span>{label}</span>
      <input
        className={cn(
          "h-11 rounded-md border border-line bg-panel px-3 text-sm text-foreground shadow-sm transition placeholder:text-muted/70 focus:border-teal focus:outline-2 focus:outline-offset-2 focus:outline-teal",
          className,
        )}
        id={inputId}
        {...props}
      />
      {hint ? <span className="text-xs font-normal text-muted">{hint}</span> : null}
    </label>
  );
}
