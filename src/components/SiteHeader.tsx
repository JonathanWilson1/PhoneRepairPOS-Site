import Link from 'next/link'

import { Logo } from '@/components/Logo'

const links = [
  ['/blog', 'Blog'],
  ['/templates', 'Free templates'],
] as const

/**
 * The header every page but the homepage shares: the logo on the left (home),
 * the same two links the homepage has on the right. One bar, so moving between
 * pages never rearranges the navigation.
 */
export function SiteHeader({
  current,
  className = 'mb-16',
}: {
  current?: (typeof links)[number][0]
  className?: string
}) {
  return (
    <header
      className={`flex items-center justify-between gap-4 print:hidden ${className}`}
    >
      <Link href="/" aria-label="PhoneRepairPOS home">
        <Logo />
      </Link>
      <nav className="flex gap-5 text-sm whitespace-nowrap text-gray-400">
        {links.map(([href, label]) => (
          <Link
            key={href}
            href={href}
            aria-current={current === href ? 'page' : undefined}
            className={`py-2 transition [text-decoration:none] hover:text-white ${current === href ? 'text-white' : ''}`}
          >
            {label}
          </Link>
        ))}
      </nav>
    </header>
  )
}
