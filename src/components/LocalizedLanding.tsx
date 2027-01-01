import Link from 'next/link'

import { AppStoreButton } from '@/components/AppStoreButton'
import { PhoneDemo } from '@/components/PhoneDemo'
import { APP_STORE_ID } from '@/lib/appStore'
import { DEMO_LABELS, type LandingLang } from '@/lib/demoLabels'

// The homepage's stylesheet: the hero here is the homepage's, and the sections
// below it take their colours from the same variables.
import '@/app/home.css'

// Locale-neutral App Store URL — lands each visitor on their own storefront,
// unlike the /gb/ URL used on the English pages.
const APP_STORE_URL = `https://apps.apple.com/app/id${APP_STORE_ID}`

const CARD = 'rounded-xl bg-[var(--card)] p-5'
const H2 =
  'mt-20 font-display text-2xl font-bold tracking-tight text-[var(--ink)] sm:text-[1.75rem]'

export interface LandingStrings {
  lang: LandingLang
  langName: string
  heroTitle: string
  heroSubtitle: string
  cta: string
  featuresHeading: string
  features: { title: string; body: string }[]
  stepsHeading: string
  steps: { title: string; body: string }[]
  faqHeading: string
  faq: { q: string; a: string }[]
  footerNote: string
  inEnglish: string
}

export function LocalizedLanding({ strings }: { strings: LandingStrings }) {
  const labels = DEMO_LABELS[strings.lang]
  const location = `landing_${strings.langName}`
  const store = (
    <AppStoreButton
      location={location}
      href={APP_STORE_URL}
      className="store-button"
    >
      {strings.cta}
    </AppStoreButton>
  )

  // The English homepage's hero (the phone demo, the QR code on a desktop, the
  // App Store button on a phone) under this page's own headline, then this
  // page's own sections.
  return (
    <div
      className="home"
      lang={strings.lang === 'zh' ? 'zh-Hans' : strings.lang}
    >
      <header className="home-header">
        <Link href="/" className="wordmark" aria-label="PhoneRepairPOS">
          <img src="/app-icon.png" alt="" width={28} height={28} />
          PhoneRepairPOS
        </Link>
        <nav>
          <Link href="/" lang="en">
            {strings.inEnglish}
          </Link>
        </nav>
      </header>

      <main>
        <section className="hero">
          <h1>{strings.heroTitle}</h1>
          <p className="lede">{strings.heroSubtitle}</p>

          <div className="stage">
            <PhoneDemo labels={labels} location={location} />
            <div className="get">
              <p className="try">{labels.facts}</p>
              <div className="qr">
                <img
                  src="/app-store-qr.svg"
                  alt={labels.qrAlt}
                  width={132}
                  height={132}
                />
              </div>
              {store}
            </div>
          </div>
        </section>

        <div className="mx-auto max-w-[68rem] px-6 pb-20">
          <h2 className={H2}>{strings.featuresHeading}</h2>
          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {strings.features.map((f) => (
              <div key={f.title} className={CARD}>
                <h3 className="font-semibold text-[var(--ink)]">{f.title}</h3>
                <p className="mt-2 text-[0.9375rem]/6 text-[var(--muted)]">
                  {f.body}
                </p>
              </div>
            ))}
          </div>

          <h2 className={H2}>{strings.stepsHeading}</h2>
          <ol className="mt-6 grid gap-3 lg:grid-cols-3">
            {strings.steps.map((s, i) => (
              <li key={s.title} className={CARD}>
                <p className="text-sm font-medium text-[var(--muted)]">
                  {i + 1}
                </p>
                <h3 className="mt-1 font-semibold text-[var(--ink)]">
                  {s.title}
                </h3>
                <p className="mt-2 text-[0.9375rem]/6 text-[var(--muted)]">
                  {s.body}
                </p>
              </li>
            ))}
          </ol>

          <h2 className={H2}>{strings.faqHeading}</h2>
          <dl className="mt-6 grid gap-x-10 gap-y-8 lg:grid-cols-3">
            {strings.faq.map((item) => (
              <div key={item.q}>
                <dt className="font-semibold text-[var(--ink)]">{item.q}</dt>
                <dd className="mt-2 text-[0.9375rem]/6 text-[var(--muted)]">
                  {item.a}
                </dd>
              </div>
            ))}
          </dl>

          <div className="mt-20 text-center">
            <p className="mx-auto max-w-xl text-lg/8 text-balance text-[var(--ink)]">
              {strings.footerNote}
            </p>
            <div className="mt-6">{store}</div>
          </div>
        </div>
      </main>
    </div>
  )
}
