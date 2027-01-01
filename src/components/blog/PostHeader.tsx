const dateFormatter = new Intl.DateTimeFormat('en-US', {
  year: 'numeric',
  month: 'short',
  day: 'numeric',
  timeZone: 'UTC',
})

// `updated` is set only on posts whose content was revised after publishing.
export function PostHeader({
  date,
  updated,
}: {
  date: string
  updated?: string
}) {
  return (
    <p className="text-2xs font-medium text-gray-500 [&]:!mt-3">
      <time dateTime={date}>{dateFormatter.format(new Date(date))}</time>
      {updated ? (
        <>
          {' · Updated '}
          <time dateTime={updated}>
            {dateFormatter.format(new Date(updated))}
          </time>
        </>
      ) : null}
    </p>
  )
}
