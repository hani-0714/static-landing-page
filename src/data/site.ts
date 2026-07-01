/** Site metadata and section ID registry for nav scroll targets */
export const SITE = {
  name: "Mega HCM",
  title: "Mega HCM — The business software to manage your whole team",
  description:
    "Time, talent, finance, and payroll processes unified and automated. Mega HCM helps you manage your whole team.",
  ogImage: "/assets/mockups/dashboard-main.png",
} as const;

export const SECTION_IDS = {
  product: "product",
  solutions: "solutions",
  resources: "resources",
  about: "about",
  partners: "partners",
  pricing: "pricing",
  cta: "cta",
  testimonials: "testimonials",
} as const;

export type SectionId = (typeof SECTION_IDS)[keyof typeof SECTION_IDS];

/** Scroll to a section by ID */
export function scrollToSection(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
}
