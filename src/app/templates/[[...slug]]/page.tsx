import { type Metadata } from 'next'
import Link from 'next/link'

// The printable templates were removed in the 2027 redesign, but Google and
// old links still hold these URLs. GitHub Pages cannot send a 301, so each
// one is exported as a page with an instant meta refresh to the homepage,
// which Google treats as a permanent redirect. next/navigation's redirect()
// is no use here: in a static export it only runs in the browser.
const oldPaths = [
  [],
  ['repair-ticket-template'],
  ['phone-repair-intake-form'],
  ['repair-price-list-template'],
]

export const dynamicParams = false

export function generateStaticParams() {
  return oldPaths.map((slug) => ({ slug }))
}

export const metadata: Metadata = {
  alternates: { canonical: 'https://phonerepairpos.app' },
}

export default function TemplatesRedirect() {
  return (
    <div className="mx-auto max-w-2xl px-6 py-24 text-white">
      {/* React 19 moves this tag into <head> in the exported HTML. */}
      <meta httpEquiv="refresh" content="0;url=https://phonerepairpos.app/" />
      <p>
        This page has moved.{' '}
        <Link href="/">Go to the PhoneRepairPOS homepage</Link>.
      </p>
    </div>
  )
}
