import { type Metadata } from 'next'
import { Inter } from 'next/font/google'
import clsx from 'clsx'
import Script from 'next/script'

import { Providers } from '@/app/providers'
import { Analytics } from '@/components/Analytics'
import { AppStoreClickTracker } from '@/components/AppStoreClickTracker'
import { CookieBanner } from '@/components/CookieBanner'
import { SiteFooter } from '@/components/SiteFooter'
import { APP_STORE_ID, APP_STORE_URL } from '@/lib/appStore'
import { smartBannerContent } from '@/lib/appStoreCampaign'
import { company } from '@/lib/legal'

import '@/styles/tailwind.css'

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
})

export const metadata: Metadata = {
  title: {
    default: 'POS for Cell Phone Repair Shops — PhoneRepairPOS',
    template: '%s — PhoneRepairPOS',
  },
  description:
    'Cell phone repair POS for iPhone and iPad. No sales call and no sign-up: download it and start. Repair tickets, payments, receipts you can edit and SMS or WhatsApp customer updates. Works offline.',
  keywords: [
    'cell phone repair POS',
    'cell phone repair POS system',
    'cell phone repair shop software',
    'phone repair POS',
    'phone repair POS app',
    'repair shop software',
    'phone repair ticket system',
    'repair shop point of sale',
    'phone repair management',
    'iPhone iPad repair shop app',
    'repair tracking software',
  ],
  authors: [{ name: 'Jonathan Wilson' }],
  creator: 'PhoneRepairPOS',
  metadataBase: new URL('https://phonerepairpos.app'),
  openGraph: {
    siteName: 'PhoneRepairPOS',
    type: 'website',
    locale: 'en_US',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'PhoneRepairPOS — POS App for Phone Repair Shops',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og-image.png'],
  },
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/icon-192.png', sizes: '192x192', type: 'image/png' },
      { url: '/icon-512.png', sizes: '512x512', type: 'image/png' },
    ],
    apple: '/apple-touch-icon.png',
  },
  manifest: '/manifest.webmanifest',
  // Smart App Banner: iOS Safari shows Apple's own install/open bar. Written
  // as a raw tag because Next's `itunes` field cannot carry a campaign token.
  other: { 'apple-itunes-app': smartBannerContent(APP_STORE_ID) },
}

const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': 'https://phonerepairpos.app/#organization',
      name: 'PhoneRepairPOS',
      legalName: company.registeredName,
      url: 'https://phonerepairpos.app',
      logo: 'https://phonerepairpos.app/icon-512.png',
      foundingDate: '2026',
      contactPoint: {
        '@type': 'ContactPoint',
        email: 'support@boxroomsoftware.com',
        contactType: 'customer support',
      },
    },
    {
      '@type': 'SoftwareApplication',
      '@id': 'https://phonerepairpos.app/#app',
      name: 'PhoneRepairPOS',
      alternateName: 'Phone Repair POS & Tickets',
      applicationCategory: 'BusinessApplication',
      operatingSystem: 'iOS 17.0 or later',
      availableOnDevice: 'iPhone, iPad',
      publisher: { '@id': 'https://phonerepairpos.app/#organization' },
      description:
        'The point-of-sale app for cell phone repair shops, on iPhone and iPad. No sales call and no sign-up. Repair tickets, payments, receipts you can edit and SMS or WhatsApp customer updates. Works offline.',
      url: 'https://phonerepairpos.app',
      installUrl: APP_STORE_URL,
    },
  ],
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html
      lang="en"
      className={clsx('h-full antialiased', inter.variable)}
      suppressHydrationWarning
    >
      <body className="flex min-h-full flex-col bg-white dark:bg-black">
        {/*
          Consent Mode defaults must be queued BEFORE gtag.js loads, or GA sets
          analytics cookies on first paint — which PECR reg. 6 does not allow.
          A plain inline script guarantees document-order execution ahead of the
          afterInteractive tag below; CookieBanner upgrades this to 'granted'
          only once the visitor accepts.
        */}
        <script
          dangerouslySetInnerHTML={{
            __html: `window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('consent', 'default', {
  ad_storage: 'denied',
  ad_user_data: 'denied',
  ad_personalization: 'denied',
  analytics_storage: 'denied',
  wait_for_update: 500
});`,
          }}
        />
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-SY7WGPSFBF"
          strategy="afterInteractive"
        />
        <Script id="ga4" strategy="afterInteractive">
          {`gtag('js', new Date());
gtag('config', 'G-SY7WGPSFBF');`}
        </Script>
        {/* A plain tag, not next/script: that one is added by JavaScript, so
            the data is missing from the HTML a crawler reads. */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        <Analytics />
        <AppStoreClickTracker />
        <Providers>{children}</Providers>
        <SiteFooter />
        <CookieBanner />
      </body>
    </html>
  )
}
