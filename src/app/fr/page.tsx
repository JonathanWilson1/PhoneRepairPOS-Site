import { type Metadata } from 'next'

import { LocalizedLanding } from '@/components/LocalizedLanding'
import { hreflangAlternates } from '@/components/landingAlternates'

export const metadata: Metadata = {
  title: 'Logiciel pour Atelier de Réparation de Téléphones',
  description:
    'Logiciel de gestion pour ateliers de réparation de téléphones, sans démarchage commercial ni inscription. Tickets de réparation, alertes SMS et WhatsApp, suivi des paiements et reçus sur iPhone et iPad. Fonctionne hors ligne, en français.',
  alternates: hreflangAlternates('/fr'),
  openGraph: { locale: 'fr_FR' },
}

export default function Page() {
  return (
    <LocalizedLanding
      strings={{
        lang: 'fr',
        langName: 'Français',
        heroTitle:
          'Vous réparez les téléphones. Nous avons réparé le logiciel de caisse.',
        heroSubtitle:
          'Oubliez le commercial. Parlez aux développeurs. Le logiciel de caisse pour la réparation de téléphones qu’il suffit de télécharger.',
        cta: "Télécharger sur l'App Store",
        fixedHeading: 'Ce que nous avons réparé',
        fixedBody: [
          'La plupart des logiciels pour ateliers de réparation placent un appel de démonstration et un discours commercial entre vous et le produit, puis vous en donnent bien plus que ce dont un comptoir de réparation a besoin. PhoneRepairPOS fait l’inverse : téléchargez-le et enregistrez votre première réparation tout de suite.',
          'Nous sommes une petite équipe de développeurs très expérimentés qui a conçu des logiciels de caisse pendant des années avant de lancer PhoneRepairPOS. Nous prenons vos retours au sérieux : votre message arrive à ceux qui écrivent le code et oriente ce que nous développons ensuite. Ne nous croyez pas sur parole : lisez les avis.',
        ],
        reviews: [
          {
            body: 'Je l’utilise tous les jours pour suivre mes réparations de téléphones et c’est la meilleure app pour ça ! (En plus, elle est gratuite !)',
            by: 'Charlie bur',
            where: 'États-Unis',
          },
          {
            body: 'Cette app a vraiment simplifié mon activité de réparation de téléphones. Le développeur est aussi très serviable et répond vite aux questions.',
            by: 'Bobby567892937',
            where: 'Royaume-Uni',
          },
          {
            body: 'Facile à comprendre et à prendre en main sans connaissances particulières',
            by: 'Mirza Siddiq Baig',
            where: 'Malte',
          },
        ],
        reviewsSource: [
          'Avis réels de l’',
          'App Store',
          ', traduits de l’anglais.',
        ],
        faqHeading: 'Prix et questions',
        faq: [
          {
            q: 'Combien ça coûte ?',
            a: 'PhoneRepairPOS se télécharge gratuitement sur l’App Store. Pas besoin de compte ni de carte bancaire pour commencer.',
          },
          {
            q: 'De quoi ai-je besoin ?',
            a: 'D’un iPhone ou d’un iPad sous iOS 17 ou version ultérieure. La même app fonctionne sur les deux. Il n’existe pas de version Android, Windows ou web.',
          },
          {
            q: 'Est-ce que ça fonctionne sans internet ?',
            a: 'Oui. Les tickets, les paiements et les reçus fonctionnent hors ligne et sont stockés sur votre appareil. Pour utiliser plusieurs appareils, connectez-vous avec Apple et ajoutez les autres en scannant un code QR ; la synchronisation nécessite une connexion.',
          },
          {
            q: 'Avec quelles imprimantes fonctionne-t-elle ?',
            a: 'Les imprimantes thermiques de reçus Bluetooth qui utilisent ESC/POS, en rouleaux de 57/58 mm ou 80 mm, et toute imprimante AirPrint pour les pages entières. Les reçus peuvent aussi être partagés en PDF. Les imprimantes de reçus qui n’ont qu’une connexion USB ou réseau ne peuvent pas être connectées.',
          },
          {
            q: 'Est-ce qu’elle encaisse les cartes ?',
            a: 'Elle enregistre les paiements, elle ne les traite pas. Encaissez la carte sur votre propre terminal, puis enregistrez Espèces, Carte, Virement ou Autre sur le ticket, y compris les paiements partiels.',
          },
          {
            q: 'Quels rapports sont disponibles ?',
            a: 'Les ventes par jour, semaine, mois et année, un rapport de fin de journée imprimable et un fichier CSV de vos ventes.',
          },
          {
            q: 'Qu’est-ce qu’elle ne fait pas ?',
            a: 'Elle ne gère pas le stock de pièces, ne calcule pas la taxe à partir d’un taux et n’envoie pas de messages automatiquement. Les messages au client s’ouvrent déjà rédigés dans Messages, WhatsApp ou Mail, et c’est vous qui appuyez sur envoyer.',
          },
          {
            q: 'Comment obtenir de l’aide ?',
            a: 'Écrivez-nous. Votre message arrive aux développeurs :',
            email: true,
          },
        ],
        starsLabel: '5 étoiles sur 5',
        languagesLabel: 'Langues',
        inEnglish: 'In English',
      }}
    />
  )
}
