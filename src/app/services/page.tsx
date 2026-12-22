import type { Metadata } from 'next';
import { ArrowUpRight, Check } from 'lucide-react';
import { SpecularButton } from '@/components/ui/SpecularButton';
import { ScrollReveal } from '@/components/motion/MotionPrimitives';
import { FinalCta } from '@/components/sections/FinalCta';
import { SERVICES } from '@/data/services';

export const metadata: Metadata = {
  title: 'Services',
  description:
    'Explore Shihaj services: Web Development, SEO, Social Media Marketing, Google Ads, and Meta Ads.',
};

export default function ServicesPage() {
  return (
    <>
      <section className="border-b border-rule bg-canvas">
        <div className="mx-auto max-w-7xl px-5 pb-14 pt-12 sm:px-8 sm:pt-16 lg:pb-20 lg:pt-20">
          <ScrollReveal>
            <p className="font-mono text-xs uppercase tracking-widest text-accent">
              Services &amp; Capabilities
            </p>
            <h1 className="mt-4 max-w-4xl text-balance text-4xl font-semibold leading-[1.06] tracking-tightest text-ink sm:text-5xl lg:text-6xl">
              Focused channels built to{' '}
              <span className="font-serif italic font-normal text-accent">
                compound together
              </span>
              .
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-ink-muted sm:text-lg">
              Partner with Shihaj on a single discipline or an integrated growth roadmap.
              Every engagement is scoped around clear deliverables, clean ownership, and
              commercial outcomes.
            </p>

            <nav aria-label="Service sections" className="mt-10 flex flex-wrap gap-2.5">
              {SERVICES.map((service) => (
                <a
                  key={service.id}
                  href={`#${service.slug}`}
                  className="inline-flex items-center gap-2 rounded-full border border-rule bg-canvas-card px-4 py-2 text-xs font-medium text-ink transition-colors hover:border-accent hover:text-accent sm:text-sm"
                >
                  <span className="font-mono text-accent">{service.index}</span>
                  <span>{service.title}</span>
                </a>
              ))}
            </nav>
          </ScrollReveal>
        </div>
      </section>

      <div className="divide-y divide-rule">
        {SERVICES.map((service, idx) => (
          <section
            key={service.id}
            id={service.slug}
            className={`scroll-mt-24 ${idx % 2 === 1 ? 'bg-canvas-card' : 'bg-canvas'}`}
          >
            <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-24">
              <ScrollReveal>
                <div className="grid gap-10 lg:grid-cols-12">
                  <div className="lg:col-span-5">
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-sm font-medium text-accent">
                        {service.index}
                      </span>
                      <span className="h-px w-8 bg-rule" aria-hidden="true" />
                      <span className="font-mono text-xs uppercase tracking-wider text-ink-subtle">
                        {service.shortTitle}
                      </span>
                    </div>
                    <h2 className="mt-4 text-3xl font-semibold tracking-editorial text-ink sm:text-4xl">
                      {service.title}
                    </h2>
                    <p className="mt-3 font-serif text-xl italic text-ink-muted">
                      {service.tagline}
                    </p>
                    <p className="mt-5 text-base leading-relaxed text-ink-muted">
                      {service.summary}
                    </p>

                    <div className="mt-8">
                      <SpecularButton
                        href={`/contact?service=${encodeURIComponent(service.title)}`}
                        variant="dark"
                        size="md"
                      >
                        <span>Discuss {service.title}</span>
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </SpecularButton>
                    </div>
                  </div>

                  <div className="grid gap-6 sm:grid-cols-2 lg:col-span-7">
                    <div className="rounded-2xl border border-rule bg-canvas p-7 transition-colors hover:border-ink/35">
                      <h3 className="font-mono text-xs uppercase tracking-widest text-accent">
                        Who It Helps
                      </h3>
                      <p className="mt-4 text-sm leading-relaxed text-ink-muted sm:text-base">
                        {service.whoItHelps}
                      </p>

                      <h3 className="mt-7 font-mono text-xs uppercase tracking-widest text-ink-subtle">
                        Core Deliverables
                      </h3>
                      <ul className="mt-3 space-y-2.5 text-sm text-ink">
                        {service.deliverables.map((item) => (
                          <li key={item} className="flex items-start gap-2.5">
                            <span
                              className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                              aria-hidden="true"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="rounded-2xl border border-rule bg-canvas-warm p-7 transition-colors hover:border-ink/35">
                      <h3 className="font-mono text-xs uppercase tracking-widest text-ink">
                        Outcomes Supported
                      </h3>
                      <ul className="mt-4 space-y-4">
                        {service.outcomes.map((outcome) => (
                          <li key={outcome} className="flex items-start gap-3">
                            <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent-soft text-accent">
                              <Check className="h-3.5 w-3.5" aria-hidden="true" />
                            </span>
                            <span className="text-sm leading-relaxed text-ink sm:text-base">
                              {outcome}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            </div>
          </section>
        ))}
      </div>

      <FinalCta
        eyebrow="Custom Scope"
        heading="Need a combined roadmap across web, search, and paid media?"
        description="Tell Shihaj what your team is prioritizing over the next two quarters. We will prepare a tailored scope for your intro call."
      />
    </>
  );
}
