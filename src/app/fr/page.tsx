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
        starsLabel: '5 étoiles sur 5',
        languagesLabel: 'Langues',
        inEnglish: 'In English',
      }}
    />
  )
}
