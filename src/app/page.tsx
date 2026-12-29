import { type Metadata } from 'next'
import Link from 'next/link'

import { AppStoreButton } from '@/components/AppStoreButton'
import { APP_STORE_URL } from '@/lib/appStore'

import './home.css'

export const metadata: Metadata = {
  alternates: {
    canonical: '/',
    languages: {
      en: '/',
      es: '/es',
      'pt-BR': '/pt',
      fr: '/fr',
      de: '/de',
      it: '/it',
      ja: '/ja',
      ru: '/ru',
      'zh-Hans': '/zh',
      'x-default': '/',
    },
  },
}

// Every point is checked against the live App Store build (2.1). Keep this
// short: it is the whole feature list.
const innerRing = ['Free', 'Works offline', '16 languages']
const outerRing = [
  'iPhone and iPad',
  'Colour-coded repair tickets',
  'Record payments',
  'Receipt printing',
  'SMS & WhatsApp updates',
  'Tax & VAT',
]

// The app's six job-stage colours (AppTheme.status* in the iOS repo).
const stageColours = [
  '#4078d9',
  '#e69426',
  '#8f59c2',
  '#d9a621',
  '#38b36b',
  '#999499',
]

// Real App Store reviews, quoted in full and unedited.
const reviews = [
  {
    body: 'I use it everyday to keep track of fixing phones and it is the best app to do that! (It’s free too!)',
    by: 'Charlie bur',
    where: 'United States',
  },
  {
    body: 'This app has really streamlined my phone repair business. The developer is also very helpful and responsive to queries.',
    by: 'Bobby567892937',
    where: 'United Kingdom',
  },
  {
    body: 'Missing one or two features but the developer is very responsive. Great little app.',
    by: 'ArcadeyGamey',
    where: 'United Kingdom',
  },
]

const languages = [
  ['/es', 'Español'],
  ['/pt', 'Português'],
  ['/fr', 'Français'],
  ['/de', 'Deutsch'],
  ['/it', 'Italiano'],
  ['/ja', '日本語'],
  ['/ru', 'Русский'],
  ['/zh', '中文'],
]

// The two rings turn together, with the outer labels offset so they always
// sit between the inner ones and never pass over them.
function Ring({
  items,
  className,
  offset = 0,
}: {
  items: string[]
  className: string
  offset?: number
}) {
  return (
    <ul className={`ring ${className}`}>
      {items.map((item, i) => (
        <li
          key={item}
          style={
            {
              '--a': `${(360 / items.length) * i + offset}deg`,
            } as React.CSSProperties
          }
        >
          <span>
            {item.startsWith('Colour') ? (
              <i className="stages" aria-hidden="true">
                {stageColours.map((c) => (
                  <b key={c} style={{ background: c }} />
                ))}
              </i>
            ) : (
              <i
                className="bar"
                aria-hidden="true"
                style={{ background: stageColours[(i + items.length) % 6] }}
              />
            )}
            {item}
          </span>
        </li>
      ))}
    </ul>
  )
}

export default function Home() {
  return (
    <div className="home">
      <header className="home-header">
        <span className="wordmark">
          <img src="/icon-192.png" alt="" width={28} height={28} />
          PhoneRepairPOS
        </span>
        <nav>
          <Link href="/blog">Blog</Link>
          <Link href="/templates">Free templates</Link>
        </nav>
      </header>

      <main>
        <section className="hero">
          <h1>The free POS for cell phone repair shops</h1>
          <p className="lede">
            Repair tickets, payments, receipts and customer updates, in sync
            across iPhone and iPad.
          </p>

          <div className="orbit">
            <div className="rings">
              <Ring items={innerRing} className="ring-inner" />
              <Ring items={outerRing} className="ring-outer" offset={30} />
            </div>
            <div className="core">
              <div className="qr">
                <img
                  src="/app-store-qr.svg"
                  alt="QR code that opens PhoneRepairPOS on the App Store"
                  width={140}
                  height={140}
                />
                <p>Scan with your phone camera</p>
              </div>
              <img
                className="app-icon"
                src="/icon-192.png"
                alt=""
                width={76}
                height={76}
              />
              <AppStoreButton location="home_hero" className="store-button">
                Download on the App Store
              </AppStoreButton>
            </div>
          </div>
        </section>

        <section className="underdog">
          <p className="eyebrow">Independent and free</p>
          <h2>One developer. No monthly bill.</h2>
          <p>
            The big repair-shop suites charge every month. PhoneRepairPOS is the
            independent, free alternative, built and supported by one person.
          </p>
          <p>
            Made by{' '}
            <a href="https://www.linkedin.com/in/jonathanwilson">
              Jonathan Wilson
            </a>
            , formerly a staff engineer at Lightspeed, the point-of-sale
            company.
          </p>

          <ul className="reviews">
            {reviews.map((review) => (
              <li key={review.by}>
                <blockquote>
                  <p aria-label="5 out of 5 stars" className="stars">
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
            Real reviews, quoted in full from the{' '}
            <a href={`${APP_STORE_URL}?see-all=reviews`}>App Store</a>.
          </p>
        </section>
      </main>

      <nav aria-label="Languages" className="home-languages">
        {languages.map(([href, label]) => (
          <Link key={href} href={href}>
            {label}
          </Link>
        ))}
      </nav>
    </div>
  )
}
