import { type Metadata } from 'next'

import { LocalizedLanding } from '@/components/LocalizedLanding'
import { hreflangAlternates } from '@/components/landingAlternates'

export const metadata: Metadata = {
  title: 'Telefon Tamircileri için POS Uygulaması',
  description:
    'Telefon tamir dükkânları için POS uygulaması. Satış görüşmesi yok, hesap açmak yok. Tamir kayıtları, SMS ve WhatsApp ile müşteri bilgilendirme, ödeme takibi ve fişler iPhone ve iPad’de. Çevrimdışı çalışır, Türkçe.',
  alternates: hreflangAlternates('/tr'),
  openGraph: { locale: 'tr_TR' },
}

export default function Page() {
  return (
    <LocalizedLanding
      strings={{
        lang: 'tr',
        heroTitle: 'Siz telefon tamir edersiniz. Biz POS’u tamir ettik.',
        heroSubtitle:
          'Satış temsilcisini atlayın. Geliştiricilerle konuşun. İndirip hemen kullandığınız telefon tamiri POS’u.',
        cta: 'App Store’dan indirin',
        fixedHeading: 'Neyi tamir ettik',
        fixedBody: [
          'Çoğu tamir dükkânı yazılımı, sizinle ürün arasına bir demo görüşmesi ve satış konuşması koyar, sonra da bir tamir tezgâhının ihtiyacından çok fazlasını verir. PhoneRepairPOS tersini yapar: indirin ve ilk tamirinizi hemen kaydedin.',
          'PhoneRepairPOS’a başlamadan önce yıllarca satış noktası yazılımı geliştirmiş, çok deneyimli geliştiricilerden oluşan küçük bir ekibiz. Geri bildirimi ciddiye alırız: mesajınız kodu yazan kişilere ulaşır ve bundan sonra ne geliştireceğimizi belirler. Bize inanmak zorunda değilsiniz, yorumları okuyun.',
        ],
        reviews: [
          {
            body: 'Telefon tamirlerimi takip etmek için her gün kullanıyorum ve bu iş için en iyi uygulama! (Üstelik ücretsiz!)',
            by: 'Charlie bur',
            where: 'ABD',
          },
          {
            body: 'Bu uygulama telefon tamir işimi gerçekten kolaylaştırdı. Geliştirici de çok yardımsever ve sorulara hızlı yanıt veriyor.',
            by: 'Bobby567892937',
            where: 'Birleşik Krallık',
          },
          {
            body: 'Özel bir bilgi gerektirmeden anlaması ve çözmesi kolay',
            by: 'Mirza Siddiq Baig',
            where: 'Malta',
          },
        ],
        reviewsSource: [
          '',
          'App Store',
          '’daki gerçek yorumlar, İngilizceden çevrilmiştir.',
        ],
        faqHeading: 'Fiyat ve sorular',
        faq: [
          {
            q: 'Ücreti ne kadar?',
            a: 'PhoneRepairPOS, App Store’dan ücretsiz indirilir. Başlamak için hesap ya da kart gerekmez.',
          },
          {
            q: 'Kullanmak için ne gerekiyor?',
            a: 'iOS 17 veya sonraki bir sürümü çalıştıran bir iPhone ya da iPad. Tek uygulama ikisinde de çalışır. Android, Windows veya web sürümü yoktur.',
          },
          {
            q: 'İnternet olmadan çalışır mı?',
            a: 'Evet. Kayıtlar, ödemeler ve fişler çevrimdışı çalışır ve cihazınızda saklanır. Birden fazla cihaz kullanmak için Apple ile giriş yapın ve diğerlerini QR kodu okutarak ekleyin; eşitleme için bağlantı gerekir.',
          },
          {
            q: 'Hangi yazıcılarla çalışır?',
            a: 'ESC/POS kullanan, 57/58 mm veya 80 mm rulolu Bluetooth termal fiş yazıcıları ve tam sayfalar için herhangi bir AirPrint yazıcı. Fişler PDF olarak da paylaşılabilir. Yalnızca USB veya ağ bağlantısı olan fiş yazıcıları bağlanamaz.',
          },
          {
            q: 'Kart ödemesi alır mı?',
            a: 'Ödemeleri kaydeder, işleme almaz. Kartı kendi POS cihazınızdan geçirin, sonra kayda Nakit, Kart, Havale veya Diğer olarak işleyin; kısmi ödemeler de dahil.',
          },
          {
            q: 'Hangi raporları alırım?',
            a: 'Günlük, haftalık, aylık ve yıllık satışlar, yazdırılabilir bir gün sonu raporu ve satışlarınızın CSV dosyası.',
          },
          {
            q: 'Neleri yapmaz?',
            a: 'Parça stoğu takip etmez, vergi oranından vergi hesaplamaz ve mesajları otomatik göndermez. Müşteri bilgilendirmeleri Mesajlar, WhatsApp veya Mail’de hazır yazılmış olarak açılır; gönder’e siz basarsınız.',
          },
          {
            q: 'Nasıl yardım alırım?',
            a: 'Bize e-posta gönderin. Mesajınız geliştiricilere ulaşır:',
            email: true,
          },
        ],
        starsLabel: '5 üzerinden 5 yıldız',
        languagesLabel: 'Diller',
        inEnglish: 'In English',
      }}
    />
  )
}
