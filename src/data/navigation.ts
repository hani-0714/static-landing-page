import { SECTION_IDS } from "./site";
import type { NavItem } from "../types";

/** Header navigation links */
export const navigation: NavItem[] = [
  { label: "Product", href: `#${SECTION_IDS.product}` },
  { label: "Solutions", href: `#${SECTION_IDS.solutions}` },
  { label: "Resources", href: `#${SECTION_IDS.resources}` },
  { label: "About us", href: `#${SECTION_IDS.about}` },
  { label: "Partners", href: `#${SECTION_IDS.partners}` },
  { label: "Pricing", href: `#${SECTION_IDS.pricing}` },
];
