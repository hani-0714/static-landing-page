import { Building2, Globe, Users } from "lucide-react";
import { cn } from "../../lib/cn";
import { parseStatValue, useCountUp } from "../../hooks/useCountUp";

interface StatCardProps {
  value: string;
  label: string;
  accent?: "red" | "blue" | "purple";
  variant?: "border" | "plain";
  className?: string;
}

const accentColors = {
  red: "text-stat-red",
  blue: "text-primary",
  purple: "text-stat-purple",
};

const accentIcons = {
  red: Building2,
  blue: Globe,
  purple: Users,
};

/** Metric card with optional animated counter */
export function StatCard({
  value,
  label,
  accent,
  variant = "plain",
  className,
}: StatCardProps) {
  const parsed = parseStatValue(value);
  const { ref, display } = useCountUp(
    parsed.num,
    parsed.suffix,
    2000,
    parsed.decimals,
  );
  const Icon = accent ? accentIcons[accent] : null;

  return (
    <div
      className={cn(
        "rounded-2xl p-6 text-center",
        variant === "border" && "border border-primary/30 bg-white",
        className,
      )}
    >
      {Icon && accent && (
        <Icon
          className={cn("mx-auto mb-3 h-8 w-8", accentColors[accent])}
          strokeWidth={1.5}
          aria-hidden
        />
      )}
      <p
        ref={ref as React.RefObject<HTMLParagraphElement>}
        className="text-3xl sm:text-4xl font-bold text-primary tabular-nums"
      >
        {display}
      </p>
      <p className="mt-1 text-sm text-body">{label}</p>
    </div>
  );
}
