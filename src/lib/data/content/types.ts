import type { Component } from 'svelte';

export type ServiceSlug = 'cybersecurity' | 'software-development';
export type ProjectSlug = 'bookbridge' | 'sendeur' | 'eventra';

export type ServiceItem = {
  /** URL segment of the service page (`/services/{slug}`); identical in every language. */
  slug: ServiceSlug;
  icon: Component;
  title: string;
  description: string;
  points: string[];
  tags: string[];
};

export type Screenshot = {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption: string;
};

export type ImageAsset = { src: string; width: number; height: number };

export type ExternalLink = {
  text: string;
  href: string;
  /** Store badge shown in place of the text; `text` becomes its alt text. */
  badge?: ImageAsset;
};

export type Project = {
  /** URL segment of the project page (`/work/{slug}`); identical in every language. */
  slug: ProjectSlug;
  title: string;
  tagline: string;
  description: string;
  statusBadge: string;
  isLive: boolean;
  tags: string[];
  /** Awards or press, shown as badges on the card. */
  highlights?: string[];
  screenshot?: Screenshot;
  link?: ExternalLink;
};

export type ProjectSection = {
  heading: string;
  subtitle: string;
  projects: Project[];
  /** Client work that can't be shown (NDA), summarised as a count. */
  confidential?: { count: string; title: string; text: string; link: { text: string; href: string } };
};

export type ServiceOption = 'security' | 'software' | 'care' | 'general';

export type TeamMember = {
  name: string;
  role: string;
  isFounder?: boolean;
  description: string;
  certifications?: string;
  initials: string;
  tags: string[];
  image?: string;
  profiles: {
    linkedin: string;
    github?: string;
    medium?: string;
  };
};

export type TitledText = { title: string; text: string };
export type FaqItem = { q: string; a: string };
export type ProjectMetric = { value: string; label: string };
export type ProjectChallenge = {
  heading: string;
  summary: string;
  approaches: TitledText[];
};

export type ProcessStep = {
  number: string;
  title: string;
  text: string;
  isGate?: boolean;
};

export type EngagementModel = {
  id: 'security' | 'software' | 'care';
  badge: string;
  title: string;
  timeline: string;
  description: string;
  deliverables: string[];
  ctaLabel: string;
  whatsappMessage: string;
};

/** Long-form content for a service page (`/services/{slug}`). */
export type ServiceDetail = {
  seoTitle: string;
  seoDescription: string;
  h1: string;
  lead: string;
  /** Pre-selects the service in the consultation form. */
  formService: ServiceOption;
  includes: { heading: string; items: TitledText[] };
  process: { heading: string; steps: TitledText[] };
  audience: { heading: string; items: string[] };
  stack?: { heading: string; items: string[] };
  faq: FaqItem[];
};

/** Long-form content for a project page (`/work/{slug}`). */
export type ProjectDetail = {
  seoTitle: string;
  seoDescription: string;
  /** Who the project is for: an owned product or a client project. */
  kind: 'product' | 'client';
  metrics: ProjectMetric[];
  story?: { heading: string; paragraphs: string[] };
  challenge: ProjectChallenge;
  features: { heading: string; items: TitledText[] };
  build: { heading: string; items: string[] };
  links?: ExternalLink[];
};

/** Everything the dedicated service and project pages need, per language. */
export type DetailContent = {
  ui: {
    home: string;
    services: string;
    work: string;
    products: string;
    learnMore: string;
    readCaseStudy: string;
    bookConsultation: string;
    otherServices: string;
    faqHeading: string;
    recognitionHeading: string;
    ownedProduct: string;
    clientProject: string;
    caseStudies: string;
    moreWork: string;
  };
  services: Record<ServiceSlug, ServiceDetail>;
  projects: Record<ProjectSlug, ProjectDetail>;
  /** Shown by `src/routes/+error.svelte` for missing pages (404) and unexpected errors. */
  errorPage: {
    eyebrow: string;
    notFoundTitle: string;
    notFoundLead: string;
    errorTitle: string;
    errorLead: string;
    backHome: string;
  };
};
