import { type Metadata } from 'next'

import { LocalizedLanding } from '@/components/LocalizedLanding'
import { hreflangAlternates } from '@/components/landingAlternates'

export const metadata: Metadata = {
  title: 'Aplikasi POS untuk Toko Servis HP',
  description:
    'Aplikasi POS untuk toko servis HP, tanpa telepon dari sales dan tanpa daftar akun. Tiket servis, kabar ke pelanggan lewat SMS dan WhatsApp, pencatatan pembayaran, dan struk di iPhone dan iPad. Bisa dipakai offline, dalam Bahasa Indonesia.',
  alternates: hreflangAlternates('/id'),
  openGraph: { locale: 'id_ID' },
}

export default function Page() {
  return (
    <LocalizedLanding
      strings={{
        lang: 'id',
        heroTitle: 'Anda memperbaiki HP. Kami memperbaiki POS-nya.',
        heroSubtitle:
          'Lewati sales-nya. Bicara langsung dengan developernya. POS servis HP yang tinggal diunduh.',
        cta: 'Unduh di App Store',
        fixedHeading: 'Apa yang kami perbaiki',
        fixedBody: [
          'Kebanyakan software toko servis menaruh sesi demo dan presentasi penjualan di antara Anda dan produknya, lalu memberi jauh lebih banyak daripada yang dibutuhkan meja servis. PhoneRepairPOS kebalikannya: unduh, lalu langsung catat servis pertama Anda.',
          'Kami tim kecil developer yang sangat berpengalaman, bertahun-tahun membangun software kasir sebelum memulai PhoneRepairPOS. Kami serius menanggapi masukan: pesan Anda sampai ke orang yang menulis kodenya dan ikut menentukan apa yang kami buat berikutnya. Jangan hanya percaya kata kami, baca ulasannya.',
        ],
        reviews: [
          {
            body: 'Saya pakai setiap hari untuk mencatat servis HP, dan ini aplikasi terbaik untuk itu! (Gratis pula!)',
            by: 'Charlie bur',
            where: 'Amerika Serikat',
          },
          {
            body: 'Aplikasi ini benar-benar merapikan usaha servis HP saya. Developernya juga sangat membantu dan cepat menjawab pertanyaan.',
            by: 'Bobby567892937',
            where: 'Inggris Raya',
          },
          {
            body: 'Mudah dipahami dan dipelajari tanpa pengetahuan khusus',
            by: 'Mirza Siddiq Baig',
            where: 'Malta',
          },
        ],
        reviewsSource: [
          'Ulasan asli dari ',
          'App Store',
          ', diterjemahkan dari bahasa Inggris.',
        ],
        faqHeading: 'Harga dan pertanyaan',
        faq: [
          {
            q: 'Berapa harganya?',
            a: 'PhoneRepairPOS gratis diunduh dari App Store. Anda tidak perlu akun atau kartu untuk mulai.',
          },
          {
            q: 'Apa yang saya butuhkan?',
            a: 'iPhone atau iPad dengan iOS 17 atau lebih baru. Satu aplikasi berjalan di keduanya. Tidak ada versi Android, Windows, atau web.',
          },
          {
            q: 'Apakah bisa dipakai tanpa internet?',
            a: 'Ya. Tiket, pembayaran, dan struk bisa dipakai offline dan disimpan di perangkat Anda. Untuk memakai lebih dari satu perangkat, masuk dengan Apple dan tambahkan perangkat lain dengan memindai kode QR; sinkronisasi butuh koneksi.',
          },
          {
            q: 'Printer apa yang didukung?',
            a: 'Printer struk termal Bluetooth yang memakai ESC/POS, dengan kertas rol 57/58 mm atau 80 mm, dan printer AirPrint apa pun untuk halaman penuh. Struk juga bisa dibagikan sebagai PDF. Printer struk yang hanya punya koneksi USB atau jaringan tidak bisa dihubungkan.',
          },
          {
            q: 'Apakah bisa menerima pembayaran kartu?',
            a: 'Aplikasi ini mencatat pembayaran, tidak memprosesnya. Gesek kartu di mesin EDC Anda sendiri, lalu catat Tunai, Kartu, Transfer Bank, atau Lainnya di tiket, termasuk pembayaran sebagian.',
          },
          {
            q: 'Laporan apa yang saya dapat?',
            a: 'Penjualan per hari, minggu, bulan, dan tahun, laporan tutup hari yang bisa dicetak, dan file CSV penjualan Anda.',
          },
          {
            q: 'Apa yang tidak bisa dilakukannya?',
            a: 'Tidak mencatat stok suku cadang, tidak menghitung pajak dari tarif pajak, dan tidak mengirim pesan secara otomatis. Kabar untuk pelanggan terbuka sudah tertulis di Pesan, WhatsApp, atau Mail, dan Anda yang menekan kirim.',
          },
          {
            q: 'Bagaimana cara mendapat bantuan?',
            a: 'Kirim email ke kami. Pesan Anda sampai ke developernya:',
            email: true,
          },
        ],
        starsLabel: '5 dari 5 bintang',
        languagesLabel: 'Bahasa',
        inEnglish: 'In English',
      }}
    />
  )
}
