// A plain aside: a rule down the left, a white heading, muted body. Only the
// warning is coloured, and only its rule.
const rules = {
  insight: 'border-white/40',
  warning: 'border-amber-400',
  tip: 'border-white/40',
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
    <aside className={`not-prose my-8 border-l-2 ${rules[type]} py-1 pl-5`}>
      {title && (
        <p className="mb-2 text-base font-semibold text-white">{title}</p>
      )}
      <div className="text-[0.9375rem]/7 text-gray-300">{children}</div>
    </aside>
  )
}
