import { SiteHeader } from '@/components/SiteHeader'

export default function BlogLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="relative min-h-full bg-black">
      <div className="relative mx-auto max-w-5xl px-6 pb-16 sm:pb-24">
        <SiteHeader current="/blog" />
        <main className="typography">{children}</main>
      </div>
    </div>
  )
}
