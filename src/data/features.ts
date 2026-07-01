import type { ChecklistItemData, FeatureItem } from "../types";

const lorem =
  "A semper lectus dignissim risus nulla posuere. Sem lorem tempor mauris senectus sed interdum sapien consectetur a.";

/** Feature highlights, hub-spoke, split section content */
export const featureHighlightCards: FeatureItem[] = [
  { title: "Malesuada eu nislorci", description: lorem },
  { title: "Sem gravida tincidunt", description: lorem },
  { title: "Risus nulla posuere", description: lorem },
];

export const featureHighlightBottom = {
  headline: "Sem gravida tincidunt scelerisque sedipsum",
  body: lorem,
};

export const hubSpokeContent = {
  headline: "Sem gravida tincidunt scelerisque sedipsum",
  body: lorem,
};

export const hubFeatures: FeatureItem[] = [
  { title: "Payroll", description: lorem },
  { title: "Human Resources", description: lorem },
  { title: "Onboarding", description: lorem },
  { title: "Time Tracking", description: lorem },
  { title: "Reporting", description: lorem },
  { title: "Mobile App", description: lorem },
  { title: "Dedicated Support", description: lorem },
];

export const featureSplitContent = {
  headline: "Cursus turpis accumsan, A semper lectus vitae",
  body: lorem,
};

export const featureSplitChecklist: ChecklistItemData[] = [
  {
    title: "Arisus nulla posuere",
    description: "A semper lectus dignissim risus nulla posuere. Sem lorem",
  },
  {
    title: "Sem gravida tincidunt",
    description: "A semper lectus dignissim risus nulla posuere. Sem lorem",
  },
  {
    title: "Malesuada eu nisl",
    description: "A semper lectus dignissim risus nulla posuere. Sem lorem",
  },
  {
    title: "Consectetur a sapien",
    description: "A semper lectus dignissim risus nulla posuere. Sem lorem",
  },
];

export const mobileShowcaseContent = {
  headline: "Cursus turpis accumsan, A semper lectus vitae",
  paragraphs: [lorem, lorem],
};

export const logoGridContent = {
  headline: "Emper lectus dignissim risus nulla posuere.",
  body: lorem,
};

export const ctaBannerContent = {
  headline: "Emper lectus dignissim risus nulla posuere.",
  subtext:
    "Request a free demo of Mega HCM to show you how to transform all your processes.",
};

export const faqSectionContent = {
  headline: "Emper lectus dignissim risus nulla posuere.",
  body: lorem,
};
