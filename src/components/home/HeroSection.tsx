'use client';

import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { SpecularButton } from '@/components/ui/SpecularButton';
import { RotatingPhrase, ScrollReveal } from '@/components/motion/MotionPrimitives';

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const HERO_PILLARS = [
  {
    title: 'Web & CRO',
    subtitle: 'Conversion-focused builds',
  },
  {
    title: 'SEO & Search',
    subtitle: 'High-intent organic capture',
  },
  {
    title: 'Paid Media',
    subtitle: 'Google & Meta acquisition',
  },
];

const HERO_BADGES = [
  'Clarity in positioning',
  'Performance-Driven Marketing',
  'Web & Search',
  'Growth Systems',
];

const TICKER_ITEMS = [
  'WEB DEVELOPMENT',
  'SEO & GROWTH',
  'SOCIAL MEDIA',
  'GOOGLE ADS',
  'META ADS',
  'BRAND STRATEGY',
];

const ROTATING_FOCUS = [
  'thoughtful strategy,',
  'fast web engineering,',
  'commercial SEO,',
  'disciplined paid media,',
] as const;

export function HeroSection() {
  return (
    <>
      {/* 1. Reference Top Band: Giant Gradient Wordmark + Micro Labels */}
      <section className="overflow-hidden bg-canvas pt-6 sm:pt-8">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: EASE }}
            className="flex items-center justify-between font-mono text-[11px] font-medium uppercase tracking-widest text-ink"
          >
            <span>&copy;2026</span>
            <span>DIGITAL GROWTH STUDIO</span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.05, ease: EASE }}
            className="mt-2 select-none pb-2 sm:pb-4"
          >
            <div
              aria-hidden="true"
              className="w-full text-center font-bold uppercase leading-[0.84] tracking-[-0.055em] text-transparent bg-clip-text"
              style={{
                fontSize: 'clamp(4.4rem, 19.5vw, 17.5rem)',
                backgroundImage:
                  'linear-gradient(102deg, #0A0A0A 0%, #D4300E 22%, #FF5A1F 40%, #0A0A0A 56%, #E84A10 76%, #0A0A0A 100%)',
              }}
            >
              SHIHAJ
            </div>
            <h1 className="sr-only">
              Shihaj — Make your next move your biggest.
            </h1>
          </motion.div>
        </div>

        {/* 2. Full-Bleed Dramatic Orange & Black Portrait Hero Banner */}
        <div
          data-cursor="invert"
          className="relative overflow-hidden border-t border-b-4 border-t-rule-dark border-b-accent-bright text-canvas"
          style={{
            background:
              'radial-gradient(circle at 50% 45%, #FF5A1F 0%, #E84A10 38%, #8F2205 72%, #240701 100%)',
          }}
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-accent-bright/45 via-accent/15 to-transparent"
          />
          <div className="relative mx-auto flex min-h-[540px] max-w-7xl flex-col justify-between px-5 py-8 sm:min-h-[620px] sm:px-8 sm:py-10 lg:min-h-[680px]">
            {/* Top 3 Pillars Row */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.14, ease: EASE }}
              className="relative z-10 grid grid-cols-3 gap-4 text-left sm:gap-8"
            >
              {HERO_PILLARS.map((pillar, idx) => (
                <div
                  key={pillar.title}
                  className={
                    idx === 1
                      ? 'text-center'
                      : idx === 2
                        ? 'text-right'
                        : 'text-left'
                  }
                >
                  <div className="text-base font-bold tracking-tight text-canvas sm:text-xl">
                    {pillar.title}
                  </div>
                  <div className="mt-0.5 text-[11px] text-canvas/80 sm:text-xs">
                    {pillar.subtitle}
                  </div>
                </div>
              ))}
            </motion.div>

            {/* Centered Studio Portrait anchored down to the orange bottom border */}
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.1, ease: EASE }}
              className="pointer-events-none relative mx-auto mt-4 -mb-8 flex w-full max-w-[420px] items-end justify-center sm:-mb-10 lg:absolute lg:inset-x-0 lg:bottom-0 lg:my-0 lg:max-w-none"
            >
              <Image
                src="/images/founder-portrait.webp"
                alt="Shihaj, digital marketing partner"
                width={720}
                height={900}
                priority
                sizes="(max-width: 1024px) 85vw, 520px"
                className="max-h-[400px] w-auto object-contain object-bottom drop-shadow-[0_24px_48px_rgba(0,0,0,0.65)] sm:max-h-[490px] lg:max-h-[590px]"
              />
            </motion.div>

            {/* Bottom Row: Headline/Copy + Dual CTAs (left) & Stacked Pill Badges (right) */}
            <div className="relative z-10 mt-auto grid items-end gap-8 pt-6 lg:grid-cols-12">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.22, ease: EASE }}
                className="lg:col-span-6"
              >
                <p className="text-2xl font-bold leading-tight tracking-tight text-canvas sm:text-3xl">
                  Make your next move your{' '}
                  <span className="font-serif italic font-normal">biggest.</span>
                </p>
                <p className="mt-2.5 max-w-md text-sm leading-relaxed text-canvas/90 sm:text-base">
                  Helping businesses grow online through{' '}
                  <RotatingPhrase
                    phrases={ROTATING_FOCUS}
                    className="font-semibold text-canvas underline decoration-canvas/60 underline-offset-4"
                  />{' '}
                  and measurable marketing.
                </p>

                <div className="mt-6 flex flex-wrap items-center gap-3.5">
                  <SpecularButton
                    href="/contact"
                    variant="outline"
                    size="md"
                    specularColor={[1.0, 0.35, 0.12]}
                    className="!border-canvas !bg-canvas !text-ink hover:!bg-canvas-warm"
                  >
                    <span>Start a project</span>
                    <ArrowUpRight className="h-4 w-4 text-accent" aria-hidden="true" />
                  </SpecularButton>

                  <SpecularButton
                    href="#selected-work"
                    variant="outline"
                    size="md"
                    specularColor={[1.0, 0.9, 0.85]}
                    className="!border-canvas/55 !bg-ink/25 !text-canvas backdrop-blur-sm hover:!border-canvas"
                  >
                    <span>Selected work</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </SpecularButton>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3, ease: EASE }}
                className="flex flex-wrap gap-2.5 lg:col-span-6 lg:justify-end"
              >
                {HERO_BADGES.map((badge) => (
                  <span
                    key={badge}
                    className="rounded-full border border-canvas/40 bg-ink/30 px-4 py-2 text-xs font-medium text-canvas backdrop-blur-sm sm:text-sm"
                  >
                    {badge}
                  </span>
                ))}
              </motion.div>
            </div>
          </div>
        </div>

        {/* 3. Slash-Separated Discipline Ticker */}
        <div className="border-b border-rule bg-canvas">
          <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-6 gap-y-2.5 px-5 py-4 sm:px-8">
            {TICKER_ITEMS.map((item) => (
              <span
                key={item}
                className="inline-flex items-center gap-2 font-mono text-xs tracking-wider text-ink-muted"
              >
                <span className="text-accent font-semibold" aria-hidden="true">
                  /
                </span>
                <span>{item}</span>
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Editorial Statement Section (Reference-inspired asymmetric 2-col) */}
      <section className="border-b border-rule bg-canvas">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-24">
          <ScrollReveal>
            <div className="grid gap-8 lg:grid-cols-12">
              <div className="space-y-1.5 font-mono text-xs uppercase tracking-widest text-ink-subtle lg:col-span-4">
                <div className="text-ink font-medium">SHiHAJ STUDIO</div>
                <div>STRATEGY &bull; WEB &bull; PAID MEDIA</div>
                <div>PARTNERING WORLDWIDE</div>
              </div>
              <div className="lg:col-span-8">
                <p className="text-balance text-2xl font-medium leading-[1.28] tracking-tight text-ink-muted sm:text-3xl lg:text-[2.25rem]">
                  <span className="text-ink font-semibold">
                    We don&apos;t do generic.
                  </span>{' '}
                  Every brand we partner with gets a strategy built from scratch,
                  engineered for speed, and executed with precision until the right
                  numbers actually move.
                </p>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
