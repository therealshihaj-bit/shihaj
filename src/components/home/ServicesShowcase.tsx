'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { SERVICES } from '@/data/services';
import { SpecularButton } from '@/components/ui/SpecularButton';

export function ServicesShowcase() {
  const [hoveredId, setHoveredId] = useState<string>(SERVICES[0].id);

  return (
    <section data-cursor="invert" className="border-b border-rule-dark bg-[#0A0A0A] text-canvas">
      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-28">
        <div className="flex flex-col justify-between gap-6 border-b border-rule-dark pb-10 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-accent-bright">
              What We Offer
            </p>
            <h2 className="mt-3 text-balance text-3xl font-bold tracking-editorial text-canvas sm:text-5xl">
              Services built for{' '}
              <span className="font-serif italic font-normal text-accent-bright">
                compounding
              </span>{' '}
              growth.
            </h2>
          </div>
          <SpecularButton href="/services" variant="primary" size="md">
            <span>Explore All Services</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </SpecularButton>
        </div>

        <div className="divide-y divide-rule-dark">
          {SERVICES.map((service) => {
            const isActive = hoveredId === service.id;
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                onMouseEnter={() => setHoveredId(service.id)}
              >
                <Link
                  href={`/services#${service.slug}`}
                  className="group grid items-center gap-4 py-7 transition-colors sm:py-9 lg:grid-cols-12"
                >
                  <div className="flex items-center gap-5 lg:col-span-5">
                    <span
                      className={`font-mono text-sm transition-colors duration-200 ${
                        isActive ? 'text-accent-bright' : 'text-canvas/45'
                      }`}
                    >
                      {service.index}
                    </span>
                    <h3
                      className={`text-2xl font-semibold tracking-tight transition-transform duration-300 sm:text-3xl ${
                        isActive
                          ? 'translate-x-1.5 text-canvas'
                          : 'text-canvas/85 group-hover:text-canvas'
                      }`}
                    >
                      {service.title}
                    </h3>
                  </div>

                  <p className="text-sm leading-relaxed text-canvas/65 lg:col-span-5 lg:text-base">
                    {service.tagline}
                  </p>

                  <div className="flex items-center justify-between gap-4 lg:col-span-2 lg:justify-end">
                    <span className="rounded-full border border-rule-dark px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-canvas/60 transition-colors group-hover:border-accent-bright/50 group-hover:text-accent-bright">
                      {service.shortTitle}
                    </span>
                    <span
                      aria-hidden="true"
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-rule-dark text-canvas transition-all duration-300 group-hover:border-accent-bright group-hover:bg-accent-bright group-hover:text-ink"
                    >
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
