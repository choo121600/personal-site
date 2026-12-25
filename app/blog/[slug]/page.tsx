import { notFound, redirect } from 'next/navigation'
import { getPostBySlug, getAllPosts, getPostTranslation } from '@/lib/posts'
import { BlogPostView } from '@/components/BlogPostView'
import { expandMapLinks } from '@/lib/map-links'
import { getLocale } from '@/lib/locale'
import type { Metadata } from 'next'

interface PageProps {
  params: Promise<{ slug: string }>
}

// 정적 경로 생성 (빌드 시)
export async function generateStaticParams() {
  const posts = getAllPosts()
  return posts.map((post) => ({
    slug: post.slug,
  }))
}

// 메타데이터 생성
export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params
  const baseSlug =
    slug.endsWith('-en') && getPostBySlug(slug.slice(0, -3))
      ? slug.slice(0, -3)
      : slug
  const post = getPostBySlug(baseSlug)

  if (!post) {
    return {
      title: 'Post Not Found',
    }
  }

  const locale = await getLocale()
  const active =
    (locale === 'en' ? getPostTranslation(baseSlug, 'en') : null) ?? post

  return {
    title: active.title,
    description: active.description || '',
    openGraph: {
      title: active.title,
      description: active.description || '',
      type: 'article',
      images: active.thumbnail ? [active.thumbnail] : undefined,
    },
  }
}

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params

  if (slug.endsWith('-en') && getPostBySlug(slug.slice(0, -3))) {
    redirect(`/blog/${slug.slice(0, -3)}`)
  }

  const post = getPostBySlug(slug)

  if (!post) {
    notFound()
  }

  const enPost = getPostTranslation(slug, 'en')
  const expandedKo = await expandMapLinks(post.content)
  const expandedEn = enPost ? await expandMapLinks(enPost.content) : null

  return (
    <BlogPostView
      post={{ ...post, content: expandedKo }}
      enPost={
        enPost && expandedEn !== null
          ? { ...enPost, content: expandedEn }
          : null
      }
    />
  )
}
