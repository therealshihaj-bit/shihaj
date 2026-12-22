import type { Metadata } from 'next';
import Image from 'next/image';
import { Mail, Clock, ShieldCheck } from 'lucide-react';
import { ContactForm } from '@/components/contact/ContactForm';

export const metadata: Metadata = {
  title: 'Contact & Consultation',
  description:
    'Start a project with Shihaj. Share your website, SEO, or paid media goals to schedule a 30-minute strategy call.',
};

interface ContactPageProps {
  searchParams: Promise<{ service?: string }>;
}

export default async function ContactPage({ searchParams }: ContactPageProps) {
  const { service } = await searchParams;

  return (
    <section className="bg-canvas">
      <div className="mx-auto max-w-7xl px-5 pb-24 pt-12 sm:px-8 sm:pt-16 lg:pt-20">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="font-mono text-xs uppercase tracking-widest text-accent">
              Book a Consultation
            </p>
            <h1 className="mt-4 text-balance text-4xl font-semibold leading-[1.08] tracking-tightest text-ink sm:text-5xl">
              Let&apos;s map out your{' '}
              <span className="font-serif italic font-normal text-accent">
                next stage
              </span>{' '}
              of growth.
            </h1>
            <p className="mt-5 text-base leading-relaxed text-ink-muted sm:text-lg">
              Whether you are planning a website rebuild, auditing wasted ad spend, or
              looking for a unified growth partner, share a few details and we will come
              prepared with practical observations.
            </p>

            <div className="mt-8 flex items-center gap-4 rounded-2xl border border-rule bg-canvas-card p-4">
              <div className="h-14 w-14 shrink-0 overflow-hidden rounded-full border border-rule bg-ink">
                <Image
                  src="/images/founder-portrait.webp"
                  alt="Shihaj Rahman, Founder & Managing Partner"
                  width={112}
                  height={112}
                  className="h-full w-full object-cover object-top"
                />
              </div>
              <div>
                <div className="text-sm font-semibold text-ink">Shihaj</div>
                <div className="text-xs text-ink-muted">
                  Digital Marketing Partner &bull; Leads discovery calls
                </div>
              </div>
            </div>

            <div className="mt-8 space-y-5 border-t border-rule pt-8">
              <div className="flex items-start gap-3.5">
                <Mail className="mt-0.5 h-5 w-5 shrink-0 text-accent" aria-hidden="true" />
                <div>
                  <div className="text-sm font-semibold text-ink">Direct Email</div>
                  <a
                    href="mailto:hello@shihaj.com"
                    className="text-sm text-ink-muted hover:text-accent hover:underline"
                  >
                    hello@shihaj.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <Clock className="mt-0.5 h-5 w-5 shrink-0 text-accent" aria-hidden="true" />
                <div>
                  <div className="text-sm font-semibold text-ink">What Happens Next</div>
                  <p className="text-sm text-ink-muted">
                    We reply within one business day to schedule a 30-minute working call
                    with a managing partner—never a scripted sales pitch.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-accent" aria-hidden="true" />
                <div>
                  <div className="text-sm font-semibold text-ink">Your Data &amp; Accounts</div>
                  <p className="text-sm text-ink-muted">
                    Every conversation is confidential. We never share your metrics or
                    contact details with third parties.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <ContactForm initialService={service} />
          </div>
        </div>
      </div>
    </section>
  );
}
