import { cn } from "../../lib/cn";

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  className?: string;
}

/** Reusable section H2 + optional subtext */
export function SectionHeading({
  title,
  subtitle,
  align = "center",
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        align === "center" && "text-center mx-auto max-w-3xl",
        align === "left" && "text-left",
        className,
      )}
    >
      <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-navy tracking-tight">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-4 text-body text-base sm:text-lg leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  );
}
