'use client'

import { useEffect, useRef, useState } from 'react'

import { type DemoFeatureKey, type DemoLabels } from '@/lib/demoLabels'

/*
  A click-through of the real app. Every screen is a capture of the live iOS
  app (seeded demo shop, iPhone, dark), and the tap areas are the positions
  the app's own controls reported when the capture was taken. Nothing is
  rebuilt by hand, so it cannot drift from the app: to refresh it, re-capture.
*/

// Capture size in points (iPhone 17 Pro Max).
const W = 440

/*
  The captures keep their file names when they are re-shot, and a browser that
  holds an old one draws it against the new hit areas. Bump this whenever any
  file in public/demo changes.
*/
const SHOTS = 3
const shot = (name: string) => `/demo/${name}.webp?v=${SHOTS}`
const H = 956

type Flags = { paid: boolean; ready: boolean; fresh: boolean; gone: boolean }
type Rect = [number, number, number, number]

const FILTERS = [
  'received',
  'diagnosing',
  'repairing',
  'waiting',
  'ready',
  'collected',
  'owing',
] as const
type Filter = (typeof FILTERS)[number]
type Ticket =
  | 'lucy'
  | 'emma'
  | 'aisha'
  | 'david'
  | 'mike'
  | 'marco'
  | 'sarah'
  | 'priya'
  | 'alex'
type Screen =
  | 'list'
  | Filter
  | Ticket
  | 'menu'
  | 'search'
  | 'found'
  | 'more'
  | 'notify'
  | 'notify-emma'
  | 'actions'
  | 'print'
  | 'customer'
  | 'edit'
  | 'pay'
  | 'paid'
  | 'prompt'
  | 'new'
  | 'filled'
  | 'shop'
  | 'sales'
  | 'printer'
  | 'receipt'
  | 'receipt-edit'
  | 'reports'

type Spot = {
  label: string
  at: Rect
  to: Screen
  set?: Partial<Flags>
  say?: string
}

const BACK: Rect = [12, 54, 60, 60]
const ADD: Rect = [358, 872, 60, 64]
const OFFICE: Rect = [368, 54, 60, 60]
const row = (y: number): Rect => [24, y - 42, 392, 80]
const isFilter = (s: Screen): s is Filter =>
  (FILTERS as readonly string[]).includes(s)
const cap = (s: string) => s[0].toUpperCase() + s.slice(1)

function image(screen: Screen, f: Flags) {
  switch (screen) {
    case 'list':
      if (f.fresh) return 'list-new'
      if (f.gone) return f.ready ? 'list-ready-gone' : 'list-gone'
      if (f.paid && f.ready) return 'list-both'
      if (f.paid) return 'list-paid'
      return f.ready ? 'list-ready' : 'list'
    case 'lucy':
      if (f.gone) return f.paid ? 'lucy-gone-paid' : 'lucy-gone'
      return f.paid ? 'lucy-paid' : 'lucy'
    case 'emma':
      return f.ready ? 'emma-ready' : 'emma'
    default:
      return isFilter(screen) ? `filter-${screen}` : screen
  }
}

const FILTER_ALT: Record<Filter, string> = {
  received: 'Tickets filtered to Received: booked in, not looked at yet.',
  diagnosing: 'Tickets filtered to Diagnosing.',
  repairing: 'Tickets filtered to Repairing: on the bench now.',
  waiting: 'Tickets filtered to Waiting for Parts.',
  ready: 'Tickets filtered to Ready: fixed and waiting for the customer.',
  collected: 'Tickets filtered to Collected: handed back to the customer.',
  owing: 'Tickets filtered to Owing: $160.00 owed in total.',
}

