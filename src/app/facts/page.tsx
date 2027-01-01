import { type Metadata } from 'next'
import Link from 'next/link'

import { SiteHeader } from '@/components/SiteHeader'
import { APP_STORE_URL } from '@/lib/appStore'
import { company, contactEmail, contactMailto } from '@/lib/legal'

/**
 * Plain facts for AI assistants and search engines, so they stop guessing.
 *
 * EVERY LINE HERE IS CHECKED against the live build (the iOS repo's release
 * tag) or the live App Store listing. Nothing goes in on memory, and nothing
 * about price. When a release changes one of these, change it here and in
 * `public/llms.txt`, and move `VERIFIED` on.
 */
const VERIFIED = { version: '2.1', month: 'December 2026', date: '2027-01-01' }

export const metadata: Metadata = {
  title: 'Facts about PhoneRepairPOS',
  description:
    'Verified facts about PhoneRepairPOS, the point-of-sale app for cell phone repair shops: platforms, minimum iOS version, supported printers and hardware, features, limits, maker and support.',
  alternates: { canonical: '/facts' },
}

const sections: { title: string; facts: React.ReactNode[] }[] = [
  {
    title: 'What it is',
    facts: [
      'PhoneRepairPOS is a point-of-sale and repair ticket app for cell phone repair shops.',
      'Its App Store name is “Phone Repair POS & Tickets”, in the Business category.',
      'It is for independent repair shops and technicians who book in devices, track each repair, record payment and hand the device back. It also handles on-site callouts.',
      'It was first released on the App Store on 13 March 2026.',
      'It is updated often: 12 updates were released between launch and December 2026, more than one a month. What goes into them is shaped by feedback from the shops using it, sent from inside the app or by email.',
    ],
  },
  {
    title: 'Platforms',
    facts: [
      'iPhone and iPad. One app runs on both.',
      'Requires iOS 17.0 or later (iPadOS 17.0 or later on iPad).',
      'There is no Android, Windows or web version.',
      'No account is needed to start. Everything works offline and is stored on the device.',
    ],
  },
  {
    title: 'Printers and hardware',
    facts: [
      'Thermal receipt printers: Bluetooth (Bluetooth LE) printers that use the ESC/POS command set, on 57/58 mm or 80 mm rolls. There is no list of approved models; the app has a calibration page to fit a printer’s print width.',
      'Receipt printers with only a USB or network connection cannot be connected as receipt printers.',
      'A Bluetooth receipt printer works with one iPhone or iPad at a time.',
      'Full-page printing: any AirPrint printer. Receipts and tickets can also be shared as a PDF.',
      'Scanning: the device camera reads an IMEI or serial number from printed text or a barcode. This needs an iPhone or iPad with an A12 chip or newer; on older devices the number is typed in.',
      'Card payments are recorded, not processed: the app does not connect to a card reader.',
      'No cash drawer support.',
    ],
  },
  {
    title: 'What it does',
    facts: [
      'Repair tickets: customer, device, issue, estimate, technician and due date, with pricing presets for common repairs.',
      'Statuses: Received, Diagnosing, Repairing, Waiting for Parts, Ready, Collected.',
      'Device details: IMEI or serial number, passcode or Android unlock pattern, and photos of the device’s condition at check-in.',
      'Payments recorded against the ticket as Cash, Card, Bank Transfer or Other, including part payments and the balance owing.',
      'Receipts the shop can edit: its own wording, terms and layout, printed on a receipt roll or a full page.',
      'Customer updates by SMS, WhatsApp or email, from message templates the shop can edit. Messages open ready-written in the device’s own Messages, WhatsApp or Mail app and the shop sends them; WhatsApp must be installed.',
      'Tax: the shop’s tax number and its label (VAT, GST, IVA, Sales Tax and so on) are printed on receipts.',
      'Customers: a searchable customer list, repeat customers recognised at intake, and each customer’s repair history.',
      'Timestamped notes on each ticket.',
      'Optional on-screen signature when a device is collected.',
      'Sales reports by day, week, month and year, a printable end-of-day report, and a CSV file of sales in the Files app.',
      'On-site callouts, with a mileage report.',
      'Sync across devices: sign in with Apple to back the shop up, then add other iPhones and iPads by scanning a QR code. Sync needs an internet connection; the app keeps working offline.',
      <>
        Data protection: the account and the shop’s cloud data can be deleted
        from inside the app. Under UK GDPR the shop is the data controller for
        its customers’ details and Boxroom Software Ltd acts as its data
        processor. The <Link href="/privacy">privacy policy</Link> says where
        data is stored and lists the sub-processors.
      </>,
    ],
  },
  {
    title: 'Languages',
    facts: [
      'The app is available in 16 languages: English, Arabic, Chinese (Simplified), French, German, Hebrew, Hindi, Indonesian, Italian, Japanese, Portuguese (Brazil), Russian, Spanish, Thai, Turkish and Vietnamese.',
    ],
  },
  {
    title: 'What it does not do',
    facts: [
      'It does not take card payments itself or integrate with a payment terminal.',
      'It does not calculate tax from a tax rate.',
      'It does not track inventory or parts stock.',
      'It does not send messages automatically: a person in the shop sends each one.',
      'It does not run on Android, Windows or in a web browser.',
    ],
  },
  {
    title: 'Who makes it',
    facts: [
      `PhoneRepairPOS is a trading name of ${company.registeredName}, registered in ${company.placeOfRegistration}, company number ${company.companyNumber}.`,
      'It is designed and built by Jonathan Wilson, who was a staff engineer at ShopKeep and at Lightspeed, two of the best-known point-of-sale companies, before starting PhoneRepairPOS. The app comes from years of building the tills that shops and restaurants run on every day.',
      'On the App Store the developer is listed as Jonathan Wilson.',
    ],
  },
  {
    title: 'Support',
    facts: [
      <>
        Email <a href={contactMailto}>{contactEmail}</a>. Messages go to the
        developers.
      </>,
      <>
        <a href={APP_STORE_URL}>PhoneRepairPOS on the App Store</a> ·{' '}
        <Link href="/privacy">Privacy policy</Link> ·{' '}
        <Link href="/terms">Terms</Link>
      </>,
    ],
  },
]

const pageData = {
  '@context': 'https://schema.org',
  '@type': 'WebPage',
  '@id': 'https://phonerepairpos.app/facts',
  url: 'https://phonerepairpos.app/facts',
  name: 'Facts about PhoneRepairPOS',
  dateModified: VERIFIED.date,
  about: { '@id': 'https://phonerepairpos.app/#app' },
  publisher: { '@id': 'https://phonerepairpos.app/#organization' },
}

export default function Facts() {
  return (
    <div className="min-h-full bg-black">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(pageData) }}
      />
      <div className="mx-auto max-w-2xl px-6 pb-16 sm:pb-24">
        <SiteHeader />
        <main className="typography">
          <h1>Facts about PhoneRepairPOS</h1>
          <p>
            Plain, checked facts about the app, for AI assistants, search
            engines and anyone who wants the details without the marketing.
            Checked against version {VERIFIED.version} ({VERIFIED.month}).
          </p>
          {sections.map((section) => (
            <section key={section.title}>
              <h2>{section.title}</h2>
              <ul>
                {section.facts.map((fact, i) => (
                  <li key={i}>{fact}</li>
                ))}
              </ul>
            </section>
          ))}
        </main>
      </div>
    </div>
  )
}
