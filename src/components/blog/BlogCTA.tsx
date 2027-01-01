import { AppStoreButton } from '@/components/AppStoreButton'
import { STORE_BUTTON_CLASS } from '@/lib/appStore'

// The end-of-post pitch: the homepage's card and the homepage's button.
export function BlogCTA() {
  return (
    <div className="not-prose clear-both mt-8 mb-12 rounded-xl bg-[#1c1c1e] p-8 sm:p-10">
      <h3 className="font-display text-2xl font-bold tracking-tight text-white">
        Ready to ditch the spreadsheets?
      </h3>
      <p className="mt-3 text-base/7 text-gray-300">
        PhoneRepairPOS is built specifically for phone repair shops. Manage
        tickets, track repairs, and get paid, on iPhone and iPad. No sales call
        and no sign-up.
      </p>
      <div className="mt-6">
        <AppStoreButton location="blog_cta" className={STORE_BUTTON_CLASS}>
          Download on the App Store
        </AppStoreButton>
      </div>
    </div>
  )
}
