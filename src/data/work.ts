export interface ConceptProject {
  id: string;
  label: 'Concept Project';
  title: string;
  sector: string;
  services: string[];
  summary: string;
  focus: string;
  image: string;
  imageAlt: string;
}

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
}

export const CONCEPT_PROJECTS: ConceptProject[] = [
  {
    id: 'veloce-cloud-platform',
    label: 'Concept Project',
    title: 'Veloce Cloud — B2B Demand & Web Rebuild',
    sector: 'B2B SaaS & Infrastructure',
    services: ['Web Development', 'Technical SEO', 'Google Ads'],
    summary:
      'A conversion-focused Next.js marketing architecture paired with bottom-of-funnel search pages and structured paid search capture for enterprise engineering teams.',
    focus: 'Speed-first landing architecture & commercial search intent',
    image: '/images/concept-fintech.jpg',
    imageAlt:
      'Matte black laptop displaying a dark geometric web interface with subtle burnt-orange lighting on stone',
  },
  {
    id: 'solstice-roastery',
    label: 'Concept Project',
    title: 'Solstice Roastery — Subscription Growth Engine',
    sector: 'Specialty Consumer',
    services: ['Meta Ads', 'Social Media', 'Web Development'],
    summary:
      'An editorial product storytelling system uniting modular Meta creative sprints, organic social cadence, and a streamlined mobile subscription flow.',
    focus: 'Creative-led paid social & frictionless mobile checkout',
    image: '/images/concept-brand.jpg',
    imageAlt:
      'Minimalist brand identity cards and matte black smartphone on a warm off-white travertine surface',
  },
  {
    id: 'atelier-north-commerce',
    label: 'Concept Project',
    title: 'Atelier North — Omnichannel Launch System',
    sector: 'Modern Retail & Design',
    services: ['SEO', 'Google Ads', 'Meta Ads'],
    summary:
      'Full-funnel launch blueprint combining category-level search visibility, Shopping feed hygiene, and retargeting creative tailored to high-consideration buyers.',
    focus: 'Coordinated search and paid social demand capture',
    image: '/images/case-study-commerce.jpg',
    imageAlt:
      'Overhead architectural studio view of a matte black monitor and tablet with clean geometric UI blocks',
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: '01',
    title: 'Discover',
    description:
      'We audit your website, analytics tracking, search footprint, and ad accounts to isolate where qualified demand is slipping away.',
  },
  {
    step: '02',
    title: 'Strategize',
    description:
      'We map conversion-focused page architecture, messaging hierarchies, and channel priorities around your buyer journey.',
  },
  {
    step: '03',
    title: 'Execute',
    description:
      'We launch fast web experiences, technical SEO foundations, Google Ads, Meta creative sprints, and editorial social rhythms.',
  },
  {
    step: '04',
    title: 'Optimize',
    description:
      'Weekly reviews tie channel decisions back to lead quality and real business conversations—refining creative and spend without guesswork.',
  },
];
