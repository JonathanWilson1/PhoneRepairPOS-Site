import Link from 'next/link'

import { AppStoreButton } from '@/components/AppStoreButton'
import { Logo } from '@/components/Logo'

// Locale-neutral App Store URL — lands each visitor on their own storefront,
// unlike the /gb/ URL used on the English pages.
const APP_STORE_URL = 'https://apps.apple.com/app/id6759859240'

// The homepage's download button and review card, in Tailwind.
const STORE_BUTTON =
  'inline-flex min-h-12 items-center rounded-xl bg-[#f2f2f7] px-6 text-base font-semibold text-black transition [text-decoration:none] hover:-translate-y-px'
const CARD = 'rounded-xl bg-[#1c1c1e] p-5'
const H2 =
  'mt-20 font-display text-2xl font-bold tracking-tight text-white sm:text-[1.75rem]'

export interface LandingStrings {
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
  const store = (
    <AppStoreButton
      location={`landing_${strings.langName}`}
      href={APP_STORE_URL}
      className={STORE_BUTTON}
    >
      {strings.cta}
    </AppStoreButton>
  )

  // Laid out like the English homepage: the same bar, a bold centred headline
  // over the download button, then the same dark cards.
  return (
    <div className="min-h-full bg-black">
      <div className="mx-auto max-w-[68rem] px-6 pb-20">
        <header className="flex items-center justify-between gap-4 py-5">
          <Link href="/" aria-label="PhoneRepairPOS">
            <Logo />
          </Link>
          <Link
            href="/"
            className="py-2 text-sm text-gray-400 transition [text-decoration:none] hover:text-white"
          >
            {strings.inEnglish}
          </Link>
        </header>

        <main>
          <div className="mx-auto max-w-3xl pt-10 text-center sm:pt-14">
            <h1 className="font-display text-4xl/[1.08] font-bold tracking-tight text-balance text-white sm:text-5xl/[1.08]">
              {strings.heroTitle}
            </h1>
            <p className="mt-5 text-lg/8 text-balance text-gray-400">
              {strings.heroSubtitle}
            </p>
            <div className="mt-8">{store}</div>
          </div>

          <h2 className={H2}>{strings.featuresHeading}</h2>
          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {strings.features.map((f) => (
              <div key={f.title} className={CARD}>
                <h3 className="font-semibold text-white">{f.title}</h3>
                <p className="mt-2 text-[0.9375rem]/6 text-gray-400">
                  {f.body}
                </p>
              </div>
            ))}
          </div>

          <h2 className={H2}>{strings.stepsHeading}</h2>
          <ol className="mt-6 grid gap-3 lg:grid-cols-3">
            {strings.steps.map((s, i) => (
              <li key={s.title} className={CARD}>
                <p className="text-sm font-medium text-gray-400">{i + 1}</p>
                <h3 className="mt-1 font-semibold text-white">{s.title}</h3>
                <p className="mt-2 text-[0.9375rem]/6 text-gray-400">
                  {s.body}
                </p>
              </li>
            ))}
          </ol>

          <h2 className={H2}>{strings.faqHeading}</h2>
          <dl className="mt-6 grid gap-x-10 gap-y-8 lg:grid-cols-3">
            {strings.faq.map((item) => (
              <div key={item.q}>
                <dt className="font-semibold text-white">{item.q}</dt>
                <dd className="mt-2 text-[0.9375rem]/6 text-gray-400">
                  {item.a}
                </dd>
              </div>
            ))}
          </dl>

          <div className="mt-20 text-center">
            <p className="mx-auto max-w-xl text-lg/8 text-balance text-gray-300">
              {strings.footerNote}
            </p>
            <div className="mt-6">{store}</div>
          </div>
        </main>
      </div>
    </div>
  )
}
