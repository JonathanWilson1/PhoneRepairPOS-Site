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
        faqHeading: 'Preço e perguntas',
        faq: [
          {
            q: 'Quanto custa?',
            a: 'O PhoneRepairPOS é gratuito para baixar na App Store. Você não precisa de conta nem de cartão para começar.',
          },
          {
            q: 'O que eu preciso para usar?',
            a: 'Um iPhone ou iPad com iOS 17 ou posterior. O mesmo app funciona nos dois. Não há versão para Android, Windows ou web.',
          },
          {
            q: 'Funciona sem internet?',
            a: 'Sim. As ordens de serviço, os pagamentos e os recibos funcionam offline e ficam guardados no seu aparelho. Para usar mais de um aparelho, entre com a Apple e adicione os outros escaneando um código QR; a sincronização precisa de conexão.',
          },
          {
            q: 'Com quais impressoras funciona?',
            a: 'Impressoras térmicas de recibos Bluetooth que usam ESC/POS, com bobinas de 57/58 mm ou 80 mm, e qualquer impressora AirPrint para páginas inteiras. Os recibos também podem ser compartilhados em PDF. Impressoras de recibos que só têm conexão USB ou de rede não podem ser conectadas.',
          },
          {
            q: 'Aceita pagamento com cartão?',
            a: 'Ele registra os pagamentos, não os processa. Passe o cartão na sua própria maquininha e depois registre Dinheiro, Cartão, Transferência ou Outro na ordem de serviço, inclusive pagamentos parciais.',
          },
          {
            q: 'Quais relatórios eu tenho?',
            a: 'Vendas por dia, semana, mês e ano, um relatório de fechamento do dia para imprimir e um arquivo CSV das suas vendas.',
          },
          {
            q: 'O que ele não faz?',
            a: 'Não controla estoque de peças, não calcula imposto a partir de uma alíquota e não envia mensagens automaticamente. Os avisos ao cliente abrem já escritos no Mensagens, WhatsApp ou Mail, e você toca em enviar.',
          },
          {
            q: 'Como consigo ajuda?',
            a: 'Escreva para nós. Sua mensagem chega aos desenvolvedores:',
            email: true,
          },
        ],
        starsLabel: '5 de 5 estrelas',
        languagesLabel: 'Idiomas',
        inEnglish: 'In English',
      }}
    />
  )
}
