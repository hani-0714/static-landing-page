import type { FooterColumn } from "../types";

/** Footer link columns and copy */
export const footerContent = {
  taglineHighlight: "A semper lectus dignissim risus nulla posuere.",
  taglineRest:
    "Sem lorem tempor mauris senectus sed interdum sapien consectetur a. Malesuada eu nisl orci imperdiet.",
  ctaCards: [
    { title: "Book a free demo", href: "#cta" },
    { title: "Tour the platform", href: "#product" },
  ],
};

export const footerColumns: FooterColumn[] = [
  {
    title: "Product",
    links: [
      { label: "Features", href: "#" },
      { label: "Integrations", href: "#" },
      { label: "Mega HCM API", href: "#" },
      { label: "Solutions", href: "#" },
      { label: "Pricing", href: "#" },
      { label: "Log In", href: "#" },
      { label: "Try Mega HCM for free", href: "#" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "What is Mega HCM?", href: "#" },
      { label: "Our team", href: "#" },
      { label: "Customers", href: "#" },
      { label: "Work with us", href: "#" },
      { label: "Partners", href: "#" },
      { label: "Mega HCM Labs", href: "#" },
      { label: "Sitemap", href: "#" },
    ],
  },
  {
    title: "Support",
    links: [
      { label: "Contact", href: "#" },
      { label: "Help Center", href: "#" },
      { label: "Privacy", href: "#" },
      { label: "Security", href: "#" },
      { label: "Terms & Conditions", href: "#" },
      { label: "Cookies", href: "#" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Blog", href: "#" },
      { label: "Templates", href: "#" },
      { label: "Podcasts", href: "#" },
      { label: "Webinars", href: "#" },
      { label: "eBook", href: "#" },
    ],
  },
];
