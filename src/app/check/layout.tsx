import type { Metadata } from 'next'

// The page is a client component, which cannot export metadata, so the
// noindex for this internal test page lives here.
export const metadata: Metadata = {
  robots: { index: false, follow: false },
}

export default function CheckLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return children
}
