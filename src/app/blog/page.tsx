import type { Metadata } from 'next';
import { BlogListClient } from '@/components/blog/BlogListClient';
import { ScrollReveal } from '@/components/motion/MotionPrimitives';
import { FinalCta } from '@/components/sections/FinalCta';
import { BLOG_POSTS } from '@/data/blog';

export const metadata: Metadata = {
  title: 'Blog & Insights',
  description:
    'Practical essays on web engineering, technical SEO, paid search, and Meta creative strategy from Shihaj.',
};

export default function BlogPage() {
  return (
    <>
      <section className="border-b border-rule bg-canvas">
        <div className="mx-auto max-w-7xl px-5 pb-14 pt-12 sm:px-8 sm:pt-16 lg:pb-20 lg:pt-20">
          <ScrollReveal>
            <p className="font-mono text-xs uppercase tracking-widest text-accent">
              Editorial &amp; Field Notes
            </p>
            <h1 className="mt-4 max-w-4xl text-balance text-4xl font-semibold leading-[1.06] tracking-tightest text-ink sm:text-5xl lg:text-6xl">
              Notes on{' '}
              <span className="font-serif italic font-normal text-accent">
                durable growth
              </span>
              , web performance, and paid acquisition.
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-ink-muted sm:text-lg">
              Practical frameworks and field notes from Shihaj on building faster
              websites, capturing commercial search intent, and running disciplined ad
              campaigns.
            </p>
          </ScrollReveal>
        </div>
      </section>

      <section className="bg-canvas">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-20">
          <BlogListClient posts={BLOG_POSTS} />
        </div>
      </section>

      <FinalCta
        eyebrow="Apply these frameworks"
        heading="Want a second set of eyes on your current site or ad account?"
      />
    </>
  );
}
