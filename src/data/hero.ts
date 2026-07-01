import { ASSETS } from "../constants/assets";
import type { CarouselItem } from "../types";

/** Hero section content */
export const heroContent = {
  headline: "The business software to manage your whole team",
  subtext:
    "Time, talent, finance, and payroll processes unified and automated.",
  aiBadge:
    "AI handles the paperwork, you handle the people.",
  carousel: [
    {
      title: "Live Coaching",
      image: ASSETS.hero.liveCoaching,
      alt: "Live coaching video call interface",
    },
    {
      title: "Smart Hiring",
      image: ASSETS.hero.smartHiring,
      alt: "Smart hiring candidate matching",
    },
    {
      title: "Scheduling",
      image: ASSETS.hero.scheduling,
      alt: "Employee scheduling calendar",
    },
  ] satisfies CarouselItem[],
};
