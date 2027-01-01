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
        heroTitle: 'Die Werkstatt-App für Handy-Reparaturen',
        heroSubtitle:
          'Tickets erstellen, jede Reparatur verfolgen und kassieren — alles auf iPhone oder iPad. Kein Verkaufsgespräch, keine Registrierung. Herunterladen und in einer Minute loslegen, komplett auf Deutsch.',
        cta: 'Im App Store laden',
        featuresHeading: 'Alles, was Ihre Werkstatt braucht',
        features: [
          {
            title: 'Ticket in 30 Sekunden',
            body: 'Kunde, Gerät, Fehler und Kostenvoranschlag auf einem Bildschirm. Fertig, bevor der nächste Kunde hereinkommt.',
          },
          {
            title: 'Visueller Reparaturstatus',
            body: 'Angenommen → Diagnose → Reparatur → Fertig → Abgeholt. Sie sehen auf einen Blick, wo jedes Gerät steht.',
          },
          {
            title: 'Benachrichtigung per SMS, WhatsApp & E-Mail',
            body: 'Ein Tipp, und der Kunde weiß, dass sein Gerät fertig ist. Von Ihrer eigenen Nummer, ohne Kosten pro Nachricht.',
          },
          {
            title: 'Zahlungen erfassen',
            body: 'Bar, Karte oder gemischt. Sie wissen immer, wer bezahlt hat und wer noch offen ist.',
          },
          {
            title: 'PDF-Belege',
            body: 'Beleg mit dem Namen Ihrer Werkstatt — per AirPrint drucken oder per WhatsApp oder E-Mail senden.',
          },
          {
            title: 'Funktioniert offline',
            body: 'Läuft auch ohne Internet weiter und synchronisiert zwischen iPhone und iPad. iPad am Tresen, iPhone in der Tasche.',
          },
        ],
        stepsHeading: 'So funktioniert es',
        steps: [
          {
            title: 'Ticket erstellen',
            body: 'Ein Kunde kommt herein, Sie erfassen Gerät und Fehler und geben ihm seine Ticketnummer. Unter 30 Sekunden.',
          },
          {
            title: 'Reparatur verfolgen',
            body: 'Schieben Sie den Auftrag durch jede Phase, fügen Sie Notizen hinzu und halten Sie das ganze Team auf dem Laufenden.',
          },
          {
            title: 'Kassieren und übergeben',
            body: 'Reparatur als fertig markieren, Zahlung erfassen, Kunden benachrichtigen, Ticket schließen.',
          },
        ],
        faqHeading: 'Häufige Fragen',
        faq: [
          {
            q: 'Funktioniert sie ohne Internet?',
            a: 'Ja. Tickets erstellen, Status ändern und Zahlungen erfassen geht auch ohne Verbindung. Sobald Sie wieder online sind, werden Ihre Daten zwischen iPhone und iPad synchronisiert.',
          },
          {
            q: 'Auf welchen Geräten läuft sie?',
            a: 'Auf iPhone und iPad. Auf dem iPad ein vollständiges Dashboard für den Tresen, auf dem iPhone die ganze Werkstatt in der Tasche.',
          },
          {
            q: 'Gibt es die App auf Deutsch?',
            a: 'Ja, die App ist vollständig ins Deutsche übersetzt — außerdem in Englisch, Spanisch, Portugiesisch, Französisch, Italienisch, Russisch, Japanisch und Chinesisch.',
          },
        ],
        footerNote:
          'Entwickelt von Leuten, die Reparatur-Werkstätten kennen. Laden Sie die App noch heute und führen Sie Ihre Werkstatt auf Deutsch.',
        inEnglish: 'In English',
      }}
    />
  )
}
