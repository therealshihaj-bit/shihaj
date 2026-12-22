import type { Metadata } from 'next';
import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';
import { SpecularButton } from '@/components/ui/SpecularButton';
import {
  ParallaxFrame,
  ScrollReveal,
  StaggerContainer,
  StaggerItem,
} from '@/components/motion/MotionPrimitives';
import { FinalCta } from '@/components/sections/FinalCta';
import { AGENCY_VALUES } from '@/data/team';

export const metadata: Metadata = {
  title: 'About',
  description:
    'Meet Shihaj—digital marketing partner helping businesses grow online through thoughtful strategy, web engineering, SEO, and paid media.',
};

export default function AboutPage() {
  return (
    <>
      <section className="border-b border-rule bg-canvas">
        <div className="mx-auto max-w-7xl px-5 pb-16 pt-12 sm:px-8 sm:pt-16 lg:pb-24 lg:pt-20">
          <ScrollReveal>
            <p className="font-mono text-xs uppercase tracking-widest text-accent">
              About Shihaj
            </p>
            <h1 className="mt-4 max-w-4xl text-balance text-4xl font-semibold leading-[1.06] tracking-tightest text-ink sm:text-5xl lg:text-6xl">
              Built to connect{' '}
              <span className="font-serif italic font-normal text-accent">
                sharp strategy
              </span>{' '}
              with disciplined execution.
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-ink-muted sm:text-lg">
              Shihaj is a digital marketing studio built for business owners and
              marketing teams who want one cohesive growth partner—not disconnected
              vendors working in silos.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Personal Introduction & Philosophy */}
      <section className="border-b border-rule bg-[#0B0B0A] text-canvas">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-24">
          <ScrollReveal>
            <div className="grid items-center gap-10 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <div className="overflow-hidden rounded-2xl border border-rule-dark bg-[#070706]">
                  <Image
                    src="/images/founder-portrait.webp"
                    alt="Shihaj, digital marketing strategist and founder"
                    width={720}
                    height={900}
                    priority
                    sizes="(max-width: 1024px) 100vw, 38vw"
                    className="aspect-[4/5] w-full object-cover object-top"
                  />
                </div>
              </div>

              <div className="lg:col-span-7">
                <span className="font-mono text-xs uppercase tracking-widest text-accent-bright">
                  Personal Introduction
                </span>
                <h2 className="mt-4 text-balance text-3xl font-semibold tracking-editorial text-canvas sm:text-4xl">
                  Hi, I&apos;m Shihaj. I help brands turn attention into durable growth.
                </h2>
                <div className="mt-6 space-y-4 text-base leading-relaxed text-canvas/80">
                  <p>
                    Too many growing businesses invest in paid ads before their website
                    can convert, or launch a new site without a plan to attract
                    high-intent search and social demand.
                  </p>
                  <p>
                    My work brings web development, technical SEO, social media, Google
                    Ads, and Meta Ads into one aligned system—so every click, page, and
                    campaign reinforces the next.
                  </p>
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <SpecularButton href="/contact" variant="primary" size="lg">
                    <span>Start a Project</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </SpecularButton>
                  <SpecularButton
                    href="/services"
                    variant="outline"
                    size="lg"
                    className="!border-canvas/25 !bg-transparent !text-canvas hover:!border-canvas/60"
                  >
                    <span>Explore Services</span>
                  </SpecularButton>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Studio Story & Working Approach */}
      <section className="border-b border-rule bg-canvas-card">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-24">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <ScrollReveal className="lg:col-span-6">
              <ParallaxFrame className="rounded-2xl border border-rule bg-canvas-warm">
                <Image
                  src="/images/team-workshop.jpg"
                  alt="Digital strategists collaborating around a sunlit oak table in a modern studio"
                  width={1080}
                  height={810}
                  loading="lazy"
                  sizes="(max-width: 1024px) 100vw, 48vw"
                  className="aspect-[4/3] w-full object-cover"
                />
              </ParallaxFrame>
            </ScrollReveal>

            <ScrollReveal delay={0.08} className="lg:col-span-6">
              <p className="font-mono text-xs uppercase tracking-widest text-accent">
                Philosophy &amp; Approach
              </p>
              <h2 className="mt-3 text-3xl font-semibold tracking-editorial text-ink sm:text-4xl">
                Fewer layers. Faster shipping. Honest measurement.
              </h2>
              <div className="mt-6 space-y-4 text-base leading-relaxed text-ink-muted">
                <p>
                  Most marketing bottlenecks are structural. A Google Ads campaign cannot
                  outperform a slow landing page, and an SEO program cannot compound on
                  cluttered site architecture.
                </p>
                <p>
                  By keeping strategy, web engineering, and paid creative closely
                  connected, we identify the real constraint quickly and ship focused
                  improvements that move the needle.
                </p>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-canvas">
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-24">
          <ScrollReveal>
            <p className="font-mono text-xs uppercase tracking-widest text-accent">
              Operating Principles
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-editorial text-ink sm:text-4xl">
              What working with Shihaj feels like.
            </h2>
          </ScrollReveal>

          <StaggerContainer className="mt-12 grid gap-6 md:grid-cols-2">
            {AGENCY_VALUES.map((val) => (
              <StaggerItem key={val.index}>
                <div className="h-full rounded-2xl border border-rule bg-canvas-card p-8 transition-colors hover:border-ink/40">
                  <span className="font-mono text-xs font-medium text-accent">
                    {val.index}
                  </span>
                  <h3 className="mt-4 text-xl font-semibold text-ink">{val.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink-muted sm:text-base">
                    {val.description}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      <FinalCta
        eyebrow="Work with Shihaj"
        heading="Looking for a hands-on digital marketing partner?"
      />
    </>
  );
}
