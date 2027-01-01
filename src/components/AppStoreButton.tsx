'use client'

import { APP_STORE_URL } from '@/lib/appStore'

// The QR code can't be tracked, so this button is the only App Store click
// GA4 sees from the homepage.
export function AppStoreButton({
  location,
  href = APP_STORE_URL,
  className,
  children,
}: {
  location: string
  /** Defaults to the English storefront link. */
  href?: string
  className?: string
  children: React.ReactNode
}) {
  return (
    <a
      href={href}
      className={className}
      onClick={() =>
        window.gtag?.('event', 'app_store_click', { link_location: location })
      }
    >
      {children}
    </a>
  )
}
