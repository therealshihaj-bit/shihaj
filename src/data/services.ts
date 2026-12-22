export interface ServiceItem {
  id: string;
  index: string;
  slug: string;
  title: string;
  shortTitle: string;
  tagline: string;
  summary: string;
  whoItHelps: string;
  outcomes: string[];
  deliverables: string[];
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'web-development',
    index: '01',
    slug: 'web-development',
    title: 'Web Development',
    shortTitle: 'Web Engineering',
    tagline: 'Fast, conversion-ready websites engineered for clarity and speed.',
    summary:
      'We design and build custom marketing websites, landing systems, and headless storefronts using modern frameworks like Next.js and TypeScript—eliminating bloated templates that slow down buyers and paid campaigns.',
    whoItHelps:
      'Growing B2B companies, service firms, and consumer brands whose current site feels dated, loads slowly on mobile, or fails to convert qualified traffic into booked calls.',
    outcomes: [
      'Sub-second page transitions and stronger Core Web Vitals scores',
      'Clearer buyer journeys from landing page to consultation or checkout',
      'Maintainable component systems your internal team can update with confidence',
    ],
    deliverables: [
      'UX architecture & conversion copywriting',
      'Custom Next.js & TypeScript front-end engineering',
      'CMS integration, analytics events & accessibility QA',
    ],
  },
  {
    id: 'seo',
    index: '02',
    slug: 'seo',
    title: 'Search Engine Optimization',
    shortTitle: 'Technical & Content SEO',
    tagline: 'Compounding organic visibility built on technical health and buyer intent.',
    summary:
      'Rather than chasing empty traffic volume, we pair clean technical site architecture with authoritative, search-led content that captures prospects actively comparing solutions.',
    whoItHelps:
      'Marketing teams tired of over-relying on paid channels and business owners who want their website to rank for high-intent commercial and local searches.',
    outcomes: [
      'Healthier crawlability, indexation, and structured schema markup',
      'Higher rankings on bottom-of-funnel category and comparison terms',
      'Content roadmaps tied directly to sales questions and pipeline stages',
    ],
    deliverables: [
      'Technical SEO audit & Core Web Vitals remediation',
      'Commercial keyword & competitor gap mapping',
      'Editorial content briefs, on-page optimization & quarterly reporting',
    ],
  },
  {
    id: 'social-media',
    index: '03',
    slug: 'social-media',
    title: 'Social Media Marketing',
    shortTitle: 'Organic Social & Brand',
    tagline: 'Consistent editorial presence that builds authority before the sales call.',
    summary:
      'We turn your leadership insights, customer wins, and product perspective into a cohesive social cadence across LinkedIn, Instagram, and short-form video—without generic filler posts.',
    whoItHelps:
      'Founders, B2B leadership teams, and consumer brands that need a credible, recognizable voice where their buyers already spend time.',
    outcomes: [
      'Stronger brand recall and warmer inbound conversations',
      'Cohesive visual and editorial standards across every channel',
      'Repeatable content production workflows that respect your team’s calendar',
    ],
    deliverables: [
      'Channel positioning & monthly editorial calendar',
      'Executive LinkedIn ghostwriting & visual templates',
      'Community management guidelines & audience growth reporting',
    ],
  },
  {
    id: 'google-ads',
    index: '04',
    slug: 'google-ads',
    title: 'Google Ads',
    shortTitle: 'Paid Search & Shopping',
    tagline: 'High-intent search capture with disciplined budget allocation.',
    summary:
      'We structure Search, Performance Max, and remarketing campaigns around actual margin and lead quality—pairing tight keyword hygiene with dedicated landing pages.',
    whoItHelps:
      'Businesses with proven product-market fit looking to capture active demand cleanly while cutting wasted spend on broad, low-intent clicks.',
    outcomes: [
      'Cleaner cost-per-qualified-lead through negative keyword rigor',
      'Accurate conversion tracking connected to CRM or revenue events',
      'Aligned ad copy and landing page messaging that lifts Quality Score',
    ],
    deliverables: [
      'Account restructure & conversion tracking audit',
      'Search, Shopping & retargeting campaign management',
      'Landing page split testing & bi-weekly spend optimization',
    ],
  },
  {
    id: 'meta-ads',
    index: '05',
    slug: 'meta-ads',
    title: 'Meta Ads',
    shortTitle: 'Paid Social & Creative',
    tagline: 'Creative-first paid social designed to stop the scroll and qualify buyers.',
    summary:
      'Modern Meta performance is won in the creative. We combine sharp positioning, modular video and static ad testing, and clean CAPI tracking to reach new audiences profitably.',
    whoItHelps:
      'Ecommerce brands, multi-location services, and B2B teams launching new offers that need scalable demand generation beyond search.',
    outcomes: [
      'Systematic creative testing that prevents ad fatigue',
      'Clearer signal from server-side Conversions API (CAPI) setup',
      'Balanced prospecting and retargeting funnels matched to your sales cycle',
    ],
    deliverables: [
      'Creative strategy, ad scripting & static/motion design',
      'Meta Pixel + Conversions API event configuration',
      'Structured audience testing & weekly performance debriefs',
    ],
  },
];
