import { APP_STORE_URL } from '@/lib/appStore'

/*
  The App Store link. AppStoreClickTracker (in the root layout) sends the one
  `app_store_click` event for it and reads `location` from the data attribute,
  so nothing is sent from here. The QR code can't be tracked at all.
*/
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
    <a href={href} className={className} data-link-location={location}>
      {children}
    </a>
  )
}
