import { ASSETS } from "../../constants/assets";
import { cn } from "../../lib/cn";

interface GradientBannerProps {
  children: React.ReactNode;
  className?: string;
}

/** CTA banner wrapper with curved top edge image */
export function GradientBanner({ children, className }: GradientBannerProps) {
  return (
    <div className={cn("relative gradient-cta pt-0 pb-16 sm:pb-20", className)}>
      <img
        src={ASSETS.cta.curvedEdge}
        alt=""
        aria-hidden
        className="w-full block -mb-px"
        width={1440}
        height={80}
      />
      <div className="relative px-4 lg:px-8">{children}</div>
    </div>
  );
}
