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
        heroTitle: 'El POS para talleres de reparación de celulares',
        heroSubtitle:
          'Crea tickets, controla cada reparación y cobra — todo desde tu iPhone o iPad. Sin llamada de ventas, sin registro. Descárgala y empieza a trabajar en un minuto, completamente en español.',
        cta: 'Descargar en el App Store',
        featuresHeading: 'Todo lo que tu taller necesita',
        features: [
          {
            title: 'Tickets en 30 segundos',
            body: 'Cliente, dispositivo, falla y presupuesto en una sola pantalla. Listo antes de que entre el siguiente cliente.',
          },
          {
            title: 'Estados visuales',
            body: 'Recibido → Diagnosticando → Reparando → Listo → Entregado. Sabes dónde está cada equipo de un vistazo.',
          },
          {
            title: 'Avisos por SMS, WhatsApp y correo',
            body: 'Un toque para avisar al cliente que su equipo está listo. Desde tu propio número, sin costo por mensaje.',
          },
          {
            title: 'Cobros y pagos',
            body: 'Registra pagos en efectivo, tarjeta o mixtos. Siempre sabes quién pagó y quién debe.',
          },
          {
            title: 'Recibos en PDF',
            body: 'Recibo con el nombre de tu taller, listo para imprimir por AirPrint o enviar por WhatsApp o correo.',
          },
          {
            title: 'Funciona sin internet',
            body: 'Sigue funcionando sin conexión y se sincroniza entre tu iPhone y tu iPad. iPad en el mostrador, iPhone en el bolsillo.',
          },
        ],
        stepsHeading: 'Cómo funciona',
        steps: [
          {
            title: 'Crea el ticket',
            body: 'Llega un cliente, registras el equipo y la falla, y le das su número de ticket. Menos de 30 segundos.',
          },
          {
            title: 'Sigue la reparación',
            body: 'Avanza el trabajo por cada etapa, agrega notas y mantén a todo el equipo al tanto.',
          },
          {
            title: 'Cobra y entrega',
            body: 'Marca la reparación como lista, registra el pago, avisa al cliente y cierra el ticket.',
          },
        ],
        faqHeading: 'Preguntas frecuentes',
        faq: [
          {
            q: '¿Funciona sin conexión a internet?',
            a: 'Sí. Puedes crear tickets, cambiar estados y registrar pagos sin internet. Cuando vuelves a tener conexión, tus datos se sincronizan entre tu iPhone y tu iPad.',
          },
          {
            q: '¿En qué dispositivos funciona?',
            a: 'En iPhone y iPad. En el iPad tienes un panel completo para el mostrador; en el iPhone llevas el taller en el bolsillo.',
          },
          {
            q: '¿Está en español?',
            a: 'Sí, la aplicación está completamente traducida al español — además de inglés, portugués, francés, alemán, italiano, ruso, japonés y chino.',
          },
        ],
        footerNote:
          'Creada por gente que conoce los talleres de reparación. Descárgala hoy y administra tu taller en español.',
        inEnglish: 'In English',
      }}
    />
  )
}