const ALT: Record<Exclude<Screen, Filter>, string> = {
  list: 'The ticket list: every repair in the shop, grouped by stage.',
  lucy: 'Lucy Taylor’s ticket: an iPhone 15 with shattered back glass.',
  emma: 'Emma Williams’s ticket: an iPhone 13 with water damage.',
  aisha: 'Aisha Okafor’s ticket: an iPhone 15 Plus.',
  david: 'David Brown’s ticket: an iPad Air 5, waiting for parts.',
  mike: 'Mike Chen’s ticket: a Samsung Galaxy S24.',
  marco: 'Marco Rossi’s ticket: a OnePlus 12 whose rear camera will not focus.',
  sarah: 'Sarah Johnson’s ticket: an iPhone 14 Pro with a cracked screen.',
  priya:
    'Priya Sharma’s ticket: an iPhone 16 with an unresponsive home button.',
  alex: 'The new ticket for Alex Morgan, in Received.',
  menu: 'The filter menu: every stage with its ticket count.',
  search: 'Ticket search, with the keyboard up.',
  found: 'Search results for “iPhone”.',
  more: 'The ticket’s More menu, with Notify Customer.',
  notify:
    'Notify Customer: the ready-for-collection message, with SMS, WhatsApp and Email.',
  'notify-emma':
    'Notify Customer for Emma Williams: the ready-for-collection message, with SMS, WhatsApp and Email.',
  actions:
    'The ticket’s actions menu: Share Receipt, Return Without Charge, Delete Ticket.',
  print: 'Printing: set up a receipt printer, or print a full page.',
  customer: 'Lucy Taylor’s customer page, with her repair history.',
  edit: 'Editing the ticket: device, issue, technician, due date and estimate.',
  pay: 'Take Payment: $160.00 by card, with a keypad.',
  paid: 'Payment taken: paid $160.00 by card.',
  prompt: 'The ticket moved to Ready, asking whether to notify the customer.',
  new: 'New Repair Job: an empty form.',
  filled: 'New Repair Job, filled in for Alex Morgan’s iPhone 15 Pro.',
  shop: 'Back Office, Shop: the shop’s name, email and tax details.',
  sales: 'Back Office, Sales: reports, pickup signatures and sales data.',
  printer:
    'Back Office, Printer: receipt content, Bluetooth printers and AirPrint.',
  receipt:
    'Receipt content: a preview of the shop’s receipt, with paper size and an Edit button.',
  'receipt-edit': 'Editing the receipt: the shop’s own wording and layout.',
  reports: 'Sales reports: takings by day, week, month and year.',
}

// Where each ticket sits in each list image (the row's y, in points).
const ROWS: Record<string, Partial<Record<Ticket, number>>> = {
  list: {
    lucy: 228,
    emma: 367,
    aisha: 467,
    david: 625,
    mike: 763,
    marco: 863,
    sarah: 1002,
    priya: 1102,
  },
  'list-paid': {
    lucy: 228,
    emma: 367,
    aisha: 467,
    david: 625,
    mike: 763,
    marco: 863,
    sarah: 1002,
    priya: 1102,
  },
  'list-ready': {
    emma: 228,
    lucy: 329,
    aisha: 467,
    david: 625,
    mike: 763,
    marco: 864,
    sarah: 1002,
    priya: 1102,
  },
  'list-both': {
    emma: 228,
    lucy: 329,
    aisha: 467,
    david: 625,
    mike: 763,
    marco: 864,
    sarah: 1002,
    priya: 1102,
  },
  'list-gone': {
    emma: 228,
    aisha: 329,
    david: 487,
    mike: 625,
    marco: 725,
    sarah: 864,
    priya: 964,
  },
  'list-ready-gone': {
    emma: 228,
    aisha: 387,
    david: 545,
    mike: 683,
    marco: 783,
    sarah: 921,
    priya: 1022,
  },
  'list-new': { alex: 228 },
  'filter-received': {},
  'filter-diagnosing': { mike: 187 },
  'filter-repairing': { emma: 187, aisha: 288 },
  'filter-waiting': { david: 187 },
  'filter-ready': { lucy: 187 },
  'filter-collected': {},
  'filter-owing': { lucy: 228 },
  found: { lucy: 174, emma: 312, aisha: 412 },
}

/*
  The full ticket list is taller than the screen, so it scrolls: each of these
  is the whole list stitched from captures taken at the top and the bottom,
  with its height in points. The status bar and the bars at the bottom stay
  put, so they are a separate image laid over the top.
*/
const TALL: Record<string, { h: number; bars: string }> = {
  list: { h: 1289.67, bars: 'bars' },
  'list-paid': { h: 1289.67, bars: 'bars' },
  'list-ready': { h: 1289.67, bars: 'bars-ready' },
  'list-both': { h: 1289.67, bars: 'bars-ready' },
  'list-gone': { h: 1151.67, bars: 'bars-gone' },
  'list-ready-gone': { h: 1209.33, bars: 'bars-gone' },
}

