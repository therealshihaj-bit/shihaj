import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { HeroSection } from '@/components/home/HeroSection';
import { ServicesShowcase } from '@/components/home/ServicesShowcase';
import {
  ParallaxFrame,
  ScrollReveal,
  StaggerContainer,
  StaggerItem,
} from '@/components/motion/MotionPrimitives';
import { FinalCta } from '@/components/sections/FinalCta';
import { CONCEPT_PROJECTS, PROCESS_STEPS } from '@/data/work';
import { AGENCY_VALUES } from '@/data/team';

export const metadata: Metadata = {
  title: 'Shihaj — Digital Marketing & Web Studio',
  description:
    'Make your next move your biggest. Shihaj helps business owners and marketing teams grow online with web development, SEO, social media, Google Ads, and Meta Ads.',
};

export default function HomePage() {
  return (
    <>
      <HeroSection />

      {/* Rich Black Interactive Services Showcase (Marketing Lab-inspired) */}
      <ServicesShowcase />

      {/* Selected Work (Clearly Labeled Concept Projects) */}
      <section id="selected-work" className="scroll-mt-20 border-b border-rule bg-canvas">
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-28">
          <ScrollReveal>
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div>
                <p className="font-mono text-xs uppercase tracking-widest text-accent">
                  Selected Work
                </p>
                <h2 className="mt-3 text-balance text-3xl font-bold tracking-editorial text-ink sm:text-5xl">
                  Concept projects built for{' '}
                  <span className="font-serif italic font-normal text-accent">
                    commercial clarity.
                  </span>
                </h2>
              </div>
              <p className="max-w-md text-sm leading-relaxed text-ink-muted">
                Each concept below demonstrates how Shihaj unites web architecture,
                search intent, and paid creative into one cohesive growth system.
              </p>
            </div>
          </ScrollReveal>

          <StaggerContainer className="mt-12 grid gap-7 lg:grid-cols-3">
            {CONCEPT_PROJECTS.map((project) => (
              <StaggerItem key={project.id}>
                <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-rule bg-canvas-card transition-all duration-300 hover:-translate-y-1.5 hover:border-ink/40 hover:shadow-[0_24px_54px_-28px_rgba(10,10,10,0.22)]">
                  <ParallaxFrame className="aspect-[16/11] w-full border-b border-rule bg-canvas-warm">
                    <Image
                      src={project.image}
                      alt={project.imageAlt}
                      width={800}
                      height={550}
                      loading="lazy"
                      sizes="(max-width: 1024px) 100vw, 33vw"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </ParallaxFrame>

                  <div className="flex flex-1 flex-col justify-between p-7">
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="rounded-full bg-accent-soft px-3 py-1 font-mono text-[10px] font-medium uppercase tracking-wider text-accent">
                          {project.label}
                        </span>
                        <span className="font-mono text-[11px] text-ink-subtle">
                          {project.sector}
                        </span>
                      </div>
                      <h3 className="mt-4 text-xl font-semibold tracking-tight text-ink">
                        {project.title}
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                        {project.summary}
                      </p>
                    </div>

                    <div className="mt-6 border-t border-rule pt-4">
                      <p className="text-xs font-medium text-ink">
                        Focus:{' '}
                        <span className="font-normal text-ink-muted">
                          {project.focus}
                        </span>
                      </p>
                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {project.services.map((svc) => (
                          <span
                            key={svc}
                            className="rounded-full border border-rule bg-canvas px-2.5 py-0.5 font-mono text-[10px] text-ink-muted"
                          >
                            {svc}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </article>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Our Process (01 Discover -> 04 Optimize) */}
      <section className="border-b border-rule bg-canvas-card">
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-28">
          <ScrollReveal>
            <div className="flex flex-col justify-between gap-6 border-b border-rule pb-10 md:flex-row md:items-end">
              <div>
                <p className="font-mono text-xs uppercase tracking-widest text-accent">
                  Our Process
                </p>
                <h2 className="mt-3 text-balance text-3xl font-bold tracking-editorial text-ink sm:text-5xl">
                  Four steps from audit to momentum.
                </h2>
              </div>
              <Link
                href="/about"
                className="inline-flex w-fit items-center gap-2 text-sm font-semibold text-ink transition-colors hover:text-accent"
              >
                <span>Read our philosophy</span>
                <ArrowUpRight className="h-4 w-4 text-accent" aria-hidden="true" />
              </Link>
            </div>
          </ScrollReveal>

          <StaggerContainer className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {PROCESS_STEPS.map((item) => (
              <StaggerItem key={item.step}>
                <div className="h-full rounded-2xl border border-rule bg-canvas p-7 transition-colors hover:border-ink/40">
                  <span className="font-serif text-4xl italic text-accent">
                    {item.step}
                  </span>
                  <h3 className="mt-4 text-xl font-semibold text-ink">{item.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                    {item.description}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Our Values (Warm Sand Cards) */}
      <section className="bg-canvas">
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-24">
          <ScrollReveal>
            <p className="font-mono text-xs uppercase tracking-widest text-accent">
              Our Values
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-editorial text-ink sm:text-4xl">
              Why ambitious teams partner with Shihaj.
            </h2>
          </ScrollReveal>

          <StaggerContainer className="mt-10 grid gap-5 md:grid-cols-2">
            {AGENCY_VALUES.map((val) => (
              <StaggerItem key={val.index}>
                <div className="h-full rounded-2xl border border-rule bg-canvas-warm p-7 transition-colors hover:border-ink/40 sm:p-8">
                  <span className="font-mono text-xs font-medium text-accent">
                    {val.index}
                  </span>
                  <h3 className="mt-3 text-xl font-semibold text-ink">{val.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-ink-muted sm:text-base">
                    {val.description}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      <FinalCta />
    </>
  );
}
