import { type Metadata } from 'next'
import Link from 'next/link'

import { AppStoreButton } from '@/components/AppStoreButton'
import { PhoneDemo } from '@/components/PhoneDemo'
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

export default function Home() {
  return (
    <div className="home">
      <header className="home-header">
        <span className="wordmark">
          <img src="/app-icon.png" alt="" width={28} height={28} />
          PhoneRepairPOS
        </span>
        <nav>
          <Link href="/blog">Blog</Link>
          <Link href="/templates">Free templates</Link>
        </nav>
      </header>

      <main>
        <section className="hero">
          <h1>You fix phones. I fixed the POS.</h1>
          <p className="lede">
            Skip the sales guy. Talk to the developer. Download the cell phone
            repair POS and book in your first repair.
          </p>

          <div className="stage">
            <PhoneDemo />
            <div className="get">
              <p className="try">
                No account needed. Works offline. iPhone and iPad.
              </p>
              <div className="qr">
                <img
                  src="/app-store-qr.svg"
                  alt="QR code that opens PhoneRepairPOS on the App Store"
                  width={132}
                  height={132}
                />
              </div>
              <AppStoreButton location="home_hero" className="store-button">
                Download on the App Store
              </AppStoreButton>
            </div>
          </div>
        </section>

        <section className="underdog">
          <h2>What I fixed</h2>
          <p>
            Most repair shop software makes you book a demo and sit through a
            pitch before you can touch it, then hands you more menus than you
            have staff. I wanted the opposite: an app you download and
            understand in the time it takes to book in a phone.
          </p>
          <p>
            I’m{' '}
            <a href="https://www.linkedin.com/in/jonathanwilson">
              Jonathan Wilson
            </a>
            . I spent years building point-of-sale software before this, and I
            answer the support email myself.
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
