import { SiteHeader } from '@/components/SiteHeader'

export default function BlogLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="relative min-h-full bg-black">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-80 bg-gradient-to-b from-white/5 to-transparent" />
      <div className="relative mx-auto max-w-5xl px-6 py-16 sm:py-24">
        <SiteHeader current="/blog" />
        <main className="typography">{children}</main>
      </div>
    </div>
  )
}
