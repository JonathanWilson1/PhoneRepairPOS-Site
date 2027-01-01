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
    body: 'Easy to understand or figure out without special knowledge',
    by: 'Mirza Siddiq Baig',
    where: 'Malta',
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
        </nav>
      </header>

      <main>
        <section className="hero">
          <h1>You fix phones. We fixed the POS.</h1>
          <p className="lede">
            Skip the sales guy. Talk to the developers. The cell phone repair
            POS you just download.
          </p>

          <div className="stage">
            <PhoneDemo />
            <div className="get">
              <p className="try">
                No account needed. Works offline. iPhone and iPad, even older
                ones.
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
          <h2>What we fixed</h2>
          <p>
            Most repair shop software puts a demo call and a sales pitch between
            you and the product, then gives you far more than a repair counter
            needs. PhoneRepairPOS does the opposite: download it and book in
            your first repair straight away.
          </p>
          <p>
            We’re a small team of very experienced developers who built
            point-of-sale software for years before starting PhoneRepairPOS. We
            take feedback seriously: your message reaches the people who write
            the code, and it shapes what we build next. Don’t take our word for
            it, read the reviews.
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