// The filter chips scroll, so each image has them in a different place: [x, width].
type Chip = 'list' | Filter
const CHIPS: Record<Chip, Partial<Record<Chip, [number, number]>>> = {
  list: {
    list: [16, 133],
    received: [157, 48],
    diagnosing: [213, 44],
    repairing: [265, 49],
    waiting: [322, 45],
    ready: [375, 44],
  },
  received: {
    list: [16, 41],
    received: [65, 140],
    diagnosing: [212, 44],
    repairing: [265, 49],
    waiting: [322, 45],
    ready: [375, 44],
  },
  diagnosing: {
    list: [16, 41],
    received: [65, 48],
    diagnosing: [120, 152],
    repairing: [280, 49],
    waiting: [337, 45],
    ready: [390, 44],
  },
  repairing: {
    list: [0, 33],
    received: [40, 48],
    diagnosing: [96, 44],
    repairing: [148, 143],
    waiting: [299, 45],
    ready: [352, 44],
    collected: [404, 36],
  },
  waiting: {
    diagnosing: [14, 44],
    repairing: [66, 49],
    waiting: [123, 193],
    ready: [325, 44],
    collected: [376, 44],
  },
  ready: {
    received: [0, 31],
    diagnosing: [38, 44],
    repairing: [91, 49],
    waiting: [148, 45],
    ready: [201, 114],
    collected: [322, 44],
    owing: [374, 50],
  },
  collected: {
    received: [0, 31],
    diagnosing: [38, 44],
    repairing: [91, 49],
    waiting: [148, 45],
    ready: [201, 44],
    collected: [252, 139],
    owing: [399, 41],
  },
  owing: {
    received: [0, 30],
    diagnosing: [37, 44],
    repairing: [90, 49],
    waiting: [147, 45],
    ready: [200, 44],
    collected: [251, 44],
    owing: [303, 121],
  },
}

const NAMES: Record<Chip, string> = {
  list: 'all active tickets',
  received: 'Received',
  diagnosing: 'Diagnosing',
  repairing: 'Repairing',
  waiting: 'Waiting for Parts',
  ready: 'Ready',
  collected: 'Collected',
  owing: 'Owing',
}

function rows(name: string): Spot[] {
  return Object.entries(ROWS[name] ?? {}).map(([to, y]) => ({
    label: `Open ${cap(to)}’s ticket`,
    at: row(y),
    to: to as Screen,
  }))
}

function chips(on: Chip): Spot[] {
  return Object.entries(CHIPS[on]).map(([to, [x, w]]) => ({
    label: `Show ${NAMES[to as Chip]}`,
    at: [x - 3, 822, w + 6, 50] as Rect,
    to: to as Screen,
  }))
}

const TABS: Spot[] = [
  { label: 'Shop', at: [25, 872, 76, 64], to: 'shop' },
  { label: 'Sales', at: [101, 872, 77, 64], to: 'sales' },
  { label: 'Printer', at: [254, 872, 76, 64], to: 'printer' },
]

const channels = (y: number, to: Screen): Spot[] =>
  (['SMS', 'WhatsApp', 'Email'] as const).map((channel, i) => ({
    label: `Send by ${channel}`,
    at: [40, y + i * 52, 360, 44] as Rect,
    to,
    say: `Demo only: no ${channel} was sent`,
  }))

