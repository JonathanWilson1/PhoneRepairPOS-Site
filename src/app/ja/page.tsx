import { type Metadata } from 'next'

import { LocalizedLanding } from '@/components/LocalizedLanding'
import { hreflangAlternates } from '@/components/landingAlternates'

export const metadata: Metadata = {
  title: 'スマホ修理店向けPOSアプリ',
  description:
    'スマホ修理店のためのPOSアプリ。営業電話なし、アカウント登録も不要。修理伝票の作成、SMS・WhatsApp・メールでの顧客通知、会計、PDF領収書をiPhoneとiPadで。オフラインで動作、日本語対応。',
  alternates: hreflangAlternates('/ja'),
  openGraph: { locale: 'ja_JP' },
}

export default function Page() {
  return (
    <LocalizedLanding
      strings={{
        lang: 'ja',
        langName: '日本語',
        heroTitle: 'あなたはスマホを直す。私たちはPOSを直しました。',
        heroSubtitle:
          '営業担当は抜きで、開発者と直接話せます。ダウンロードするだけで使えるスマホ修理店向けPOS。',
        cta: 'App Storeでダウンロード',
        fixedHeading: '私たちが直したこと',
        fixedBody: [
          '多くの修理店向けソフトは、製品を使う前にデモの予約や営業トークを挟み、そのうえ修理カウンターには必要のない機能まで山ほど付いてきます。PhoneRepairPOSはその逆です。ダウンロードしたら、すぐに最初の修理を受け付けられます。',
          '私たちは、PhoneRepairPOSを始める前に何年もPOSソフトを開発してきた、経験豊富な開発者の小さなチームです。ご意見は真剣に受け止めます。あなたのメッセージはコードを書く本人に届き、次に作るものを左右します。私たちの言葉だけでなく、レビューをご覧ください。',
        ],
        reviews: [
          {
            body: 'スマホ修理の管理に毎日使っています。そのための最高のアプリです！（しかも無料！）',
            by: 'Charlie bur',
            where: 'アメリカ',
          },
          {
            body: 'このアプリのおかげでスマホ修理の仕事がとても効率的になりました。開発者も親切で、問い合わせにすぐ答えてくれます。',
            by: 'Bobby567892937',
            where: 'イギリス',
          },
          {
            body: '特別な知識がなくても、わかりやすく使いこなせます',
            by: 'Mirza Siddiq Baig',
            where: 'マルタ',
          },
        ],
        reviewsSource: [
          '',
          'App Store',
          'の実際のレビューを英語から翻訳したものです。',
        ],
        faqHeading: '料金とよくある質問',
        faq: [
          {
            q: '料金はいくらですか?',
            a: 'PhoneRepairPOSはApp Storeから無料でダウンロードできます。アカウントもカードも不要で、すぐに始められます。',
          },
          {
            q: '何が必要ですか?',
            a: 'iOS 17以降のiPhoneまたはiPadです。1つのアプリがどちらでも動きます。Android版、Windows版、ウェブ版はありません。',
          },
          {
            q: 'インターネットがなくても使えますか?',
            a: 'はい。修理伝票、支払い、レシートはオフラインで使え、データはデバイスに保存されます。複数のデバイスで使うには、Appleでサインインし、QRコードを読み取ってほかのデバイスを追加します。同期にはインターネット接続が必要です。',
          },
          {
            q: 'どのプリンターに対応していますか?',
            a: 'ESC/POS対応のBluetoothサーマルレシートプリンター(57/58 mmまたは80 mmロール紙)と、ページ全体の印刷用にAirPrint対応プリンターすべてです。レシートはPDFで共有することもできます。USB接続またはネットワーク接続のみのレシートプリンターは接続できません。',
          },
          {
            q: 'カード決済はできますか?',
            a: '支払いを記録するもので、決済処理は行いません。カードはお店の決済端末で処理し、伝票に現金、カード、銀行振込、その他として記録します。一部入金も記録できます。',
          },
          {
            q: 'どんなレポートがありますか?',
            a: '日別、週別、月別、年別の売上、印刷できる日次締めレポート、売上のCSVファイルです。',
          },
          {
            q: 'できないことは何ですか?',
            a: '部品の在庫管理、税率からの税額計算、メッセージの自動送信はできません。お客様への連絡は、メッセージ、WhatsApp、メールに文面が入った状態で開き、お店の方が送信します。',
          },
          {
            q: 'サポートを受けるには?',
            a: 'メールでご連絡ください。メッセージは開発者に直接届きます:',
            email: true,
          },
        ],
        starsLabel: '5つ星のうち5',
        languagesLabel: '言語',
        inEnglish: 'In English',
      }}
    />
  )
}
