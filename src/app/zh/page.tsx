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
        faqHeading: '价格与常见问题',
        faq: [
          {
            q: '多少钱?',
            a: 'PhoneRepairPOS 可在 App Store 免费下载。无需账户,也无需银行卡,即可开始使用。',
          },
          {
            q: '需要什么设备?',
            a: '运行 iOS 17 或更高版本的 iPhone 或 iPad。同一个 App 在两者上都能用。没有 Android、Windows 或网页版。',
          },
          {
            q: '没有网络能用吗?',
            a: '可以。维修单、收款和小票都能离线使用,数据保存在你的设备上。要在多台设备上使用,请通过 Apple 登录,再扫描二维码添加其他设备;同步需要联网。',
          },
          {
            q: '支持哪些打印机?',
            a: '使用 ESC/POS 的蓝牙热敏小票打印机,纸卷宽 57/58 mm 或 80 mm;整页打印可用任何 AirPrint 打印机。小票也可以用 PDF 分享。只有 USB 或网络接口的小票打印机无法连接。',
          },
          {
            q: '能刷卡收款吗?',
            a: '它只记录收款,不处理支付。请在你自己的刷卡终端上收款,然后在维修单上记录现金、银行卡、银行转账或其他,也包括部分付款。',
          },
          {
            q: '有哪些报表?',
            a: '按日、周、月、年查看销售额,可打印的日结报表,以及销售记录的 CSV 文件。',
          },
          {
            q: '它不能做什么?',
            a: '不管理配件库存,不按税率计算税额,也不会自动发送消息。给顾客的通知会在“信息”、WhatsApp 或“邮件”中写好并打开,由你点击发送。',
          },
          {
            q: '如何获得帮助?',
            a: '给我们发邮件。你的消息会直接送到开发者手中:',
            email: true,
          },
        ],
        starsLabel: '5星（满分5星）',
        languagesLabel: '语言',
        inEnglish: 'In English',
      }}
    />
  )
}