// `home` is the list the visitor came from: the full list or a filtered one.
function spots(screen: Screen, f: Flags, home: Screen): Spot[] {
  // Filters, search and Lucy's extra screens were captured on the untouched
  // shop, so they are offered only until something changes.
  const untouched = !f.paid && !f.ready && !f.fresh && !f.gone
  const back: Spot = { label: 'Back to the ticket list', at: BACK, to: home }
  const office: Spot = { label: 'Back Office', at: OFFICE, to: 'shop' }
  const add: Spot = { label: 'New ticket', at: ADD, to: 'new' }

  if (isFilter(screen))
    return [...rows(`filter-${screen}`), ...chips(screen), add, office]

  switch (screen) {
    case 'list':
      return [
        // A tall list's rows scroll with it, so they are drawn with the list.
        ...(TALL[image('list', f)] ? [] : rows(image('list', f))),
        ...(untouched
          ? [
              ...chips('list'),
              {
                label: 'Filter menu',
                at: [24, 874, 56, 60],
                to: 'menu',
              } as Spot,
              {
                label: 'Search tickets',
                at: [84, 874, 270, 60],
                to: 'search',
              } as Spot,
            ]
          : []),
        add,
        office,
      ]
    case 'menu':
      return [
        ...(
          [
            ['list', 412, 76],
            ['received', 488, 76],
            ['diagnosing', 564, 76],
            ['repairing', 640, 58],
            ['waiting', 698, 58],
            ['ready', 756, 76],
            ['collected', 832, 76],
            ['owing', 908, 48],
          ] as [Chip, number, number][]
        ).map(([to, y, h]) => ({
          label: `Show ${NAMES[to]}`,
          at: [28, y, 250, h] as Rect,
          to: to as Screen,
        })),
        { label: 'Close the menu', at: [0, 0, W, H], to: 'list' },
      ]
    case 'search':
      return [
        { label: 'Close search', at: [378, 548, 52, 54], to: 'list' },
        { label: 'Type “iPhone”', at: [0, 548, 372, H - 548], to: 'found' },
      ]
    case 'found':
      return [
        ...rows('found'),
        { label: 'Close search', at: [378, 548, 52, 54], to: 'list' },
      ]
    case 'lucy': {
      const live = !f.paid && !f.gone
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
        ...(f.gone
          ? []
          : [
              {
                label: 'Mark as collected',
                at: [40, 319, 287, 48],
                to: 'lucy',
                set: { gone: true },
              } as Spot,
            ]),
        // These were captured before payment, so they are offered only then.
        ...(live
          ? ([
              { label: 'More', at: [333, 319, 73, 48], to: 'more' },
              { label: 'Print', at: [310, 58, 56, 52], to: 'print' },
              { label: 'Ticket actions', at: [370, 58, 52, 52], to: 'actions' },
              { label: 'Edit the ticket', at: [340, 399, 68, 48], to: 'edit' },
            ] as Spot[])
          : []),
        ...(untouched
          ? [
              {
                label: 'Customer page',
                at: [340, 148, 68, 48],
                to: 'customer',
              } as Spot,
            ]
          : []),
      ]
    }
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
    case 'marco':
    case 'sarah':
    case 'priya':
    case 'alex':
      return [back]
    case 'customer':
      return [{ label: 'Back to the ticket', at: BACK, to: 'lucy' }]
    case 'edit':
      return [
        { label: 'Cancel', at: [8, 54, 96, 60], to: 'lucy' },
        { label: 'Done', at: [336, 54, 96, 60], to: 'lucy' },
      ]
    case 'more':
      return [
        { label: 'Notify customer', at: [150, 375, 250, 50], to: 'notify' },
        { label: 'Close the menu', at: [0, 0, W, H], to: 'lucy' },
      ]
    case 'actions':
      return [
        {
          label: 'Share receipt',
          at: [176, 72, 250, 42],
          to: 'lucy',
          say: 'Demo only: nothing was shared',
        },
        {
          label: 'Return without charge',
          at: [176, 114, 250, 64],
          to: 'lucy',
          say: 'Not part of this demo',
        },
        {
          label: 'Delete ticket',
          at: [176, 178, 250, 42],
          to: 'lucy',
          say: 'Not part of this demo',
        },
        { label: 'Close the menu', at: [0, 0, W, H], to: 'lucy' },
      ]
    case 'print':
      return [
        { label: 'Set up printer', at: [76, 468, 288, 48], to: 'printer' },
        {
          label: 'Print full page',
          at: [76, 524, 288, 48],
          to: 'lucy',
          say: 'Demo only: nothing was printed',
        },
        { label: 'Cancel', at: [76, 580, 288, 48], to: 'lucy' },
      ]
    case 'notify':
      return [
        ...channels(730, 'lucy'),
        { label: 'Close', at: [0, 0, W, 470], to: 'lucy' },
      ]
    case 'notify-emma':
      return [
        ...channels(730, 'emma'),
        { label: 'Close', at: [0, 0, W, 470], to: 'emma' },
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
      return [
        { label: 'Back to ticket', at: [24, 836, 392, 68], to: 'lucy' },
        ...(f.gone
          ? []
          : [
              {
                label: 'Mark as collected',
                at: [24, 770, 392, 62],
                to: 'lucy',
                set: { gone: true },
              } as Spot,
            ]),
      ]
    case 'prompt':
      return [
        { label: 'Not now', at: [70, 506, 152, 64], to: 'emma' },
        { label: 'Yes, notify', at: [222, 506, 148, 64], to: 'notify-emma' },
      ]
    case 'new':
      return [
        { label: 'Cancel', at: BACK, to: home },
        { label: 'Fill in the form', at: [0, 120, W, H - 120], to: 'filled' },
      ]
    case 'filled':
      return [
        { label: 'Cancel', at: BACK, to: home },
        {
          label: 'Create the ticket',
          at: [330, 54, 94, 60],
          to: 'alex',
          set: { fresh: true },
        },
      ]
    case 'shop':
      return [back, ...TABS]
    case 'printer':
      return [
        back,
        ...TABS,
        { label: 'Receipt content', at: [20, 150, 400, 75], to: 'receipt' },
      ]
    case 'receipt':
      return [
        { label: 'Back to Printer', at: BACK, to: 'printer' },
        {
          label: 'Edit the receipt',
          at: [318, 58, 106, 52],
          to: 'receipt-edit',
        },
      ]
    case 'receipt-edit':
      return [
        { label: 'Back to Printer', at: BACK, to: 'printer' },
        { label: 'Preview the receipt', at: [282, 58, 142, 52], to: 'receipt' },
      ]
    case 'sales':
      return [
        back,
        ...TABS,
        // Captured before any payment, so it is offered only until one is taken.
        ...(f.paid
          ? []
          : [
              {
                label: 'Sales reports',
                at: [20, 237, 400, 74],
                to: 'reports',
              } as Spot,
            ]),
      ]
    case 'reports':
      return [{ label: 'Back to Sales', at: BACK, to: 'sales' }]
  }
  return []
}

