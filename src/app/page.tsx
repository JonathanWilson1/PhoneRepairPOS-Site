import { type Metadata } from 'next'
import Link from 'next/link'

import { AppStoreButton } from '@/components/AppStoreButton'
import { Faq, type FaqItem, faqStructuredData } from '@/components/Faq'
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

// Every answer is a fact from /facts. Keep the translated pages in step.
const faq: FaqItem[] = [
  {
    q: 'How much does it cost?',
    a: 'PhoneRepairPOS is free to download from the App Store. You don’t need an account or a card to start.',
  },
  {
    q: 'What do I need to run it?',
    a: 'An iPhone or iPad on iOS 17 or later. One app runs on both. There is no Android, Windows or web version.',
  },
  {
    q: 'Does it work without internet?',
    a: 'Yes. Tickets, payments and receipts work offline and are stored on your device. To use more than one device, sign in with Apple and add the others by scanning a QR code; sync needs a connection.',
  },
  {
    q: 'Which printers does it work with?',
    a: 'Bluetooth thermal receipt printers that use ESC/POS, on 57/58 mm or 80 mm rolls, and any AirPrint printer for full pages. Receipts can also be shared as a PDF. Receipt printers with only a USB or network connection can’t be connected.',
  },
  {
    q: 'Does it take card payments?',
    a: 'It records them; it doesn’t process them. Take the card on your own terminal, then record Cash, Card, Bank Transfer or Other against the ticket, including part payments.',
  },
  {
    q: 'What reports do I get?',
    a: 'Sales by day, week, month and year, a printable end-of-day report and a CSV file of your sales.',
  },
  {
    q: 'What doesn’t it do?',
    a: 'It doesn’t track parts stock, calculate tax from a tax rate or send messages automatically. Customer updates open ready-written in Messages, WhatsApp or Mail, and you press send.',
  },
  {
    q: 'How do I get help?',
    a: 'Email us. Your message goes to the developers:',
    email: true,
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
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqStructuredData(faq)),
        }}
      />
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

        <Faq heading="Price and questions" items={faq} />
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
