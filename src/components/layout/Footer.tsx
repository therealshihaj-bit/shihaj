import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';

const FOOTER_PAGES = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/services', label: 'Services' },
  { href: '/blog', label: 'Blog' },
  { href: '/contact', label: 'Contact' },
];

const FOOTER_SERVICES = [
  { href: '/services#web-development', label: 'Web Development' },
  { href: '/services#seo', label: 'SEO' },
  { href: '/services#social-media', label: 'Social Media Marketing' },
  { href: '/services#google-ads', label: 'Google Ads' },
  { href: '/services#meta-ads', label: 'Meta Ads' },
];

export function Footer() {
  return (
    <footer data-cursor="invert" className="border-t border-rule-dark bg-[#0B0B0A] text-canvas">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-canvas focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-bright"
            >
              <span className="text-2xl font-bold tracking-tightest">Shihaj</span>
              <span
                aria-hidden="true"
                className="h-2.5 w-2.5 rounded-full bg-accent-bright"
              />
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-canvas/75">
              Digital marketing partner helping business owners and marketing teams
              grow online through thoughtful strategy, sharp creative, and measurable
              execution.
            </p>
            <div className="mt-6 flex flex-col gap-1.5 text-sm">
              <a
                href="mailto:hello@shihaj.com"
                className="inline-flex w-fit items-center gap-1.5 font-medium text-accent-bright hover:underline"
              >
                hello@shihaj.com
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <span className="text-canvas/55">Working with teams worldwide</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7">
            <div>
              <h2 className="font-mono text-xs uppercase tracking-widest text-canvas/50">
                Navigation
              </h2>
              <ul className="mt-4 space-y-2.5 text-sm">
                {FOOTER_PAGES.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-canvas/80 transition-colors hover:text-accent-bright"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="font-mono text-xs uppercase tracking-widest text-canvas/50">
                Capabilities
              </h2>
              <ul className="mt-4 space-y-2.5 text-sm">
                {FOOTER_SERVICES.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-canvas/80 transition-colors hover:text-accent-bright"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <h2 className="font-mono text-xs uppercase tracking-widest text-canvas/50">
                Start a Project
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-canvas/75">
                Ready to sharpen your web presence and acquisition channels?
              </p>
              <Link
                href="/contact"
                className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-accent-bright hover:underline"
              >
                Book an intro call
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-rule-dark pt-8 text-xs text-canvas/50 sm:flex-row sm:items-center">
          <p>&copy; {new Date().getFullYear()} Shihaj. All rights reserved.</p>
          <p className="font-mono">Strategy &bull; Web &bull; Search &bull; Paid Media</p>
        </div>
      </div>
    </footer>
  );
}