const ALL = [
  'list-paid',
  'list-ready',
  'list-both',
  'list-gone',
  'list-ready-gone',
  'list-new',
  ...FILTERS.map((name) => `filter-${name}`),
  'menu',
  'search',
  'found',
  'lucy',
  'lucy-paid',
  'lucy-gone',
  'lucy-gone-paid',
  'emma',
  'emma-ready',
  'aisha',
  'david',
  'mike',
  'marco',
  'sarah',
  'priya',
  'bars-ready',
  'bars-gone',
  'more',
  'notify',
  'notify-emma',
  'actions',
  'print',
  'customer',
  'edit',
  'pay',
  'paid',
  'prompt',
  'new',
  'filled',
  'alex',
  'shop',
  'sales',
  'printer',
  'receipt',
  'receipt-edit',
  'reports',
]

const FIRST = ['lucy', 'emma', 'aisha', 'david', 'mike', 'list-title']
const load = (names: string[]) => {
  for (const name of names) new Image().src = shot(name)
}

/*
  The feature list beside the phone. Each one shows its screen in the phone,
  so the claim and the proof are the same thing. Every point is checked
  against the live App Store build (2.1).
*/
type Feature = {
  key: DemoFeatureKey
  name: string
  line: string
  on: Screen[]
  to: (f: Flags) => Screen
}

const FEATURES: Feature[] = [
  {
    key: 'tickets',
    name: 'Repair tickets',
    line: 'Every job on one screen, drop-off to collection',
    on: ['list', ...FILTERS, 'menu'],
    to: () => 'list',
  },
  {
    key: 'book',
    name: 'Book in a repair',
    line: 'One form: device, issue, customer. Done.',
    on: ['new', 'filled', 'alex'],
    to: () => 'new',
  },
  {
    key: 'pay',
    name: 'Record payments',
    line: 'Paid, part-paid or owing, on the ticket',
    on: ['pay', 'paid'],
    to: (f) => (f.paid ? 'paid' : 'pay'),
  },
  {
    key: 'receipts',
    name: 'Receipts you can edit',
    line: 'Your wording, your terms. It’s your shop.',
    on: ['receipt', 'receipt-edit', 'print', 'printer'],
    to: () => 'receipt',
  },
  {
    key: 'updates',
    name: 'Customer updates',
    line: 'SMS, WhatsApp or email when it’s ready',
    on: ['more', 'notify', 'notify-emma', 'prompt'],
    to: () => 'notify',
  },
  {
    key: 'tax',
    name: 'Tax & VAT',
    line: 'Your tax number, on every receipt',
    on: ['shop'],
    to: () => 'shop',
  },
]

