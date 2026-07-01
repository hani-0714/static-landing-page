import { Check } from "lucide-react";
import { cn } from "../../lib/cn";

interface RoleBadgeProps {
  label: string;
  className?: string;
}

/** Pill badge with green checkmark for roles section */
export function RoleBadge({ label, className }: RoleBadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-medium text-navy shadow-[var(--shadow-soft)]",
        className,
      )}
    >
      <span className="flex h-5 w-5 items-center justify-center rounded bg-success text-white">
        <Check className="h-3 w-3" strokeWidth={3} aria-hidden />
      </span>
      {label}
    </span>
  );
}
