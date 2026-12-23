'use client'

import Link from 'next/link'
import type { Post } from '@/lib/posts'
import { categoryLabel } from '@/lib/categories'
import { MarkdownRenderer } from '@/components/MarkdownRenderer'
import { useLocale } from '@/components/LocaleProvider'

export function BlogPostView({
  post,
  enPost,
}: {
  post: Post
  enPost: Post | null
}) {
  const locale = useLocale()
  const activeLocale: 'ko' | 'en' = locale === 'en' && enPost ? 'en' : 'ko'
  const active = activeLocale === 'en' && enPost ? enPost : post

  return (
    <article>
      <header className="mb-8">
        <h1 className="mb-2 text-2xl font-semibold">{active.title}</h1>
        {active.description && (
          <p className="text-zinc-600 dark:text-zinc-400">
            {active.description}
          </p>
        )}
        <p className="not-prose text-sm text-zinc-500 dark:text-zinc-400">
          {active.date && (
            <time>
              {new Date(active.date).toLocaleDateString(
                activeLocale === 'ko' ? 'ko-KR' : 'en-US',
                {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                },
              )}
            </time>
          )}
          {active.date && active.category && ' · '}
          {active.category && (
            <Link
              href={`/blog/category/${active.category}`}
              className="underline decoration-zinc-300 underline-offset-2 transition-colors hover:text-zinc-900 dark:decoration-zinc-600 dark:hover:text-zinc-100"
            >
              {categoryLabel(active.category, activeLocale)}
            </Link>
          )}
        </p>
      </header>
      <MarkdownRenderer content={active.content} />
    </article>
  )
}