const START: Flags = { paid: false, ready: false, fresh: false, gone: false }

// A toast in the page's language. The spots carry the English wording.
function toastText(say: string, labels?: DemoLabels) {
  if (!labels) return say
  const channel = /^Demo only: no (\w+) was sent$/.exec(say)?.[1]
  if (channel) return labels.say.sent.replace('{channel}', channel)
  if (say === 'Demo only: nothing was shared') return labels.say.shared
  if (say === 'Demo only: nothing was printed') return labels.say.printed
  if (say === 'Not part of this demo') return labels.say.skipped
  return say
}

export function PhoneDemo({
  labels,
  location = 'home_hero',
}: {
  /** The words around the phone, for a translated page. English without. */
  labels?: DemoLabels
  /** Sent as `link_location` with the `demo_interaction` event. */
  location?: string
}) {
  const [screen, setScreen] = useState<Screen>('list')
  const [flags, setFlags] = useState<Flags>(START)
  // The list to go back to: the full one, or the filter the visitor chose.
  const [home, setHome] = useState<Screen>('list')
  const [toast, setToast] = useState('')
  const [hint, setHint] = useState(false)
  const used = useRef(false)
  const timers = useRef<number[]>([])
  const wrap = useRef<HTMLDivElement>(null)
  // How far down the ticket list is, kept so a ticket returns to the same place.
  const scrollTop = useRef(0)
  const [scrolled, setScrolled] = useState(false)
  // Until the first tap, a pulse on the first ticket shows the phone is live.
  const [touched, setTouched] = useState(false)
  const drag = useRef<{ y: number; top: number; moved: boolean } | null>(null)

  // The first tickets load once the page is idle; the rest on the first tap.
  useEffect(() => {
    const id = window.setTimeout(() => load(FIRST), 1200)
    return () => window.clearTimeout(id)
  }, [])

  function later(fn: () => void, ms: number) {
    timers.current.push(window.setTimeout(fn, ms))
  }

  function go(spot: Spot) {
    const first = !used.current
    if (first) {
      used.current = true
      setTouched(true)
      load(ALL)
      ;(window as { gtag?: (...args: unknown[]) => void }).gtag?.(
        'event',
        'demo_interaction',
        { link_location: location },
      )
    }
    // The first tap, and every change to the shop, points at the download.
    if (first || spot.set) beckon()
    if (spot.set) setFlags({ ...flags, ...spot.set })
    // A change to the shop outdates the filtered captures.
    if (spot.set) setHome('list')
    if (spot.set) scrollTop.current = 0
    else if (spot.to === 'list' || isFilter(spot.to)) setHome(spot.to)
    setScreen(spot.to)
    setToast(spot.say ? toastText(spot.say, labels) : '')
    if (spot.say) later(() => setToast(''), 2600)
  }

  // Rings the QR code and App Store button beside the phone (see home.css).
  function beckon() {
    const stage = wrap.current?.closest('.stage')
    if (!stage) return
    stage.classList.add('is-used')
    stage.classList.remove('is-pulse')
    void (stage as HTMLElement).offsetWidth
    stage.classList.add('is-pulse')
  }

  // A tap that lands on nothing shows where the live parts are.
  function miss() {
    setHint(true)
    later(() => setHint(false), 900)
  }

  const changed =
    screen !== 'list' || flags.paid || flags.ready || flags.fresh || flags.gone
  const name = image(screen, flags)
  const tall = screen === 'list' ? TALL[name] : undefined
  const alt = isFilter(screen) ? FILTER_ALT[screen] : ALT[screen]

  return (
    <>
      <div
        className={touched ? 'demo-wrap is-touched' : 'demo-wrap'}
        ref={wrap}
      >
        <p className="demo-cue">
          {labels?.cue ?? 'This is the real app.'}{' '}
          <strong>{labels?.cueAction ?? 'Tap a ticket.'}</strong>
        </p>
        <div className="demo">
          <div className={hint ? 'demo-screen is-hint' : 'demo-screen'}>
            {tall ? (
              <>
                <div
                  key={name}
                  className="demo-scroll"
                  ref={(el) => {
                    if (el) el.scrollTop = scrollTop.current
                  }}
                  // With a mouse the list drags like a phone screen; touch
                  // and the wheel scroll it natively.
                  onPointerDown={(event) => {
                    if (event.pointerType !== 'mouse') return
                    // Safari would otherwise start selecting or dragging the image.
                    event.preventDefault()
                    drag.current = {
                      y: event.clientY,
                      top: event.currentTarget.scrollTop,
                      moved: false,
                    }
                  }}
                  onPointerMove={(event) => {
                    const d = drag.current
                    if (!d || !(event.buttons & 1)) return
                    const dy = event.clientY - d.y
                    if (Math.abs(dy) > 4 && !d.moved) {
                      d.moved = true
                      event.currentTarget.setPointerCapture(event.pointerId)
                    }
                    if (d.moved) event.currentTarget.scrollTop = d.top - dy
                  }}
                  onClickCapture={(event) => {
                    // The click that ends a drag is not a tap.
                    if (drag.current?.moved) {
                      event.stopPropagation()
                      event.preventDefault()
                    }
                    drag.current = null
                  }}
                  onDragStart={(event) => event.preventDefault()}
                  onScroll={(event) => {
                    const el = event.currentTarget
                    scrollTop.current = el.scrollTop
                    setScrolled(el.scrollTop > el.clientHeight * 0.05)
                  }}
                >
                  {/*
                    The box takes its height from its own width, not from the
                    image, so the hit areas (placed in % of it) line up in
                    every browser, loaded or not.
                  */}
                  <div style={{ aspectRatio: `${W} / ${tall.h}` }}>
                    <img
                      src={shot(name)}
                      alt={alt}
                      width={W}
                      height={Math.round(tall.h)}
                      onClick={miss}
                    />
                    {rows(name).map((spot) => (
                      <button
                        key={spot.label}
                        type="button"
                        aria-label={spot.label}
                        className="demo-spot"
                        style={{
                          left: `${(spot.at[0] / W) * 100}%`,
                          top: `${(spot.at[1] / tall.h) * 100}%`,
                          width: `${(spot.at[2] / W) * 100}%`,
                          height: `${(spot.at[3] / tall.h) * 100}%`,
                        }}
                        onClick={() => go(spot)}
                      />
                    ))}
                  </div>
                </div>
                <div
                  className={
                    scrolled ? 'demo-fade is-top is-on' : 'demo-fade is-top'
                  }
                />
                <div
                  className={
                    scrolled ? 'demo-fade is-blur is-on' : 'demo-fade is-blur'
                  }
                />
                <div className="demo-fade is-bottom" />
                <img
                  className="demo-chrome"
                  src={shot(tall.bars)}
                  alt=""
                  width={W}
                  height={H}
                />
                <img
                  className={
                    scrolled
                      ? 'demo-chrome demo-title is-on'
                      : 'demo-chrome demo-title'
                  }
                  src={shot('list-title')}
                  alt=""
                  width={W}
                  height={H}
                />
              </>
            ) : (
              <img
                key={name}
                src={shot(name)}
                alt={alt}
                width={W}
                height={H}
                onClick={miss}
              />
            )}
            {/* Later spots sit under earlier ones, so list the catch-alls last. */}
            {spots(screen, flags, home)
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
        <p className="demo-note">
          {labels?.note ??
            'Real screens from the app. Nothing is saved or sent.'}
        </p>
        <button
          type="button"
          className="demo-reset"
          disabled={!changed}
          onClick={() => {
            setFlags(START)
            scrollTop.current = 0
            setHome('list')
            setScreen('list')
          }}
        >
          {labels?.reset ?? 'Start again'}
        </button>
      </div>
      <div className="features">
        <p className="features-label">
          {labels?.featuresLabel ?? 'Don’t take our word for it. Tap one:'}
        </p>
        <ul>
          {FEATURES.map((feature) => (
            <li key={feature.name}>
              <button
                type="button"
                className={feature.on.includes(screen) ? 'is-on' : undefined}
                aria-pressed={feature.on.includes(screen)}
                onClick={() => {
                  go({
                    label: feature.name,
                    at: [0, 0, 0, 0],
                    to: feature.to(flags),
                  })
                  // On a phone the demo is above the list, so bring it back.
                  wrap.current?.scrollIntoView({
                    block: 'nearest',
                    behavior: 'smooth',
                  })
                }}
              >
                <strong>
                  {labels?.features[feature.key]?.name ?? feature.name}
                </strong>
                <span>
                  {labels?.features[feature.key]?.line ?? feature.line}
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </>
  )
}
