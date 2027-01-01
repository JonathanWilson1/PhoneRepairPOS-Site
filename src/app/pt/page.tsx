import { type Metadata } from 'next'

import { LocalizedLanding } from '@/components/LocalizedLanding'
import { hreflangAlternates } from '@/components/landingAlternates'

export const metadata: Metadata = {
  title: 'Sistema para Assistência Técnica de Celular',
  description:
    'Sistema POS para assistência técnica de celular, sem ligação de vendas nem cadastro. Ordens de serviço, avisos por SMS e WhatsApp, pagamentos e recibos no iPhone e iPad. Funciona offline, em português.',
  alternates: hreflangAlternates('/pt'),
  openGraph: { locale: 'pt_BR' },
}

export default function Page() {
  return (
    <LocalizedLanding
      strings={{
        lang: 'pt',
        langName: 'Português',
        heroTitle: 'Você conserta celulares. Nós consertamos o PDV.',
        heroSubtitle:
          'Pule o vendedor. Fale com os desenvolvedores. O PDV para assistência técnica de celular que é só baixar.',
        cta: 'Baixar na App Store',
        fixedHeading: 'O que consertamos',
        fixedBody: [
          'A maioria dos sistemas para assistência técnica coloca uma chamada de demonstração e um discurso de vendas entre você e o produto, e depois entrega muito mais do que um balcão de consertos precisa. O PhoneRepairPOS faz o contrário: baixe e registre seu primeiro conserto na hora.',
          'Somos uma equipe pequena de desenvolvedores muito experientes que criou software de ponto de venda por anos antes de começar o PhoneRepairPOS. Levamos o feedback a sério: sua mensagem chega a quem escreve o código e define o que construímos em seguida. Não acredite só na nossa palavra: leia as avaliações.',
        ],
        reviews: [
          {
            body: 'Uso todos os dias para acompanhar os consertos de celulares e é o melhor app para isso! (E ainda é grátis!)',
            by: 'Charlie bur',
            where: 'Estados Unidos',
          },
          {
            body: 'Este app agilizou muito o meu negócio de conserto de celulares. O desenvolvedor também é muito prestativo e responde rápido às dúvidas.',
            by: 'Bobby567892937',
            where: 'Reino Unido',
          },
          {
            body: 'Fácil de entender e de usar sem conhecimento especial',
            by: 'Mirza Siddiq Baig',
            where: 'Malta',
          },
        ],
        reviewsSource: [
          'Avaliações reais da ',
          'App Store',
          ', traduzidas do inglês.',
        ],
        starsLabel: '5 de 5 estrelas',
        languagesLabel: 'Idiomas',
        inEnglish: 'In English',
      }}
    />
  )
}
