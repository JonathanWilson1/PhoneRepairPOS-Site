'use client'

import { useRef, useState } from 'react'

/*
  A small working copy of the app's main flow, so a visitor can try it before
  installing: open a ticket, move it through the stages, record a payment,
  draft the customer message, add a new ticket. Screens, stage names and
  colours follow the live iOS app. Nothing is saved or sent.
*/

// TicketStatus in the iOS app, in order, with the stage colours from
// DesignSystem/Tokens.swift.
const STAGES = [
  { label: 'Received', short: 'Received', colour: '#547abd' },
  { label: 'Diagnosing', short: 'Diagnose', colour: '#d1944d' },
  { label: 'Repairing', short: 'Repair', colour: '#80619e' },
  { label: 'Waiting for Parts', short: 'Parts', colour: '#c7a34d' },
  { label: 'Ready', short: 'Ready', colour: '#4f9e73' },
  { label: 'Collected', short: 'Collected', colour: '#949499' },
]
// The order the app lists the stages in: closest to done first.
const LIST_ORDER = [4, 2, 3, 1, 0]

type Ticket = {
  id: number
  name: string
  phone: string
  device: string
  issue: string
  price: number
  stage: number
  paid: boolean
}

const START: Ticket[] = [
  {
    id: 1,
    name: 'Lucy Taylor',
    phone: '555-0105',
    device: 'iPhone 15',
    issue: 'Back glass shattered',
    price: 160,
    stage: 4,
    paid: false,
  },
  {
    id: 2,
    name: 'Emma Williams',
    phone: '555-0118',
    device: 'iPhone 13',
    issue: 'Water damage, won’t turn on',
    price: 220,
    stage: 2,
    paid: false,
  },
  {
    id: 3,
    name: 'David Brown',
    phone: '555-0127',
    device: 'iPad Air 5',
    issue: 'Charging port broken',
    price: 95,
    stage: 3,
    paid: true,
  },
  {
    id: 4,
    name: 'Mike Chen',
    phone: '555-0133',
    device: 'Samsung Galaxy S24',
    issue: 'Battery drains in 2 hours',
    price: 75,
    stage: 1,
    paid: false,
  },
  {
    id: 5,
    name: 'Sarah Johnson',
    phone: '555-0149',
    device: 'iPhone 14 Pro',
    issue: 'Cracked screen',
    price: 129,
    stage: 0,
    paid: false,
  },
]

const money = (amount: number) => `$${amount.toFixed(2)}`

