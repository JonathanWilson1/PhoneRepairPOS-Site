import { AppStoreButton } from '@/components/AppStoreButton'
import { STORE_BUTTON_CLASS } from '@/lib/appStore'

// The end-of-post pitch: the homepage's card, button and (on a screen wide
// enough that the reader is not already on their phone) its QR code.
export function BlogCTA() {
  return (
    <div className="clear-both mt-8 mb-12 flex items-center justify-between gap-8 rounded-xl bg-[#1c1c1e] p-6 sm:px-8">
      <div>
        <h3 className="font-display text-xl font-bold tracking-tight text-white [&]:!mt-0">
          Ready to ditch the spreadsheets?
        </h3>
        <p className="text-sm/6 text-gray-300 [&]:!mt-2">
          PhoneRepairPOS is built specifically for phone repair shops. Manage
          tickets, track repairs, and get paid, on iPhone and iPad. No sales
          call and no sign-up.
        </p>
        <div className="mt-4">
          <AppStoreButton location="blog_cta" className={STORE_BUTTON_CLASS}>
            Download on the App Store
          </AppStoreButton>
        </div>
      </div>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/app-store-qr.svg"
        alt="QR code that opens PhoneRepairPOS on the App Store"
        width={112}
        height={112}
        className="hidden size-28 shrink-0 rounded-lg bg-white p-2 md:block [&]:!m-0"
      />
    </div>
  )
}
