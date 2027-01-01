import Link from 'next/link'

import { AppStoreButton } from '@/components/AppStoreButton'
import { Faq, type FaqItem } from '@/components/Faq'
import { PhoneDemo } from '@/components/PhoneDemo'
import { DEMO_LABELS, type LandingLang } from '@/lib/demoLabels'

// The homepage's stylesheet: the hero here is the homepage's, and the sections
// below it take their colours from the same variables.
import '@/app/home.css'

// Locale-neutral App Store URL — lands each visitor on their own storefront,
// unlike the /gb/ URL used on the English pages.
const APP_STORE_URL = 'https://apps.apple.com/app/id6759859240'

const languages = [
  ['/', 'English'],
  ['/es', 'Español'],
  ['/pt', 'Português'],
  ['/fr', 'Français'],
  ['/de', 'Deutsch'],
  ['/it', 'Italiano'],
  ['/ja', '日本語'],
  ['/ru', 'Русский'],
  ['/zh', '中文'],
] as const

export interface LandingStrings {
  lang: LandingLang
  langName: string
  heroTitle: string
  heroSubtitle: string
  cta: string
  fixedHeading: string
  fixedBody: string[]
  /** The homepage's App Store reviews, translated; reviewsSource says so. */
  reviews: { body: string; by: string; where: string }[]
  /** Text before the App Store link, the link's text, text after it. */
  reviewsSource: [string, string, string]
  /** The homepage's price and questions section, translated. */
  faqHeading: string
  faq: FaqItem[]
  starsLabel: string
  languagesLabel: string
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

  // The English homepage, translated: same hero, same "What we fixed" section,
  // reviews and questions. Keep the two in step when the homepage's copy changes.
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

        <section className="underdog">
          <h2>{strings.fixedHeading}</h2>
          {strings.fixedBody.map((p) => (
            <p key={p}>{p}</p>
          ))}

          <ul className="reviews">
            {strings.reviews.map((review) => (
              <li key={review.by}>
                <blockquote>
                  <p aria-label={strings.starsLabel} className="stars">
                    ★★★★★
                  </p>
                  <p>“{review.body}”</p>
                  <footer>
                    {review.by}, {review.where}
                  </footer>
                </blockquote>
              </li>
            ))}
          </ul>
          <p className="reviews-source">
            {strings.reviewsSource[0]}
            <a href={`${APP_STORE_URL}?see-all=reviews`}>
              {strings.reviewsSource[1]}
            </a>
            {strings.reviewsSource[2]}
          </p>
        </section>

        <Faq heading={strings.faqHeading} items={strings.faq} />
      </main>

      <nav aria-label={strings.languagesLabel} className="home-languages">
        {languages
          .filter(([, label]) => label !== strings.langName)
          .map(([href, label]) => (
            <Link key={href} href={href}>
              {label}
            </Link>
          ))}
      </nav>
    </div>
  )
}
