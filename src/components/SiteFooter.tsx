import Link from 'next/link'

import { contactEmail, contactMailto, disclosureLines } from '@/lib/legal'

export function SiteFooter() {
  return (
    <footer
      data-site-footer
      className="relative z-10 border-t border-white/10 bg-black px-6 py-6"
    >
      <div className="mx-auto flex max-w-[68rem] flex-col gap-3 text-xs/5 text-gray-500 lg:flex-row lg:items-start lg:justify-between lg:gap-8">
        {/* The disclosures run on as one line where there is room for it. */}
        <p>{disclosureLines().join(' · ')}</p>

        <nav className="flex gap-5 whitespace-nowrap lg:shrink-0">
          <a href={contactMailto} className="transition hover:text-gray-300">
            {contactEmail}
          </a>
          <Link href="/facts" className="transition hover:text-gray-300">
            Facts
          </Link>
          <Link href="/privacy" className="transition hover:text-gray-300">
            Privacy
          </Link>
          <Link href="/terms" className="transition hover:text-gray-300">
            Terms
          </Link>
        </nav>
      </div>
    </footer>
  )
}
