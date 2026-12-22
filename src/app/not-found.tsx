import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { SpecularButton } from '@/components/ui/SpecularButton';

export default function NotFound() {
  return (
    <section className="mx-auto max-w-3xl px-5 py-28 text-center sm:px-8 lg:py-36">
      <p className="font-mono text-xs uppercase tracking-widest text-accent">
        404 &mdash; Page Not Found
      </p>
      <h1 className="mt-4 text-4xl font-semibold tracking-tightest text-ink sm:text-5xl">
        This page isn&apos;t in our index.
      </h1>
      <p className="mt-4 text-base text-ink-muted">
        The link may have moved or been archived. You can return to the studio home
        page or explore our capabilities.
      </p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
        <SpecularButton href="/" variant="dark" size="md">
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to Home</span>
        </SpecularButton>
        <Link
          href="/contact"
          className="text-sm font-medium text-accent hover:underline"
        >
          Contact the team
        </Link>
      </div>
    </section>
  );
}
