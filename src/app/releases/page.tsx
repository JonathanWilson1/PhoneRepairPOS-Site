import { type Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Release notes',
  description:
    'What is new in each version of Phone Repair POS, newest first.',
  alternates: { canonical: '/releases' },
}

type Release = {
  version: string
  date: string
  status?: string
  items: string[]
}

// Newest first. Mirrors fastlane/metadata/en-GB/release_notes.txt in the app
// repo; add an entry here when a version is submitted to the App Store.
const releases: Release[] = [
  {
    version: '2.2',
    date: 'Coming soon',
    status: 'In review',
    items: [
      'PIN sign-in for your team: give each person a 4-digit PIN and a role, so technicians can’t change prices or settings, or see sales',
      'Every ticket shows who created it and who last edited it',
      'The ticket list is grouped by status, with an Owing filter for finished repairs not yet paid',
      'Tickets can hold a customer’s ID number and address',
      'Tap ? beside a section title for a short explanation',
      'A warning before you delete a ticket that has a payment on it',
      'Fixes for Take Payment on iPad, sync and photos',
    ],
  },
  {
    version: '2.1',
    date: 'December 2026',
    items: [
      'A searchable list of every customer, in Back Office',
      'Pattern locks: draw, replay or type a device’s unlock pattern on the ticket',
      'Proof of pickup: an optional on-screen signature when a device is collected',
      'Edit the estimate and on-site visit after a ticket is created, and start a ticket with nothing filled in',
      'The IMEI or serial now prints on receipts and repair tickets',
      'Delete your account and data from inside the app, plus many fixes, including reopened tickets that went missing',
    ],
  },
  {
    version: '2.0',
    date: 'November 2026',
    items: [
      'Print receipts on a Bluetooth receipt printer, and change what your receipts say',
      'Reminders when a repaired device sits uncollected or a job is stuck waiting on parts',
      'Drive time and distance on every callout, plus a mileage report for your tax return',
      'A payment confirmation showing change due and what’s still owed, with one-tap collection',
      'Photos taken on one device now show on your paired devices',
      'The IMEI or serial is shown on the ticket and editable later, plus many bug fixes',
    ],
  },
]

export default function ReleasesPage() {
  return (
    <>
      <h1 className="font-display text-4xl font-semibold text-white">
        Release notes
      </h1>
      <p className="mt-4 text-gray-400">
        What is new in each version of Phone Repair POS, newest first.
      </p>
      <div className="mt-12 space-y-12">
        {releases.map((r) => (
          <section key={r.version} id={r.version} className="border-t border-white/10 pt-8">
            <h2 className="font-display text-2xl font-semibold text-white">
              Version {r.version}
            </h2>
            <p className="mt-1 text-sm text-gray-500">
              {r.date}
              {r.status ? ` · ${r.status}` : ''}
            </p>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-gray-300">
              {r.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </>
  )
}
