import { cn } from "../../lib/cn";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
  children: React.ReactNode;
}

/** Primary action button with pill and outline variants */
export function Button({
  variant = "primary",
  size = "md",
  className,
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      className={cn(
        "inline-flex items-center justify-center rounded-full font-semibold transition-all",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary",
        size === "sm" && "px-4 py-2 text-sm",
        size === "md" && "px-6 py-2.5 text-sm",
        size === "lg" && "px-8 py-3 text-base",
        variant === "primary" &&
          "bg-primary text-white hover:bg-[#0080e6] shadow-sm",
        variant === "outline" &&
          "border-2 border-primary text-primary bg-transparent hover:bg-primary/5",
        variant === "ghost" && "text-body hover:text-navy",
        className,
      )}
      {...props}
    >
      {children}
    </button>
  );
}
