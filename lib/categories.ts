// 블로그 카테고리 (client-safe). 글당 하나, 목록은 여기서만 관리한다.

export const CATEGORIES = [
  { slug: 'dev', label: '개발', labelEn: 'Dev' },
  { slug: 'essay', label: '생각', labelEn: 'Essay' },
  { slug: 'life', label: '일상', labelEn: 'Life' },
  { slug: 'food', label: '맛집', labelEn: 'Food' },
  { slug: 'travel', label: '여행', labelEn: 'Travel' },
] as const

export type CategorySlug = (typeof CATEGORIES)[number]['slug']

export function isCategory(value: unknown): value is CategorySlug {
  return CATEGORIES.some((category) => category.slug === value)
}

export function categoryLabel(
  slug: CategorySlug,
  locale: 'ko' | 'en' = 'ko',
): string {
  const category = CATEGORIES.find((category) => category.slug === slug)!
  return locale === 'en' ? category.labelEn : category.label
}
