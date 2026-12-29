'use client'

import { APP_STORE_URL } from '@/lib/appStore'

// The QR code can't be tracked, so this button is the only App Store click
// GA4 sees from the homepage.
export function AppStoreButton({
  location,
  className,
  children,
}: {
  location: string
  className?: string
  children: React.ReactNode
}) {
  return (
    <a
      href={APP_STORE_URL}
      className={className}
      onClick={() =>
        window.gtag?.('event', 'app_store_click', { link_location: location })
      }
    >
      {children}
    </a>
  )
}
