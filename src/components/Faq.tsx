import { contactEmail, contactMailto } from '@/lib/legal'

/**
 * One question. Every answer is a fact from /facts (the live build); nothing
 * goes in on memory. `email` ends the answer with the support address.
 */
export interface FaqItem {
  q: string
  a: string
  email?: boolean
}

/** Price and common questions, on the homepage and its translations. */
export function Faq({ heading, items }: { heading: string; items: FaqItem[] }) {
  return (
    <section className="faq">
      <h2>{heading}</h2>
      <dl>
        {items.map((item) => (
          <div key={item.q}>
            <dt>{item.q}</dt>
            <dd>
              {item.a}
              {item.email && (
                <>
                  {' '}
                  <a href={contactMailto}>{contactEmail}</a>
                </>
              )}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  )
}

/** schema.org FAQPage for the same questions. */
export function faqStructuredData(items: FaqItem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.email ? `${item.a} ${contactEmail}` : item.a,
      },
    })),
  }
}
