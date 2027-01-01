import { type Metadata } from 'next'

import { LocalizedLanding } from '@/components/LocalizedLanding'
import { hreflangAlternates } from '@/components/landingAlternates'

export const metadata: Metadata = {
  title: 'Software per Negozi di Riparazione Cellulari',
  description:
    'Software POS per negozi di riparazione cellulari, senza chiamate commerciali né registrazione. Schede di riparazione, avvisi SMS e WhatsApp, pagamenti e ricevute su iPhone e iPad. Funziona offline, in italiano.',
  alternates: hreflangAlternates('/it'),
  openGraph: { locale: 'it_IT' },
}

export default function Page() {
  return (
    <LocalizedLanding
      strings={{
        lang: 'it',
        langName: 'Italiano',
        heroTitle: 'Tu ripari i telefoni. Noi abbiamo riparato il gestionale.',
        heroSubtitle:
          'Salta il venditore. Parla con gli sviluppatori. Il gestionale per la riparazione di cellulari che devi solo scaricare.',
        cta: "Scarica dall'App Store",
        fixedHeading: 'Cosa abbiamo riparato',
        fixedBody: [
          'La maggior parte dei software per centri di riparazione mette una chiamata dimostrativa e un discorso di vendita tra te e il prodotto, e poi ti dà molto più di quanto serva a un banco riparazioni. PhoneRepairPOS fa il contrario: scaricalo e registra subito la tua prima riparazione.',
          'Siamo un piccolo team di sviluppatori con molta esperienza che ha creato software per punti vendita per anni prima di avviare PhoneRepairPOS. Prendiamo sul serio i feedback: il tuo messaggio arriva a chi scrive il codice e orienta ciò che costruiamo dopo. Non fidarti solo di noi: leggi le recensioni.',
        ],
        reviews: [
          {
            body: 'La uso ogni giorno per tenere traccia dei telefoni che riparo ed è la migliore app per farlo! (Ed è pure gratis!)',
            by: 'Charlie bur',
            where: 'Stati Uniti',
          },
          {
            body: 'Questa app ha davvero semplificato la mia attività di riparazione di telefoni. Lo sviluppatore è anche molto disponibile e risponde rapidamente alle domande.',
            by: 'Bobby567892937',
            where: 'Regno Unito',
          },
          {
            body: 'Facile da capire e da usare senza conoscenze particolari',
            by: 'Mirza Siddiq Baig',
            where: 'Malta',
          },
        ],
        reviewsSource: [
          'Recensioni reali dall’',
          'App Store',
          ', tradotte dall’inglese.',
        ],
        starsLabel: '5 stelle su 5',
        languagesLabel: 'Lingue',
        inEnglish: 'In English',
      }}
    />
  )
}
