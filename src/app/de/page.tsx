import { type Metadata } from 'next'

import { LocalizedLanding } from '@/components/LocalizedLanding'
import { hreflangAlternates } from '@/components/landingAlternates'

export const metadata: Metadata = {
  title: 'Werkstatt-App für Handy-Reparatur-Betriebe',
  description:
    'Verwaltungs-App für Handy-Reparatur-Werkstätten, ohne Verkaufsgespräch und ohne Registrierung. Reparatur-Tickets, Kundenbenachrichtigung per SMS und WhatsApp, Zahlungsübersicht und Belege auf iPhone und iPad. Funktioniert offline, auf Deutsch.',
  alternates: hreflangAlternates('/de'),
  openGraph: { locale: 'de_DE' },
}

export default function Page() {
  return (
    <LocalizedLanding
      strings={{
        lang: 'de',
        langName: 'Deutsch',
        heroTitle: 'Sie reparieren Handys. Wir haben die Kasse repariert.',
        heroSubtitle:
          'Überspringen Sie den Vertriebler. Sprechen Sie mit den Entwicklern. Das Kassensystem für Handy-Reparaturen, das Sie einfach herunterladen.',
        cta: 'Im App Store laden',
        fixedHeading: 'Was wir repariert haben',
        fixedBody: [
          'Die meiste Werkstatt-Software stellt einen Demo-Termin und ein Verkaufsgespräch zwischen Sie und das Produkt und liefert dann weit mehr, als eine Reparaturtheke braucht. PhoneRepairPOS macht es umgekehrt: herunterladen und sofort die erste Reparatur annehmen.',
          'Wir sind ein kleines Team sehr erfahrener Entwickler, das jahrelang Kassensoftware gebaut hat, bevor wir PhoneRepairPOS gestartet haben. Wir nehmen Feedback ernst: Ihre Nachricht landet bei den Menschen, die den Code schreiben, und bestimmt mit, was wir als Nächstes bauen. Glauben Sie nicht nur uns, lesen Sie die Bewertungen.',
        ],
        reviews: [
          {
            body: 'Ich nutze sie jeden Tag, um den Überblick über meine Handy-Reparaturen zu behalten, und sie ist die beste App dafür! (Kostenlos ist sie auch noch!)',
            by: 'Charlie bur',
            where: 'USA',
          },
          {
            body: 'Diese App hat mein Handy-Reparaturgeschäft wirklich vereinfacht. Der Entwickler ist außerdem sehr hilfsbereit und antwortet schnell auf Fragen.',
            by: 'Bobby567892937',
            where: 'Vereinigtes Königreich',
          },
          {
            body: 'Leicht zu verstehen und zu bedienen, ganz ohne Vorkenntnisse',
            by: 'Mirza Siddiq Baig',
            where: 'Malta',
          },
        ],
        reviewsSource: [
          'Echte Bewertungen aus dem ',
          'App Store',
          ', aus dem Englischen übersetzt.',
        ],
        starsLabel: '5 von 5 Sternen',
        languagesLabel: 'Sprachen',
        inEnglish: 'In English',
      }}
    />
  )
}
