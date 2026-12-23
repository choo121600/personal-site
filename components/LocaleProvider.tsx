'use client'

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from 'react'
import { usePathname, useRouter } from 'next/navigation'

type Locale = 'ko' | 'en'

interface LocaleContextValue {
  locale: Locale
  setLocale: (nextLocale: Locale) => void
}

const LocaleContext = createContext<LocaleContextValue | null>(null)

function getPathLocale(pathname: string | null, locale: Locale): Locale {
  if (pathname === '/resume/ko' || pathname?.startsWith('/resume/ko/')) {
    return 'ko'
  }

  if (pathname === '/resume' || pathname?.startsWith('/resume/')) {
    return 'en'
  }

  return locale
}

function readLocaleCookie(): Locale | null {
  const match = document.cookie.match(/(?:^|;\s*)site-locale=(ko|en)(?:;|$)/)
  if (!match) return null
  return match[1] === 'ko' ? 'ko' : 'en'
}

export function LocaleProvider({
  locale,
  children,
}: {
  locale: Locale
  children: ReactNode
}) {
  const pathname = usePathname()
  const router = useRouter()
  const [activeLocale, setActiveLocale] = useState<Locale>(locale)

  useEffect(() => {
    setActiveLocale(locale)
  }, [locale])

  useEffect(() => {
    const cookieLocale = readLocaleCookie()
    if (cookieLocale) {
      setActiveLocale(cookieLocale)
    }
  }, [pathname])

  const setLocale = useCallback(
    (nextLocale: Locale) => {
      setActiveLocale(nextLocale)
      document.cookie = `site-locale=${nextLocale}; path=/; max-age=31536000; SameSite=Lax`
      router.refresh()
    },
    [router],
  )

  const currentLocale = getPathLocale(pathname, activeLocale)

  useEffect(() => {
    document.documentElement.lang = currentLocale
  }, [currentLocale])

  return (
    <LocaleContext.Provider value={{ locale: currentLocale, setLocale }}>
      {children}
    </LocaleContext.Provider>
  )
}

export function useLocale(): Locale {
  const context = useContext(LocaleContext)
  if (!context) {
    throw new Error('useLocale must be used within a LocaleProvider')
  }
  return context.locale
}

export function useSetLocale(): (nextLocale: Locale) => void {
  const context = useContext(LocaleContext)
  if (!context) {
    throw new Error('useSetLocale must be used within a LocaleProvider')
  }
  return context.setLocale
}
