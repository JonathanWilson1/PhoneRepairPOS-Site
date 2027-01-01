/*
  The translated landing pages, one per language the app ships in (/facts has
  the list). This is the one list: the hreflang map, the language links on the
  homepage and on each translation, and the sitemap all read it.

  A new language needs a row here, its words in demoLabels.ts and a page at
  src/app/<lang>/page.tsx.
*/
export const LANDING_LANGUAGES = [
  { lang: 'es', hreflang: 'es', label: 'Español' },
  { lang: 'pt', hreflang: 'pt-BR', label: 'Português' },
  { lang: 'fr', hreflang: 'fr', label: 'Français' },
  { lang: 'de', hreflang: 'de', label: 'Deutsch' },
  { lang: 'it', hreflang: 'it', label: 'Italiano' },
  { lang: 'tr', hreflang: 'tr', label: 'Türkçe' },
  { lang: 'id', hreflang: 'id', label: 'Bahasa Indonesia' },
  { lang: 'vi', hreflang: 'vi', label: 'Tiếng Việt' },
  { lang: 'ru', hreflang: 'ru', label: 'Русский' },
  { lang: 'ar', hreflang: 'ar', label: 'العربية', rtl: true },
  { lang: 'he', hreflang: 'he', label: 'עברית', rtl: true },
  { lang: 'hi', hreflang: 'hi', label: 'हिन्दी' },
  { lang: 'th', hreflang: 'th', label: 'ไทย' },
  { lang: 'ja', hreflang: 'ja', label: '日本語' },
  { lang: 'zh', hreflang: 'zh-Hans', label: '中文' },
] as const satisfies readonly {
  lang: string
  hreflang: string
  label: string
  rtl?: boolean
}[]

export type LandingLang = (typeof LANDING_LANGUAGES)[number]['lang']

export function landingLanguage(lang: LandingLang) {
  return LANDING_LANGUAGES.find((l) => l.lang === lang)!
}

/** hreflang → path, for `alternates.languages`. English is the default. */
export const HREFLANG_PATHS: Record<string, string> = {
  en: '/',
  ...Object.fromEntries(
    LANDING_LANGUAGES.map((l) => [l.hreflang, `/${l.lang}`]),
  ),
  'x-default': '/',
}
