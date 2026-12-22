import { ArrowUpRight } from 'lucide-react';
import { SpecularButton } from '@/components/ui/SpecularButton';
import { ScrollReveal } from '@/components/motion/MotionPrimitives';

interface FinalCtaProps {
  eyebrow?: string;
  heading?: string;
  description?: string;
  primaryLabel?: string;
  primaryHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
}

export function FinalCta({
  eyebrow = 'Start a project',
  heading = 'Ready to make your next move your biggest?',
  description = 'Share what you are building and where growth feels stuck. We will review your site, search visibility, and ad channels together on a focused 30-minute call.',
  primaryLabel = "Let's Talk",
  primaryHref = '/contact',
  secondaryLabel = 'Explore Services',
  secondaryHref = '/services',
}: FinalCtaProps) {
  return (
    <section data-cursor="invert" className="relative overflow-hidden border-t border-rule-dark bg-[#0B0B0A] text-canvas">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-accent/15 blur-3xl"
      />
      <div className="relative mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-28">
        <ScrollReveal>
          <div className="grid items-end gap-10 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <p className="font-mono text-xs uppercase tracking-widest text-accent-bright">
                {eyebrow}
              </p>
              <h2 className="mt-4 text-balance text-3xl font-semibold tracking-tightest text-canvas sm:text-5xl lg:text-6xl">
                {heading}
              </h2>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-canvas/75 sm:text-lg">
                {description}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-4 lg:col-span-4 lg:justify-end">
              <SpecularButton href={primaryHref} variant="primary" size="lg">
                <span>{primaryLabel}</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </SpecularButton>
              <SpecularButton
                href={secondaryHref}
                variant="outline"
                size="lg"
                className="!border-canvas/25 !bg-transparent !text-canvas hover:!border-canvas/60"
              >
                <span>{secondaryLabel}</span>
              </SpecularButton>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
