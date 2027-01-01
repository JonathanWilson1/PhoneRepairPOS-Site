'use client'

import { useEffect, useRef, useState } from 'react'

const STORAGE_KEY = 'prpos-cookie-consent'

type Choice = 'granted' | 'denied'

function readStoredChoice(): Choice | null {
  try {
    const value = window.localStorage.getItem(STORAGE_KEY)
    return value === 'granted' || value === 'denied' ? value : null
  } catch {
    // Private mode / storage disabled — treat as no stored choice. The consent
    // default in layout.tsx is 'denied', so nothing is set until they accept.
    return null
  }
}

function applyChoice(choice: Choice) {
  window.gtag?.('consent', 'update', {
    analytics_storage: choice,
  })
}

/**
 * Analytics cookies may not be set before the visitor agrees (PECR reg. 6), so
 * Consent Mode defaults to denied in the root layout and is only upgraded here.
 * Reject is presented as prominently as Accept, which the ICO expects.
 */
export function CookieBanner() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const stored = readStoredChoice()
    if (stored) {
      // Re-assert on every load: Consent Mode state is per-page, not persisted.
      applyChoice(stored)
      return
    }
    setVisible(true)
  }, [])

  // The banner is fixed over the bottom of the page, where the footer's legal
  // disclosures are. Pad the page by its height so they can be scrolled clear.
  const banner = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const node = banner.current
    if (!visible || !node) return
    const pad = () => {
      document.body.style.paddingBottom = `${node.offsetHeight}px`
    }
    pad()
    const observer = new ResizeObserver(pad)
    observer.observe(node)
    return () => {
      observer.disconnect()
      document.body.style.paddingBottom = ''
    }
  }, [visible])

  function choose(choice: Choice) {
    try {
      window.localStorage.setItem(STORAGE_KEY, choice)
    } catch {
      // Choice won't persist, but honour it for this page view.
    }
    applyChoice(choice)
    setVisible(false)
  }

  if (!visible) return null

  return (
    <div
      ref={banner}
      role="dialog"
      aria-live="polite"
      aria-label="Cookie consent"
      className="fixed inset-x-0 bottom-0 z-50 border-t border-white/10 bg-[#1c1c1e] px-4 py-3 shadow-lg sm:px-6 sm:py-4"
    >
      <div className="mx-auto flex max-w-5xl items-center gap-3 sm:items-center sm:justify-between sm:gap-4">
        <p className="text-xs/5 text-gray-300 sm:text-[0.8125rem]/6">
          Analytics cookies help us see how the site is used. They are only set
          if you accept. See our{' '}
          <a href="/privacy" className="underline hover:text-white">
            privacy policy
          </a>
          .
        </p>
        <div className="flex shrink-0 flex-col gap-2 sm:flex-row sm:gap-3">
          {/*
            Reject is given the same size and visual weight as Accept — the ICO
            treats a de-emphasised reject option as consent that is not freely
            given.
          */}
          <button
            type="button"
            onClick={() => choose('denied')}
            className="rounded-md bg-[#f2f2f7] px-4 py-1.5 text-sm font-medium text-black transition hover:bg-white sm:py-2"
          >
            Reject
          </button>
          <button
            type="button"
            onClick={() => choose('granted')}
            className="rounded-md bg-[#f2f2f7] px-4 py-1.5 text-sm font-medium text-black transition hover:bg-white sm:py-2"
          >
            Accept
          </button>
        </div>
      </div>
    </div>
  )
}
