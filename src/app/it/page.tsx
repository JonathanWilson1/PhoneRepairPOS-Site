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
        faqHeading: 'Prezzo e domande',
        faq: [
          {
            q: 'Quanto costa?',
            a: 'PhoneRepairPOS si scarica gratis dall’App Store. Per iniziare non servono né un account né una carta.',
          },
          {
            q: 'Cosa mi serve per usarlo?',
            a: 'Un iPhone o un iPad con iOS 17 o successivo. La stessa app funziona su entrambi. Non esiste una versione per Android, Windows o web.',
          },
          {
            q: 'Funziona senza internet?',
            a: 'Sì. Le schede di riparazione, i pagamenti e le ricevute funzionano offline e restano salvati sul tuo dispositivo. Per usare più dispositivi, accedi con Apple e aggiungi gli altri scansionando un codice QR; la sincronizzazione richiede una connessione.',
          },
          {
            q: 'Con quali stampanti funziona?',
            a: 'Stampanti termiche per ricevute Bluetooth che usano ESC/POS, con rotoli da 57/58 mm o 80 mm, e qualsiasi stampante AirPrint per le pagine intere. Le ricevute si possono anche condividere in PDF. Le stampanti per ricevute che hanno solo una connessione USB o di rete non si possono collegare.',
          },
          {
            q: 'Accetta pagamenti con carta?',
            a: 'Registra i pagamenti, non li elabora. Incassa la carta sul tuo terminale, poi registra Contanti, Carta, Bonifico o Altro sulla scheda, compresi i pagamenti parziali.',
          },
          {
            q: 'Quali report offre?',
            a: 'Vendite per giorno, settimana, mese e anno, un report di fine giornata stampabile e un file CSV delle tue vendite.',
          },
          {
            q: 'Cosa non fa?',
            a: 'Non gestisce il magazzino dei ricambi, non calcola le imposte da un’aliquota e non invia messaggi in automatico. Gli avvisi al cliente si aprono già scritti in Messaggi, WhatsApp o Mail, e sei tu a premere invia.',
          },
          {
            q: 'Come ricevo assistenza?',
            a: 'Scrivici. Il tuo messaggio arriva agli sviluppatori:',
            email: true,
          },
        ],
        starsLabel: '5 stelle su 5',
        languagesLabel: 'Lingue',
        inEnglish: 'In English',
      }}
    />
  )
}
