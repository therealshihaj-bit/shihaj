export interface BlogPost {
  slug: string;
  title: string;
  category: 'Web & CRO' | 'SEO' | 'Paid Media' | 'Strategy';
  date: string;
  publishedAt: string;
  readingTime: string;
  author: string;
  authorRole: string;
  coverImage: string;
  coverAlt: string;
  excerpt: string;
  content: string[];
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: 'why-paid-ads-fail-on-slow-landing-pages',
    title: 'Why Paid Ads Fail Before the First Scroll: Fixing the Landing Page Tax',
    category: 'Web & CRO',
    date: 'November 18, 2026',
    publishedAt: '2026-11-18',
    readingTime: '5 min read',
    author: 'Shihaj',
    authorRole: 'Founder & Digital Strategist',
    coverImage: '/images/blog-analytics.jpg',
    coverAlt:
      'Minimalist notebook, black fountain pen, and tablet on a sunlit off-white desk with burnt-orange bookmark',
    excerpt:
      'Increasing ad spend rarely fixes a leaky landing experience. Here is how page speed, message match, and form friction quietly inflate acquisition costs.',
    content: [
      'Most marketing teams treat paid media and web development as two separate budgets. One side optimizes Google Ads or Meta creative for lower click costs, while the destination page sits on a heavy template that takes several seconds to become interactive on mobile.',
      'That gap acts as a hidden tax on every click. When a prospect taps an ad and waits for layout shifts, oversized scripts, or generic headlines that do not mirror the ad they just clicked, attention drops before your value proposition is ever read.',
      'Before raising bids or testing ten new ad angles, audit three fundamentals on your primary landing pages: first-screen message match, mobile load speed, and the number of decisions required to book a call.',
      'Moving high-traffic campaign pages onto clean, statically optimized Next.js routes with focused conversion copy gives every paid channel a stronger foundation to perform.',
    ],
  },
  {
    slug: 'commercial-seo-beyond-blog-volume',
    title: 'Commercial SEO Without the Content Treadmill: Prioritizing Buyer-Intent Pages',
    category: 'SEO',
    date: 'November 4, 2026',
    publishedAt: '2026-11-04',
    readingTime: '6 min read',
    author: 'Shihaj',
    authorRole: 'Founder & Digital Strategist',
    coverImage: '/images/case-study-commerce.jpg',
    coverAlt:
      'Overhead view of a matte black monitor and tablet displaying clean geometric UI blocks',
    excerpt:
      'Publishing generic glossary posts every week rarely moves pipeline. A practical framework for structuring service, comparison, and solution pages.',
    content: [
      'For years, the standard SEO playbook told businesses to publish high-volume top-of-funnel articles and hope some percentage of readers eventually inquired. In practice, that approach often attracts non-buyers while core service pages remain thin.',
      'A sustainable organic strategy starts from the bottom of the funnel and works outward. Buyers who are ready to shortlist a partner search for specific capabilities, clear fit, and credible proof of thinking.',
      'Begin by mapping each core service to its own dedicated, technically sound URL—with clear semantic headings, concise answers to buyer objections, and clean internal links.',
      'Once your commercial foundation is indexed and clear, editorial articles can focus on genuine expertise: sharing practical frameworks and operational lessons that prospects actually value.',
    ],
  },
  {
    slug: 'meta-ads-creative-testing-framework',
    title: 'A Disciplined Creative Testing Cadence for Meta Ads',
    category: 'Paid Media',
    date: 'October 21, 2026',
    publishedAt: '2026-10-21',
    readingTime: '4 min read',
    author: 'Shihaj',
    authorRole: 'Founder & Digital Strategist',
    coverImage: '/images/concept-brand.jpg',
    coverAlt:
      'Tactile brand identity cards and matte black smartphone on a warm off-white stone surface',
    excerpt:
      'Targeting alone no longer wins on Meta. How to structure modular static and video tests so your creative learns faster without fragmenting budget.',
    content: [
      'As Meta’s delivery systems have automated much of audience targeting, creative has become your primary lever for reaching the right buyer efficiently. Yet many accounts still launch isolated, one-off ads with no clear hypothesis.',
      'Instead of testing twenty random visuals at once, organize creative sprints around three distinct angles: problem-aware hooks, clear product or service demonstrations, and objection-handling offers.',
      'Keep your account structure consolidated so winning ads gather conversion signal quickly, and pair browser-side tracking with a verified Conversions API setup so optimization models receive clean post-click feedback.',
      'When creative testing is treated as an ongoing editorial discipline rather than an emergency fix, ad fatigue drops and acquisition becomes far more consistent.',
    ],
  },
  {
    slug: 'aligning-marketing-and-sales-reporting',
    title: 'Closing the Loop: Connecting Ad Platforms to Real Pipeline Conversations',
    category: 'Strategy',
    date: 'October 6, 2026',
    publishedAt: '2026-10-06',
    readingTime: '5 min read',
    author: 'Shihaj',
    authorRole: 'Founder & Digital Strategist',
    coverImage: '/images/hero-studio.jpg',
    coverAlt:
      'Minimalist creative studio desk with matte black laptop and burnt-orange notebook',
    excerpt:
      'Cost per lead means little if half of those leads never qualify. Practical steps for aligning CRM feedback with your weekly marketing review.',
    content: [
      'One of the fastest ways to erode trust between business owners and marketing teams is reporting celebratory click counts while the sales calendar stays empty of qualified conversations.',
      'Healthy reporting tracks two layers side by side: leading indicators (click-through rate, landing page conversion, cost per inquiry) and commercial indicators (qualified conversation rate and pipeline fit).',
      'Even a lightweight CRM tag—marking every inbound inquiry as Qualified, Nurture, or Poor Fit within 48 hours—gives your paid search and paid social campaigns the feedback loop needed to refine keywords and messaging.',
      'Clarity beats complexity. A concise weekly scorecard that both marketing and leadership trust is worth more than a sprawling dashboard nobody reads.',
    ],
  },
];
