'use client'

import { useEffect } from 'react'

import { campaignToken, tagAppStoreUrl } from '@/lib/appStoreCampaign'

function appStoreAnchor(target: EventTarget | null): HTMLAnchorElement | null {
  if (!(target instanceof Element)) return null
  const anchor = target.closest('a[href]')
  if (!(anchor instanceof HTMLAnchorElement)) return null
  return anchor.hostname === 'apps.apple.com' ? anchor : null
}

/**
 * Every App Store link on the site, whichever component or MDX file renders
 * it, is handled here by one delegated listener, so a new link needs no wiring.
 *
 * - Tagging: the href gains Apple campaign parameters naming the page it sits
 *   on, so App Store Connect can attribute installs to the page.
 * - Event: a click fires `app_store_click` in GA4. Read it by `pagePath`.
 */
export function AppStoreClickTracker() {
  useEffect(() => {
    function tag(event: Event) {
      const anchor = appStoreAnchor(event.target)
      if (!anchor) return null
      const token = campaignToken(window.location.pathname)
      anchor.href = tagAppStoreUrl(anchor.href, token)
      return { anchor, token }
    }

    function track(event: MouseEvent) {
      // auxclick also fires for the right button; only the middle one opens.
      if (event.type === 'auxclick' && event.button !== 1) return
      const tagged = tag(event)
      if (!tagged) return
      window.gtag?.('event', 'app_store_click', {
        campaign_token: tagged.token,
        link_text: tagged.anchor.textContent?.trim().slice(0, 100) ?? '',
        // Which button on the page, where the link says (see AppStoreButton).
        link_location: tagged.anchor.dataset.linkLocation ?? '',
      })
    }

    // pointerdown and contextmenu tag the link before "open in new tab" or
    // "copy link" can read the href; click and auxclick are the real opens.
    document.addEventListener('pointerdown', tag, true)
    document.addEventListener('contextmenu', tag, true)
    document.addEventListener('click', track, true)
    document.addEventListener('auxclick', track, true)
    return () => {
      document.removeEventListener('pointerdown', tag, true)
      document.removeEventListener('contextmenu', tag, true)
      document.removeEventListener('click', track, true)
      document.removeEventListener('auxclick', track, true)
    }
  }, [])

  return null
}