export function PhoneDemo() {
  const [tickets, setTickets] = useState(START)
  const [view, setView] = useState<'list' | 'new' | number>('list')
  const [notify, setNotify] = useState(false)
  const [toast, setToast] = useState('')
  const [draft, setDraft] = useState({
    device: 'iPhone 15 Pro',
    issue: 'Cracked screen, Face ID still works',
    name: 'Alex Morgan',
    price: '149',
  })
  const used = useRef(false)
  const toastTimer = useRef<ReturnType<typeof setTimeout>>(undefined)

  // One GA4 event the first time someone uses the demo.
  function touch() {
    if (used.current) return
    used.current = true
    window.gtag?.('event', 'demo_interaction', { link_location: 'home_hero' })
  }
  function say(message: string) {
    setToast(message)
    clearTimeout(toastTimer.current)
    toastTimer.current = setTimeout(() => setToast(''), 2600)
  }
  function open(next: 'list' | 'new' | number) {
    touch()
    setNotify(false)
    setView(next)
  }
  function change(id: number, patch: Partial<Ticket>) {
    touch()
    setTickets((all) => all.map((t) => (t.id === id ? { ...t, ...patch } : t)))
  }
  function create() {
    touch()
    const id = Math.max(...tickets.map((t) => t.id)) + 1
    setTickets((all) => [
      ...all,
      {
        id,
        name: draft.name.trim() || 'Walk-in customer',
        phone: '555-0142',
        device: draft.device.trim() || 'Phone',
        issue: draft.issue.trim() || 'No issue noted',
        price: Number(draft.price) || 0,
        stage: 0,
        paid: false,
      },
    ])
    setView('list')
    say('Ticket created')
  }

  const ticket = typeof view === 'number' && tickets.find((t) => t.id === view)
  const active = tickets.filter((t) => t.stage < 5)

  return (
    <div className="demo" role="region" aria-label="Try PhoneRepairPOS">
      <div className="demo-screen">
        <div className="demo-status" aria-hidden="true">
          <span>09:41</span>
          <i />
        </div>

        {view === 'list' ? (
          <div className="demo-view">
            <header className="demo-title">
              <strong>Tickets</strong>
              <small>Every repair still in the shop</small>
            </header>
            <div className="demo-scroll">
              {LIST_ORDER.map((stage) => {
                const group = active.filter((t) => t.stage === stage)
                if (!group.length) return null
                return (
                  <section key={stage}>
                    <h3>
                      {STAGES[stage].label} <span>{group.length}</span>
                    </h3>
                    <ul>
                      {group.map((t) => (
                        <li key={t.id}>
                          <button type="button" onClick={() => open(t.id)}>
                            <span>
                              <strong>{t.name}</strong>
                              <strong>{money(t.price)}</strong>
                            </span>
                            <span>
                              <small>
                                {t.device} — {t.issue}
                              </small>
                              <small>{t.paid ? 'Paid' : 'Unpaid'}</small>
                            </span>
                          </button>
                        </li>
                      ))}
                    </ul>
                  </section>
                )
              })}
              {!active.length ? (
                <p className="demo-empty">No repairs in the shop.</p>
              ) : null}
            </div>
            <div className="demo-dock">
              <p>
                <span>All Active {active.length}</span>
                {STAGES.slice(0, 5).map((stage) => (
                  <b key={stage.label} style={{ background: stage.colour }} />
                ))}
              </p>
              <div>
                <span className="demo-search">Search tickets</span>
                <button
                  type="button"
                  aria-label="New ticket"
                  onClick={() => open('new')}
                >
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M11 5H7a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-4M17.5 3.5l3 3L12 15H9v-3z" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        ) : null}

        {ticket ? (
          <div className="demo-view">
            <header className="demo-bar">
              <button
                type="button"
                aria-label="Back to tickets"
                onClick={() => open('list')}
              >
                ‹
              </button>
              <strong>{ticket.device}</strong>
              <span />
            </header>
            <div className="demo-scroll">
              <div className="demo-card">
                <strong className="demo-name">{ticket.name}</strong>
                <small>☏ {ticket.phone}</small>
              </div>

              <div className="demo-card">
                <ol className="demo-track">
                  {STAGES.map((stage, index) => (
                    <li key={stage.label}>
                      <button
                        type="button"
                        aria-pressed={ticket.stage === index}
                        onClick={() => change(ticket.id, { stage: index })}
                        style={
                          {
                            '--stage': stage.colour,
                          } as React.CSSProperties
                        }
                        className={index <= ticket.stage ? 'is-done' : ''}
                      >
                        <b />
                        {stage.short}
                      </button>
                    </li>
                  ))}
                </ol>
                {ticket.stage < 5 ? (
                  <button
                    type="button"
                    className="demo-primary"
                    onClick={() =>
                      change(ticket.id, { stage: ticket.stage + 1 })
                    }
                  >
                    {STAGES[ticket.stage + 1].label}
                  </button>
                ) : (
                  <p className="demo-done">Collected. Job done.</p>
                )}
              </div>

              <div className="demo-card">
                <small className="demo-label">
                  Device &amp; issue
                  <span>
                    #
                    {(ticket.id * 2654435761)
                      .toString(16)
                      .toUpperCase()
                      .slice(0, 8)}
                  </span>
                </small>
                <p>{ticket.issue}</p>
              </div>

              <div className="demo-card demo-pay">
                <span>
                  <small className="demo-label">Total</small>
                  <strong>{money(ticket.price)}</strong>
                </span>
                {ticket.paid ? (
                  <em>Paid</em>
                ) : (
                  <button
                    type="button"
                    className="demo-secondary"
                    onClick={() => {
                      change(ticket.id, { paid: true })
                      say('Payment recorded')
                    }}
                  >
                    Record payment
                  </button>
                )}
              </div>

              <button
                type="button"
                className="demo-secondary demo-wide"
                onClick={() => {
                  touch()
                  setNotify(true)
                }}
              >
                Notify customer
              </button>
            </div>

            {notify ? (
              <div className="demo-sheet">
                <strong>Notify Customer Via</strong>
                <small>Message · {STAGES[ticket.stage].label}</small>
                <p>
                  Hi {ticket.name},{' '}
                  {ticket.stage === 4
                    ? `your ${ticket.device} repair is complete and ready for collection.`
                    : `an update on your ${ticket.device}: ${STAGES[ticket.stage].label}.`}
                  <br />— Phone Repair Co.
                </p>
                <button
                  type="button"
                  className="demo-secondary"
                  onClick={() => {
                    setNotify(false)
                    say('Demo only: nothing was copied')
                  }}
                >
                  Copy Message
                </button>
                {['SMS', 'WhatsApp', 'Email'].map((channel) => (
                  <button
                    key={channel}
                    type="button"
                    className="demo-primary"
                    onClick={() => {
                      setNotify(false)
                      say(`Demo only: no ${channel} was sent`)
                    }}
                  >
                    {channel}
                  </button>
                ))}
                <button
                  type="button"
                  className="demo-cancel"
                  onClick={() => setNotify(false)}
                >
                  Cancel
                </button>
              </div>
            ) : null}
          </div>
        ) : null}

        {view === 'new' ? (
          <form
            className="demo-view"
            onSubmit={(event) => {
              event.preventDefault()
              create()
            }}
          >
            <header className="demo-bar">
              <button
                type="button"
                aria-label="Back to tickets"
                onClick={() => open('list')}
              >
                ‹
              </button>
              <strong>New Repair Job</strong>
              <button type="submit" className="demo-create">
                Create
              </button>
            </header>
            <div className="demo-scroll">
              {(
                [
                  ['device', 'Device'],
                  ['issue', 'Issue'],
                  ['name', 'Customer'],
                  ['price', 'Estimate ($)'],
                ] as const
              ).map(([key, label]) => (
                <label key={key} className="demo-field">
                  <small className="demo-label">{label}</small>
                  <input
                    value={draft[key]}
                    inputMode={key === 'price' ? 'decimal' : undefined}
                    onChange={(event) =>
                      setDraft({ ...draft, [key]: event.target.value })
                    }
                  />
                </label>
              ))}
            </div>
          </form>
        ) : null}

        <p className="demo-toast" role="status">
          {toast}
        </p>
      </div>
    </div>
  )
}
