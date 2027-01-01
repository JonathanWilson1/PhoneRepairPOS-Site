/**
 * Apple campaign links: App Store Connect (App Analytics > Acquisition >
 * Campaigns) attributes an install to a campaign only when the link carries
 * both `pt` (the developer account's provider ID) and `ct` (campaign token).
 */

// The provider ID shown in App Store Connect's campaign link generator.
// While this is empty, links carry `ct` only and Apple reports no campaign.
// It belongs to the developer account, so it changes if the app is transferred.
export const APP_STORE_PROVIDER_ID = ''

// Apple rejects campaign tokens longer than this.
const MAX_TOKEN_LENGTH = 40

/**
 * The campaign token for a page: its last path segment, or `home`.
 * `/blog/repairdesk-alternatives` -> `repairdesk-alternatives`.
 */
export function campaignToken(pathname: string): string {
  const segments = pathname
    .replace(/\.html$/, '')
    .split('/')
    .filter(Boolean)
  const last = segments[segments.length - 1] ?? 'home'
  const token = last.toLowerCase().replace(/[^a-z0-9-]/g, '-')
  return token.slice(0, MAX_TOKEN_LENGTH)
}

/** Adds the campaign parameters to an App Store URL, replacing any present. */
export function tagAppStoreUrl(href: string, token: string): string {
  const url = new URL(href)
  if (APP_STORE_PROVIDER_ID) url.searchParams.set('pt', APP_STORE_PROVIDER_ID)
  url.searchParams.set('ct', token)
  url.searchParams.set('mt', '8')
  return url.toString()
}
