import { ASSETS } from "../../constants/assets";
import { cn } from "../../lib/cn";

interface GradientBannerProps {
  children: React.ReactNode;
  className?: string;
}

/** CTA banner wrapper with curved top and bottom edges */
export function GradientBanner({ children, className }: GradientBannerProps) {
  return (
    <div className={cn("relative gradient-cta", className)}>
      <img
        src={ASSETS.cta.curvedEdge}
        alt=""
        aria-hidden
        className="block w-full -mb-px"
        width={1440}
        height={80}
      />
      <div className="relative py-10 sm:py-12 lg:py-16">{children}</div>
      <img
        src={ASSETS.cta.curvedEdge}
        alt=""
        aria-hidden
        className="block w-full rotate-180 -mt-px"
        width={1440}
        height={80}
      />
    </div>
  );
}
