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
        starsLabel: '5つ星のうち5',
        languagesLabel: '言語',
        inEnglish: 'In English',
      }}
    />
  )
}
