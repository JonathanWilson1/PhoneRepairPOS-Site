'use client'

import { useEffect, useRef, useState } from 'react'

/*
  A click-through of the real app. Every screen is a capture of the live iOS
  app (seeded demo shop, iPhone, dark), and the tap areas are the positions
  the app's own controls reported when the capture was taken. Nothing is
  rebuilt by hand, so it cannot drift from the app: to refresh it, re-capture.
*/

// Capture size in points (iPhone 17 Pro Max).
const W = 440
const H = 956

type Flags = { paid: boolean; ready: boolean; fresh: boolean }
type Screen =
  | 'list'
  | 'lucy'
  | 'emma'
  | 'aisha'
  | 'david'
  | 'mike'
  | 'more'
  | 'notify'
  | 'pay'
  | 'paid'
  | 'prompt'
  | 'new'
  | 'filled'
  | 'alex'

type Spot = {
  label: string
  at: [number, number, number, number]
  to: Screen
  set?: Partial<Flags>
  say?: string
}

const BACK: [number, number, number, number] = [12, 54, 60, 60]
const ADD: [number, number, number, number] = [358, 872, 60, 64]
const row = (y: number): [number, number, number, number] => [
  24,
  y - 42,
  392,
  80,
]

function image(screen: Screen, f: Flags) {
  switch (screen) {
    case 'list':
      if (f.fresh) return 'list-new'
      if (f.paid && f.ready) return 'list-both'
      if (f.paid) return 'list-paid'
      return f.ready ? 'list-ready' : 'list'
    case 'lucy':
      return f.paid ? 'lucy-paid' : 'lucy'
    case 'emma':
      return f.ready ? 'emma-ready' : 'emma'
    default:
      return screen
  }
}

const ALT: Record<Screen, string> = {
  list: 'The ticket list: every repair in the shop, grouped by stage.',
  lucy: 'Lucy Taylor’s ticket: an iPhone 15, ready for collection.',
  emma: 'Emma Williams’s ticket: an iPhone 13 with water damage.',
  aisha: 'Aisha Okafor’s ticket: an iPhone 15 Plus.',
  david: 'David Brown’s ticket: an iPad Air 5, waiting for parts.',
  mike: 'Mike Chen’s ticket: a Samsung Galaxy S24.',
  more: 'The ticket’s More menu, with Notify Customer.',
  notify:
    'Notify Customer: the ready-for-collection message, with SMS, WhatsApp and Email.',
  pay: 'Take Payment: $160.00 by card, with a keypad.',
  paid: 'Payment taken: paid $160.00 by card.',
  prompt: 'The ticket moved to Ready, asking whether to notify the customer.',
  new: 'New Repair Job: an empty form.',
  filled: 'New Repair Job, filled in for Alex Morgan’s iPhone 15 Pro.',
  alex: 'The new ticket for Alex Morgan, in Received.',
}

// Where each ticket sits in each version of the list (the row's y, in points).
const ROWS: Record<string, Partial<Record<Screen, number>>> = {
  list: { lucy: 228, emma: 366, aisha: 466, david: 624, mike: 763 },
  'list-paid': { lucy: 228, emma: 366, aisha: 466, david: 624, mike: 763 },
  'list-ready': { emma: 228, lucy: 328, aisha: 466, david: 624, mike: 763 },
  'list-both': { emma: 228, lucy: 328, aisha: 466, david: 624, mike: 763 },
  'list-new': { alex: 228 },
}

