import { SiteHeader } from '@/components/SiteHeader'

export default function PrivacyLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="min-h-full bg-black">
      <div className="mx-auto max-w-2xl px-6 py-16 sm:py-24">
        <SiteHeader />
        <main className="typography">{children}</main>
      </div>
    </div>
  )
}
