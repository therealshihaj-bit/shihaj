import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { BLOG_POSTS } from '@/data/blog';
import { FinalCta } from '@/components/sections/FinalCta';
import { SpecularButton } from '@/components/ui/SpecularButton';

interface BlogArticlePageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: BlogArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = BLOG_POSTS.find((p) => p.slug === slug);
  if (!post) {
    return { title: 'Article Not Found' };
  }
  return {
    title: post.title,
    description: post.excerpt,
  };
}

export default async function BlogArticlePage({ params }: BlogArticlePageProps) {
  const { slug } = await params;
  const post = BLOG_POSTS.find((p) => p.slug === slug);

  if (!post) {
    notFound();
  }

  return (
    <>
      <article className="bg-canvas">
        <header className="border-b border-rule">
          <div className="mx-auto max-w-3xl px-5 pb-12 pt-10 sm:px-8 sm:pt-14">
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 text-sm font-medium text-ink-muted transition-colors hover:text-accent"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Back to all articles</span>
            </Link>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <span className="rounded-full bg-accent-soft px-3 py-1 font-mono text-xs font-medium uppercase tracking-wider text-accent">
                {post.category}
              </span>
              <time
                dateTime={post.publishedAt}
                className="font-mono text-xs text-ink-subtle"
              >
                {post.date}
              </time>
              <span className="text-ink-subtle" aria-hidden="true">
                &bull;
              </span>
              <span className="font-mono text-xs text-ink-subtle">
                {post.readingTime}
              </span>
            </div>

            <h1 className="mt-5 text-balance text-3xl font-semibold leading-tight tracking-editorial text-ink sm:text-4xl lg:text-5xl">
              {post.title}
            </h1>

            <p className="mt-5 text-lg leading-relaxed text-ink-muted">
              {post.excerpt}
            </p>

            <div className="mt-8 flex items-center justify-between border-t border-rule pt-6">
              <div>
                <div className="text-sm font-semibold text-ink">{post.author}</div>
                <div className="text-xs text-ink-subtle">{post.authorRole}</div>
              </div>
              <SpecularButton href="/contact" variant="outline" size="sm">
                <span>Book a Consultation</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </SpecularButton>
            </div>
          </div>
        </header>

        <div className="mx-auto max-w-3xl px-5 py-12 sm:px-8 lg:py-16">
          <div className="mb-10 overflow-hidden rounded-2xl border border-rule bg-canvas-warm">
            <Image
              src={post.coverImage}
              alt={post.coverAlt}
              width={1200}
              height={675}
              priority
              sizes="(max-width: 768px) 100vw, 768px"
              className="aspect-[16/9] w-full object-cover"
            />
          </div>

          <div className="space-y-6 text-base leading-[1.8] text-ink sm:text-lg">
            {post.content.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>
        </div>
      </article>

      <FinalCta />
    </>
  );
}
