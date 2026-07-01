export interface NavItem {
  label: string;
  href: string;
}

export interface CarouselItem {
  title: string;
  image: string;
  alt: string;
}

export interface StatItem {
  value: string;
  label: string;
  accent?: "red" | "blue" | "purple";
}

export interface CoreModule {
  id: string;
  label: string;
  description: string;
  bullets: string[];
}

export interface ModuleTab {
  id: string;
  label: string;
  headline: string;
  body: string;
}

export interface FeatureItem {
  title: string;
  description: string;
}

export interface ChecklistItemData {
  title: string;
  description: string;
}

export interface Testimonial {
  quoteTitle: string;
  quote: string;
  author: string;
  role: string;
  source: string;
  date: string;
  companySize: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface FooterLink {
  label: string;
  href: string;
}

export interface FooterColumn {
  title: string;
  links: FooterLink[];
}

export interface IntegrationApp {
  name: string;
  icon: string;
  /** 1-based grid column in the 5×3 integration layout */
  col: number;
  /** 1-based grid row in the 5×3 integration layout */
  row: number;
}
