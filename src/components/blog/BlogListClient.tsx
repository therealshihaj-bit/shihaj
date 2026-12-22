'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import type { BlogPost } from '@/data/blog';

const CATEGORIES = ['All', 'Web & CRO', 'SEO', 'Paid Media', 'Strategy'] as const;

interface BlogListClientProps {
  posts: BlogPost[];
}

export function BlogListClient({ posts }: BlogListClientProps) {
  const [activeCategory, setActiveCategory] = useState<(typeof CATEGORIES)[number]>('All');

  const filteredPosts =
    activeCategory === 'All'
      ? posts
      : posts.filter((post) => post.category === activeCategory);

  return (
    <div>
      <div
        role="group"
        aria-label="Filter articles by category"
        className="flex flex-wrap gap-2.5"
      >
        {CATEGORIES.map((category) => {
          const isActive = activeCategory === category;
          return (
            <button
              key={category}
              type="button"
              aria-pressed={isActive}
              onClick={() => setActiveCategory(category)}
              className={`rounded-full border px-4 py-2 text-xs font-medium transition-colors sm:text-sm ${
                isActive
                  ? 'border-ink bg-ink text-canvas-card'
                  : 'border-rule bg-canvas-card text-ink-muted hover:border-ink/40 hover:text-ink'
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      <div className="mt-10 grid gap-7 md:grid-cols-2">
        {filteredPosts.map((post, idx) => (
          <motion.article
            key={post.slug}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{
              duration: 0.55,
              delay: idx * 0.06,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="group flex flex-col overflow-hidden rounded-2xl border border-rule bg-canvas-card transition-all duration-300 hover:-translate-y-1 hover:border-ink/40 hover:shadow-[0_22px_48px_-28px_rgba(17,17,16,0.22)]"
          >
            <Link
              href={`/blog/${post.slug}`}
              className="block overflow-hidden border-b border-rule bg-canvas-warm"
            >
              <Image
                src={post.coverImage}
                alt={post.coverAlt}
                width={900}
                height={540}
                loading="lazy"
                sizes="(max-width: 768px) 100vw, 48vw"
                className="aspect-[16/9] w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </Link>

            <div className="flex flex-1 flex-col justify-between p-7 sm:p-8">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="rounded-full bg-accent-soft px-3 py-1 font-mono text-[11px] font-medium uppercase tracking-wider text-accent">
                    {post.category}
                  </span>
                  <div className="flex items-center gap-2 font-mono text-xs text-ink-subtle">
                    <time dateTime={post.publishedAt}>{post.date}</time>
                    <span aria-hidden="true">&bull;</span>
                    <span>{post.readingTime}</span>
                  </div>
                </div>

                <h2 className="mt-5 text-2xl font-semibold leading-snug tracking-tight text-ink">
                  <Link
                    href={`/blog/${post.slug}`}
                    className="transition-colors group-hover:text-accent"
                  >
                    {post.title}
                  </Link>
                </h2>

                <p className="mt-3 text-sm leading-relaxed text-ink-muted sm:text-base">
                  {post.excerpt}
                </p>
              </div>

              <div className="mt-7 flex items-center justify-between border-t border-rule pt-5">
                <div className="text-xs">
                  <span className="font-medium text-ink">{post.author}</span>
                  <span className="text-ink-subtle"> &mdash; {post.authorRole}</span>
                </div>
                <Link
                  href={`/blog/${post.slug}`}
                  aria-label={`Read article: ${post.title}`}
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-accent hover:underline"
                >
                  <span>Read article</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </div>
  );
}
