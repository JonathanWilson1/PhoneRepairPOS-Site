import { type MetadataRoute } from 'next'

import { LANDING_LANGUAGES } from '@/lib/landingLanguages'

/*
  The one source for /sitemap.xml, written at build time. It replaced a
  hand-kept public/sitemap.xml.

  lastModified is a hand-set date per page: the day its content last changed,
  not the build date. Bump a page's date in the PR that edits the page, and add
  a row when you add a page. The translated landing pages come from
  LANDING_LANGUAGES and share one date, since they change together.

  /check and /pair are noindex and stay out.
*/
export const dynamic = 'force-static'

const SITE = 'https://phonerepairpos.app'
const LANDINGS_CHANGED = '2027-01-01'

type Row = [
  path: string,
  lastModified: string,
  changeFrequency: 'weekly' | 'monthly',
  priority: number,
]

const rows: Row[] = [
  ['/', '2027-01-01', 'weekly', 1.0],
  ['/blog', '2027-01-01', 'weekly', 0.9],
  ['/facts', '2027-01-01', 'monthly', 0.9],
  ...LANDING_LANGUAGES.map((l): Row => [
    `/${l.lang}`,
    LANDINGS_CHANGED,
    'monthly',
    0.9,
  ]),
  ['/blog/repairdesk-alternatives', '2027-01-01', 'monthly', 0.9],
  ['/blog/repairdesk-vs-repairshopr', '2027-01-01', 'monthly', 0.9],
  ['/blog/repair-shop-software-pricing', '2027-01-01', 'monthly', 0.9],
  ['/blog/square-for-phone-repair-shops', '2027-01-01', 'monthly', 0.9],
  ['/blog/why-repair-shops-need-dedicated-pos', '2026-04-15', 'monthly', 0.8],
  ['/blog/ipad-vs-laptop-for-repair-counter', '2026-05-10', 'monthly', 0.8],
  [
    '/blog/cheapest-pos-systems-for-phone-repair-shops',
    '2027-01-01',
    'monthly',
    0.8,
  ],
  ['/blog/how-to-start-a-phone-repair-business', '2027-01-01', 'monthly', 0.8],
  [
    '/blog/best-pos-systems-for-phone-repair-shops',
    '2027-01-01',
    'monthly',
    0.8,
  ],
  ['/blog/how-much-do-phone-repair-shops-make', '2027-01-01', 'monthly', 0.8],
  ['/blog/how-to-price-phone-repairs', '2027-01-01', 'monthly', 0.8],
  [
    '/blog/repair-ticket-workflow-from-intake-to-pickup',
    '2026-04-17',
    'monthly',
    0.8,
  ],
  [
    '/blog/phone-repair-shop-inventory-management',
    '2026-04-17',
    'monthly',
    0.8,
  ],
  [
    '/blog/mistakes-new-phone-repair-shop-owners-make',
    '2027-01-01',
    'monthly',
    0.8,
  ],
  [
    '/blog/right-to-repair-what-it-means-for-phone-repair-shops',
    '2026-04-17',
    'monthly',
    0.8,
  ],
  ['/blog/phone-repair-vs-replacement', '2026-04-17', 'monthly', 0.8],
  [
    '/blog/how-to-get-more-google-reviews-for-your-repair-shop',
    '2026-04-17',
    'monthly',
    0.8,
  ],
  [
    '/blog/marketing-your-phone-repair-shop-on-a-budget',
    '2026-04-17',
    'monthly',
    0.8,
  ],
  ['/privacy', '2026-03-06', 'monthly', 0.5],
  ['/terms', '2026-03-06', 'monthly', 0.5],
]

export default function sitemap(): MetadataRoute.Sitemap {
  return rows.map(([path, lastModified, changeFrequency, priority]) => ({
    url: `${SITE}${path}`,
    lastModified,
    changeFrequency,
    priority,
  }))
}
