import { type Metadata } from 'next'

import { LocalizedLanding } from '@/components/LocalizedLanding'
import { hreflangAlternates } from '@/components/landingAlternates'

export const metadata: Metadata = {
  title: '手机维修店POS应用',
  description:
    '专为手机维修店打造的POS应用，无需销售电话，无需注册账号。维修工单、短信/WhatsApp/邮件客户通知、收款记录和PDF收据，支持iPhone和iPad。离线可用，完整中文界面。',
  alternates: hreflangAlternates('/zh'),
  openGraph: { locale: 'zh_CN' },
}

export default function Page() {
  return (
    <LocalizedLanding
      strings={{
        lang: 'zh',
        langName: '中文',
        heroTitle: '您修手机，我们修好了POS。',
        heroSubtitle: '跳过销售，直接与开发者沟通。下载即用的手机维修店POS。',
        cta: '在App Store下载',
        fixedHeading: '我们修好了什么',
        fixedBody: [
          '大多数维修店软件会在您和产品之间安排一次演示电话和一番推销，然后给您的功能远远超出维修柜台的需要。PhoneRepairPOS正好相反：下载后马上就能登记第一单维修。',
          '我们是一支经验丰富的小型开发团队，在创办PhoneRepairPOS之前做了多年的POS软件。我们认真对待反馈：您的留言会直接送到写代码的人手中，并决定我们接下来做什么。不必只听我们说，看看用户评价。',
        ],
        reviews: [
          {
            body: '我每天都用它来记录手机维修，这是做这件事最好的应用！（而且还免费！）',
            by: 'Charlie bur',
            where: '美国',
          },
          {
            body: '这款应用让我的手机维修生意顺畅了很多。开发者也非常热心，回复咨询很及时。',
            by: 'Bobby567892937',
            where: '英国',
          },
          {
            body: '不需要专业知识也很容易上手',
            by: 'Mirza Siddiq Baig',
            where: '马耳他',
          },
        ],
        reviewsSource: ['来自', 'App Store', '的真实评价，译自英文。'],
        starsLabel: '5星（满分5星）',
        languagesLabel: '语言',
        inEnglish: 'In English',
      }}
    />
  )
}
