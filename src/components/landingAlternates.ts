import { HREFLANG_PATHS } from '@/lib/landingLanguages'

// Shared hreflang map for the localized landing pages + English homepage.
// Every page in the set declares the full map so Google sees a consistent cluster.
export function hreflangAlternates(canonical: string) {
  return { canonical, languages: HREFLANG_PATHS }
}
