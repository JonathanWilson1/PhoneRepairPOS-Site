// An aside set as a card, the same card the homepage uses for reviews: a
// slightly lifted panel, a white heading, muted body. No icon and no colour;
// the type only changes the small label above the heading.
const labels = {
  insight: 'Worth knowing',
  warning: 'Watch out',
  tip: 'Tip',
}

export function Callout({
  type = 'insight',
  title,
  children,
}: {
  type?: 'insight' | 'warning' | 'tip'
  title?: string
  children: React.ReactNode
}) {
  return (
    <aside className="not-prose my-10 rounded-xl bg-[#1c1c1e] p-6">
      <p className="text-xs font-medium tracking-wide text-gray-400 uppercase">
        {labels[type]}
      </p>
      {title && (
        <p className="mt-2 text-lg font-semibold text-white">{title}</p>
      )}
      <div className="mt-2 text-base/7 text-gray-300">{children}</div>
    </aside>
  )
}
