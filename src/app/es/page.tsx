import { type Metadata } from 'next'

import { LocalizedLanding } from '@/components/LocalizedLanding'
import { hreflangAlternates } from '@/components/landingAlternates'

export const metadata: Metadata = {
  title: 'POS para Tiendas de Reparación de Celulares y Móviles',
  description:
    'Sistema POS para talleres de reparación de celulares, sin llamada de ventas ni registro. Tickets de reparación, avisos por SMS y WhatsApp, pagos y recibos en iPhone y iPad. Funciona sin conexión, en español.',
  alternates: hreflangAlternates('/es'),
  openGraph: { locale: 'es' },
}

export default function Page() {
  return (
    <LocalizedLanding
      strings={{
        lang: 'es',
        langName: 'Español',
        heroTitle: 'Tú reparas celulares. Nosotros reparamos el POS.',
        heroSubtitle:
          'Sáltate al vendedor. Habla con los desarrolladores. El POS para reparación de celulares que simplemente descargas.',
        cta: 'Descargar en el App Store',
        fixedHeading: 'Lo que reparamos',
        fixedBody: [
          'La mayoría del software para talleres pone una llamada de demostración y un discurso de ventas entre tú y el producto, y luego te da mucho más de lo que un mostrador de reparaciones necesita. PhoneRepairPOS hace lo contrario: descárgalo y registra tu primera reparación de inmediato.',
          'Somos un equipo pequeño de desarrolladores con mucha experiencia que creó software de punto de venta durante años antes de empezar PhoneRepairPOS. Nos tomamos en serio los comentarios: tu mensaje llega a quienes escriben el código y define lo que construimos después. No te fíes solo de nuestra palabra: lee las reseñas.',
        ],
        reviews: [
          {
            body: 'La uso todos los días para llevar el control de los teléfonos que reparo, ¡y es la mejor app para eso! (¡Además es gratis!)',
            by: 'Charlie bur',
            where: 'Estados Unidos',
          },
          {
            body: 'Esta app ha agilizado muchísimo mi negocio de reparación de teléfonos. Además, el desarrollador es muy atento y responde rápido a las consultas.',
            by: 'Bobby567892937',
            where: 'Reino Unido',
          },
          {
            body: 'Fácil de entender y de usar sin conocimientos especiales',
            by: 'Mirza Siddiq Baig',
            where: 'Malta',
          },
        ],
        reviewsSource: [
          'Reseñas reales del ',
          'App Store',
          ', traducidas del inglés.',
        ],
        faqHeading: 'Precio y preguntas',
        faq: [
          {
            q: '¿Cuánto cuesta?',
            a: 'PhoneRepairPOS se descarga gratis en el App Store. No necesitas una cuenta ni una tarjeta para empezar.',
          },
          {
            q: '¿Qué necesito para usarlo?',
            a: 'Un iPhone o iPad con iOS 17 o posterior. La misma app funciona en los dos. No hay versión para Android, Windows ni web.',
          },
          {
            q: '¿Funciona sin internet?',
            a: 'Sí. Las órdenes, los pagos y los recibos funcionan sin conexión y se guardan en tu dispositivo. Para usar más de un dispositivo, inicia sesión con Apple y añade los demás escaneando un código QR; la sincronización necesita conexión.',
          },
          {
            q: '¿Con qué impresoras funciona?',
            a: 'Impresoras térmicas de recibos Bluetooth que usan ESC/POS, con rollos de 57/58 mm u 80 mm, y cualquier impresora AirPrint para páginas completas. Los recibos también se pueden compartir en PDF. Las impresoras de recibos que solo tienen conexión USB o de red no se pueden conectar.',
          },
          {
            q: '¿Cobra con tarjeta?',
            a: 'Registra los pagos, no los procesa. Cobra la tarjeta en tu propio terminal y luego registra Efectivo, Tarjeta, Transferencia u Otro en la orden, incluidos los pagos parciales.',
          },
          {
            q: '¿Qué informes ofrece?',
            a: 'Ventas por día, semana, mes y año, un informe de cierre del día que se puede imprimir y un archivo CSV de tus ventas.',
          },
          {
            q: '¿Qué no hace?',
            a: 'No controla el inventario de piezas, no calcula impuestos a partir de una tasa y no envía mensajes automáticamente. Los avisos al cliente se abren ya escritos en Mensajes, WhatsApp o Mail, y tú pulsas enviar.',
          },
          {
            q: '¿Cómo consigo ayuda?',
            a: 'Escríbenos. Tu mensaje llega a los desarrolladores:',
            email: true,
          },
        ],
        starsLabel: '5 de 5 estrellas',
        languagesLabel: 'Idiomas',
        inEnglish: 'In English',
      }}
    />
  )
}