function spots(screen: Screen, f: Flags): Spot[] {
  const back: Spot = { label: 'Back to the ticket list', at: BACK, to: 'list' }
  switch (screen) {
    case 'list':
      return [
        ...Object.entries(ROWS[image('list', f)]).map(([to, y]) => ({
          label: `Open ${to[0].toUpperCase()}${to.slice(1)}’s ticket`,
          at: row(y),
          to: to as Screen,
        })),
        { label: 'New ticket', at: ADD, to: 'new' },
      ]
    case 'lucy':
      return [
        back,
        ...(f.paid
          ? []
          : [
              {
                label: 'Take payment',
                at: [24, 852, 392, 68],
                to: 'pay',
              } as Spot,
            ]),
        // The menu was captured before payment, so it is offered only then.
        ...(f.paid
          ? []
          : [{ label: 'More', at: [333, 319, 73, 48], to: 'more' } as Spot]),
      ]
    case 'emma':
      return [
        back,
        ...(f.ready
          ? []
          : [
              {
                label: 'Move to Ready',
                at: [40, 319, 287, 48],
                to: 'prompt',
                set: { ready: true },
              } as Spot,
            ]),
      ]
    case 'aisha':
    case 'david':
    case 'mike':
    case 'alex':
      return [back]
    case 'more':
      return [
        { label: 'Notify customer', at: [150, 375, 250, 50], to: 'notify' },
        { label: 'Close the menu', at: [0, 0, W, H], to: 'lucy' },
      ]
    case 'notify':
      return [
        ...(['SMS', 'WhatsApp', 'Email'] as const).map((channel, i) => ({
          label: `Send by ${channel}`,
          at: [40, 730 + i * 52, 360, 44] as Spot['at'],
          to: 'lucy' as Screen,
          say: `Demo only: no ${channel} was sent`,
        })),
        { label: 'Close', at: [0, 0, W, 470], to: 'lucy' },
      ]
    case 'pay':
      return [
        {
          label: 'Take payment, $160.00',
          at: [16, 848, 408, 68],
          to: 'paid',
          set: { paid: true },
        },
        { label: 'Cancel', at: BACK, to: 'lucy' },
      ]
    case 'paid':
      return [{ label: 'Back to ticket', at: [24, 836, 392, 68], to: 'lucy' }]
    case 'prompt':
      return [{ label: 'Not now', at: [70, 506, 152, 64], to: 'emma' }]
    case 'new':
      return [
        { label: 'Cancel', at: BACK, to: 'list' },
        { label: 'Fill in the form', at: [0, 120, W, H - 120], to: 'filled' },
      ]
    case 'filled':
      return [
        { label: 'Cancel', at: BACK, to: 'list' },
        {
          label: 'Create the ticket',
          at: [330, 54, 94, 60],
          to: 'alex',
          set: { fresh: true },
        },
      ]
  }
}

const ALL = [
  'list-paid',
  'list-ready',
  'list-both',
  'list-new',
  'lucy',
  'lucy-paid',
  'emma',
  'emma-ready',
  'aisha',
  'david',
  'mike',
  'more',
  'notify',
  'pay',
  'paid',
  'prompt',
  'new',
  'filled',
  'alex',
]

const START: Flags = { paid: false, ready: false, fresh: false }

export function PhoneDemo() {
  const [screen, setScreen] = useState<Screen>('list')
  const [flags, setFlags] = useState<Flags>(START)
  const [toast, setToast] = useState('')
  const [hint, setHint] = useState(false)
  const used = useRef(false)
  const timers = useRef<number[]>([])

  // Fetch the other screens once the page is idle, so taps are instant.
  useEffect(() => {
    const id = window.setTimeout(() => {
      for (const name of ALL) new Image().src = `/demo/${name}.webp`
    }, 1200)
    return () => window.clearTimeout(id)
  }, [])

  function later(fn: () => void, ms: number) {
    timers.current.push(window.setTimeout(fn, ms))
  }

  function go(spot: Spot) {
    if (!used.current) {
      used.current = true
      ;(window as { gtag?: (...args: unknown[]) => void }).gtag?.(
        'event',
        'demo_interaction',
        { link_location: 'home_hero' },
      )
    }
    if (spot.set) setFlags({ ...flags, ...spot.set })
    setScreen(spot.to)
    setToast(spot.say ?? '')
    if (spot.say) later(() => setToast(''), 2600)
  }

  // A tap that lands on nothing shows where the live parts are.
  function miss() {
    setHint(true)
    later(() => setHint(false), 900)
  }

  const changed = screen !== 'list' || flags.paid || flags.ready || flags.fresh
  const name = image(screen, flags)

  return (
    <div className="demo-wrap">
      <div className="demo">
        <div className={hint ? 'demo-screen is-hint' : 'demo-screen'}>
          <img
            key={name}
            src={`/demo/${name}.webp`}
            alt={ALT[screen]}
            width={W}
            height={H}
            onClick={miss}
          />
          {/* Later spots sit under earlier ones, so list the catch-alls last. */}
          {spots(screen, flags)
            .slice()
            .reverse()
            .map((spot) => (
              <button
                key={`${name}-${spot.label}`}
                type="button"
                aria-label={spot.label}
                className={
                  spot.at[2] >= W - 1 ? 'demo-spot is-wide' : 'demo-spot'
                }
                style={{
                  left: `${(spot.at[0] / W) * 100}%`,
                  top: `${(spot.at[1] / H) * 100}%`,
                  width: `${(spot.at[2] / W) * 100}%`,
                  height: `${(spot.at[3] / H) * 100}%`,
                }}
                onClick={() => go(spot)}
              />
            ))}
          <p className="demo-toast" role="status">
            {toast}
          </p>
        </div>
      </div>
      <button
        type="button"
        className="demo-reset"
        disabled={!changed}
        onClick={() => {
          setFlags(START)
          setScreen('list')
        }}
      >
        Start again
      </button>
    </div>
  )
}
