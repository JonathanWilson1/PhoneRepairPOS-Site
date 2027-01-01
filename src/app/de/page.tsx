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
        faqHeading: 'Preis und Fragen',
        faq: [
          {
            q: 'Was kostet es?',
            a: 'PhoneRepairPOS lässt sich kostenlos aus dem App Store laden. Zum Start brauchst du weder ein Konto noch eine Karte.',
          },
          {
            q: 'Was brauche ich dafür?',
            a: 'Ein iPhone oder iPad mit iOS 17 oder neuer. Eine App läuft auf beiden. Es gibt keine Version für Android, Windows oder den Browser.',
          },
          {
            q: 'Funktioniert es ohne Internet?',
            a: 'Ja. Aufträge, Zahlungen und Belege funktionieren offline und werden auf deinem Gerät gespeichert. Für mehrere Geräte meldest du dich mit Apple an und fügst die anderen per QR-Code hinzu; die Synchronisierung braucht eine Verbindung.',
          },
          {
            q: 'Mit welchen Druckern funktioniert es?',
            a: 'Bluetooth-Thermobondrucker, die ESC/POS verwenden, mit 57/58-mm- oder 80-mm-Rollen, und jeder AirPrint-Drucker für ganze Seiten. Belege lassen sich auch als PDF teilen. Bondrucker, die nur einen USB- oder Netzwerkanschluss haben, können nicht verbunden werden.',
          },
          {
            q: 'Nimmt es Kartenzahlungen an?',
            a: 'Es erfasst Zahlungen, wickelt sie aber nicht ab. Kassiere die Karte an deinem eigenen Terminal und erfasse dann Bar, Karte, Überweisung oder Sonstiges am Auftrag, auch Teilzahlungen.',
          },
          {
            q: 'Welche Berichte gibt es?',
            a: 'Umsätze nach Tag, Woche, Monat und Jahr, einen druckbaren Tagesabschluss und eine CSV-Datei deiner Umsätze.',
          },
          {
            q: 'Was kann es nicht?',
            a: 'Es führt keinen Lagerbestand für Teile, berechnet keine Steuer aus einem Steuersatz und verschickt keine Nachrichten automatisch. Kundennachrichten öffnen sich fertig formuliert in Nachrichten, WhatsApp oder Mail, und du tippst auf Senden.',
          },
          {
            q: 'Wie bekomme ich Hilfe?',
            a: 'Schreib uns. Deine Nachricht geht an die Entwickler:',
            email: true,
          },
        ],
        starsLabel: '5 von 5 Sternen',
        languagesLabel: 'Sprachen',
        inEnglish: 'In English',
      }}
    />
  )
}
