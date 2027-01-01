/*
  The words around the phone demo (PhoneDemo) on the translated landing pages.
  The captures inside the phone are of the English app and stay English; the
  note under the phone says so. The English homepage uses PhoneDemo's own
  wording and passes none of this.
*/
import { type LandingLang } from '@/lib/landingLanguages'

export type DemoFeatureKey =
  'tickets' | 'book' | 'pay' | 'receipts' | 'updates' | 'tax'

export interface DemoLabels {
  cue: string
  cueAction: string
  note: string
  reset: string
  featuresLabel: string
  features: Record<DemoFeatureKey, { name: string; line: string }>
  /** Toasts. `sent` takes the channel (SMS, WhatsApp, Email) as {channel}. */
  say: { sent: string; shared: string; printed: string; skipped: string }
  /** The line beside the download button. */
  facts: string
  qrAlt: string
}

export const DEMO_LABELS: Record<LandingLang, DemoLabels> = {
  es: {
    cue: 'Esta es la app real.',
    cueAction: 'Toca un ticket.',
    note: 'Pantallas reales de la app, aquí en inglés. No se guarda ni se envía nada.',
    reset: 'Empezar de nuevo',
    featuresLabel: 'Compruébalo tú mismo. Toca una:',
    features: {
      tickets: {
        name: 'Tickets de reparación',
        line: 'Cada trabajo en una pantalla, de la recepción a la entrega',
      },
      book: {
        name: 'Registrar una reparación',
        line: 'Un formulario: equipo, falla, cliente. Listo.',
      },
      pay: {
        name: 'Registrar pagos',
        line: 'Pagado, pago parcial o pendiente, en el ticket',
      },
      receipts: {
        name: 'Recibos editables',
        line: 'Tu texto, tus condiciones. Es tu taller.',
      },
      updates: {
        name: 'Avisos al cliente',
        line: 'SMS, WhatsApp o correo cuando esté listo',
      },
      tax: {
        name: 'Impuestos e IVA',
        line: 'Tu número fiscal, en cada recibo',
      },
    },
    say: {
      sent: 'Solo demo: no se envió nada por {channel}',
      shared: 'Solo demo: no se compartió nada',
      printed: 'Solo demo: no se imprimió nada',
      skipped: 'No forma parte de esta demo',
    },
    facts:
      'Sin cuenta. Funciona sin conexión. iPhone y iPad, también los antiguos.',
    qrAlt: 'Código QR que abre PhoneRepairPOS en el App Store',
  },
  pt: {
    cue: 'Este é o app de verdade.',
    cueAction: 'Toque em uma ordem.',
    note: 'Telas reais do app, aqui em inglês. Nada é salvo nem enviado.',
    reset: 'Começar de novo',
    featuresLabel: 'Veja você mesmo. Toque em uma:',
    features: {
      tickets: {
        name: 'Ordens de serviço',
        line: 'Cada serviço em uma tela, da entrada à retirada',
      },
      book: {
        name: 'Registrar um reparo',
        line: 'Um formulário: aparelho, defeito, cliente. Pronto.',
      },
      pay: {
        name: 'Registrar pagamentos',
        line: 'Pago, parcial ou em aberto, na própria ordem',
      },
      receipts: {
        name: 'Recibos editáveis',
        line: 'Seu texto, seus termos. A loja é sua.',
      },
      updates: {
        name: 'Avisos ao cliente',
        line: 'SMS, WhatsApp ou e-mail quando ficar pronto',
      },
      tax: { name: 'Impostos', line: 'Seu número fiscal, em cada recibo' },
    },
    say: {
      sent: 'Só demonstração: nada foi enviado por {channel}',
      shared: 'Só demonstração: nada foi compartilhado',
      printed: 'Só demonstração: nada foi impresso',
      skipped: 'Não faz parte desta demonstração',
    },
    facts:
      'Sem cadastro. Funciona offline. iPhone e iPad, até os mais antigos.',
    qrAlt: 'QR code que abre o PhoneRepairPOS na App Store',
  },
  fr: {
    cue: 'Voici la vraie app.',
    cueAction: 'Touchez un ticket.',
    note: 'Écrans réels de l’app, ici en anglais. Rien n’est enregistré ni envoyé.',
    reset: 'Recommencer',
    featuresLabel: 'Voyez par vous-même. Touchez-en une :',
    features: {
      tickets: {
        name: 'Tickets de réparation',
        line: 'Chaque réparation sur un écran, du dépôt au retrait',
      },
      book: {
        name: 'Enregistrer une réparation',
        line: 'Un formulaire : appareil, panne, client. C’est tout.',
      },
      pay: {
        name: 'Enregistrer les paiements',
        line: 'Payé, acompte ou reste dû, sur le ticket',
      },
      receipts: {
        name: 'Reçus modifiables',
        line: 'Votre texte, vos conditions. C’est votre atelier.',
      },
      updates: {
        name: 'Notifications client',
        line: 'SMS, WhatsApp ou e-mail quand c’est prêt',
      },
      tax: {
        name: 'Taxes et TVA',
        line: 'Votre numéro de TVA, sur chaque reçu',
      },
    },
    say: {
      sent: 'Démo uniquement : rien n’a été envoyé par {channel}',
      shared: 'Démo uniquement : rien n’a été partagé',
      printed: 'Démo uniquement : rien n’a été imprimé',
      skipped: 'Ne fait pas partie de cette démo',
    },
    facts: 'Sans compte. Fonctionne hors ligne. iPhone et iPad, même anciens.',
    qrAlt: 'Code QR qui ouvre PhoneRepairPOS sur l’App Store',
  },
  de: {
    cue: 'Das ist die echte App.',
    cueAction: 'Tippen Sie auf ein Ticket.',
    note: 'Echte Bildschirme aus der App, hier auf Englisch. Nichts wird gespeichert oder gesendet.',
    reset: 'Von vorn beginnen',
    featuresLabel: 'Überzeugen Sie sich selbst. Tippen Sie auf eine Funktion:',
    features: {
      tickets: {
        name: 'Reparatur-Tickets',
        line: 'Jeder Auftrag auf einem Bildschirm, von Annahme bis Abholung',
      },
      book: {
        name: 'Reparatur annehmen',
        line: 'Ein Formular: Gerät, Fehler, Kunde. Fertig.',
      },
      pay: {
        name: 'Zahlungen erfassen',
        line: 'Bezahlt, angezahlt oder offen, direkt im Ticket',
      },
      receipts: {
        name: 'Belege zum Anpassen',
        line: 'Ihr Text, Ihre Bedingungen. Es ist Ihr Laden.',
      },
      updates: {
        name: 'Kunden-Benachrichtigungen',
        line: 'SMS, WhatsApp oder E-Mail, sobald es fertig ist',
      },
      tax: {
        name: 'Steuern & MwSt.',
        line: 'Ihre Steuernummer, auf jedem Beleg',
      },
    },
    say: {
      sent: 'Nur Demo: Es wurde nichts per {channel} gesendet',
      shared: 'Nur Demo: Es wurde nichts geteilt',
      printed: 'Nur Demo: Es wurde nichts gedruckt',
      skipped: 'Nicht Teil dieser Demo',
    },
    facts:
      'Kein Konto nötig. Funktioniert offline. iPhone und iPad, auch ältere.',
    qrAlt: 'QR-Code, der PhoneRepairPOS im App Store öffnet',
  },
  it: {
    cue: 'Questa è la vera app.',
    cueAction: 'Tocca una scheda.',
    note: 'Schermate reali dell’app, qui in inglese. Nulla viene salvato o inviato.',
    reset: 'Ricomincia',
    featuresLabel: 'Guarda tu stesso. Toccane una:',
    features: {
      tickets: {
        name: 'Schede di riparazione',
        line: 'Ogni lavoro in una schermata, dall’accettazione al ritiro',
      },
      book: {
        name: 'Registra una riparazione',
        line: 'Un modulo: dispositivo, guasto, cliente. Fatto.',
      },
      pay: {
        name: 'Registra i pagamenti',
        line: 'Pagato, acconto o da saldare, sulla scheda',
      },
      receipts: {
        name: 'Ricevute modificabili',
        line: 'Il tuo testo, le tue condizioni. Il negozio è tuo.',
      },
      updates: {
        name: 'Avvisi al cliente',
        line: 'SMS, WhatsApp o email quando è pronto',
      },
      tax: {
        name: 'Tasse e IVA',
        line: 'La tua partita IVA, su ogni ricevuta',
      },
    },
    say: {
      sent: 'Solo demo: nulla è stato inviato via {channel}',
      shared: 'Solo demo: nulla è stato condiviso',
      printed: 'Solo demo: nulla è stato stampato',
      skipped: 'Non fa parte di questa demo',
    },
    facts:
      'Nessun account. Funziona offline. iPhone e iPad, anche i più vecchi.',
    qrAlt: 'Codice QR che apre PhoneRepairPOS sull’App Store',
  },
  ja: {
    cue: '実際のアプリです。',
    cueAction: '伝票をタップ。',
    note: '実際のアプリ画面です（表示は英語）。保存も送信もされません。',
    reset: '最初からやり直す',
    featuresLabel: '実際に試せます。タップしてください：',
    features: {
      tickets: {
        name: '修理伝票',
        line: '受付からお渡しまで、すべての作業を1画面で',
      },
      book: {
        name: '修理を受け付ける',
        line: 'フォームは1つ。端末、症状、お客様。以上。',
      },
      pay: {
        name: '支払いを記録',
        line: '支払い済み・一部入金・未払いを伝票で管理',
      },
      receipts: {
        name: '編集できるレシート',
        line: '文面も規約も自由に。あなたのお店です。',
      },
      updates: {
        name: 'お客様への連絡',
        line: '修理完了をSMS・WhatsApp・メールで',
      },
      tax: { name: '消費税', line: '税番号をすべてのレシートに' },
    },
    say: {
      sent: 'デモのため、{channel}は送信されていません',
      shared: 'デモのため、共有されていません',
      printed: 'デモのため、印刷されていません',
      skipped: 'このデモには含まれていません',
    },
    facts: 'アカウント不要。オフライン対応。古いiPhoneやiPadでも使えます。',
    qrAlt: 'App StoreでPhoneRepairPOSを開くQRコード',
  },
  ru: {
    cue: 'Это настоящее приложение.',
    cueAction: 'Нажмите на заявку.',
    note: 'Реальные экраны приложения, здесь на английском. Ничего не сохраняется и не отправляется.',
    reset: 'Начать заново',
    featuresLabel: 'Убедитесь сами. Нажмите на любую:',
    features: {
      tickets: {
        name: 'Заявки на ремонт',
        line: 'Каждый заказ на одном экране, от приёма до выдачи',
      },
      book: {
        name: 'Приём в ремонт',
        line: 'Одна форма: устройство, неисправность, клиент. Готово.',
      },
      pay: {
        name: 'Учёт оплат',
        line: 'Оплачено, частично или долг — прямо в заявке',
      },
      receipts: {
        name: 'Редактируемые чеки',
        line: 'Ваш текст, ваши условия. Это ваша мастерская.',
      },
      updates: {
        name: 'Уведомления клиентам',
        line: 'SMS, WhatsApp или email, когда готово',
      },
      tax: { name: 'Налоги и НДС', line: 'Ваш налоговый номер на каждом чеке' },
    },
    say: {
      sent: 'Только демо: по {channel} ничего не отправлено',
      shared: 'Только демо: ничего не передано',
      printed: 'Только демо: ничего не напечатано',
      skipped: 'Не входит в это демо',
    },
    facts: 'Без регистрации. Работает офлайн. iPhone и iPad, даже старые.',
    qrAlt: 'QR-код, открывающий PhoneRepairPOS в App Store',
  },
  zh: {
    cue: '这是真实的应用。',
    cueAction: '点按一张工单。',
    note: '应用的真实界面（此处为英文）。不会保存或发送任何内容。',
    reset: '重新开始',
    featuresLabel: '亲自试试，点按任意一项：',
    features: {
      tickets: { name: '维修工单', line: '每单维修一屏掌握，从接件到取机' },
      book: { name: '登记维修', line: '一张表单：设备、故障、客户。完成。' },
      pay: { name: '记录收款', line: '已付、部分付款或欠款，都记在工单上' },
      receipts: {
        name: '可编辑的小票',
        line: '您的措辞，您的条款。这是您的店。',
      },
      updates: {
        name: '客户通知',
        line: '修好后通过短信、WhatsApp或邮件通知',
      },
      tax: { name: '税费', line: '您的税号，印在每张收据上' },
    },
    say: {
      sent: '仅为演示：未通过{channel}发送任何内容',
      shared: '仅为演示：未分享任何内容',
      printed: '仅为演示：未打印任何内容',
      skipped: '不在本演示范围内',
    },
    facts: '无需注册账号。离线可用。iPhone和iPad，旧机型也能用。',
    qrAlt: '在App Store打开PhoneRepairPOS的二维码',
  },
  tr: {
    cue: 'Bu gerçek uygulama.',
    cueAction: 'Bir kayda dokunun.',
    note: 'Uygulamanın gerçek ekranları, burada İngilizce. Hiçbir şey kaydedilmez veya gönderilmez.',
    reset: 'Baştan başla',
    featuresLabel: 'Kendiniz görün. Birine dokunun:',
    features: {
      tickets: {
        name: 'Tamir kayıtları',
        line: 'Her iş tek ekranda, teslim alıştan teslimata',
      },
      book: {
        name: 'Tamir kaydı açın',
        line: 'Tek form: cihaz, arıza, müşteri. Bitti.',
      },
      pay: {
        name: 'Ödemeleri kaydedin',
        line: 'Ödendi, kısmi ödendi veya borçlu, kaydın üzerinde',
      },
      receipts: {
        name: 'Düzenlenebilir fişler',
        line: 'Sizin metniniz, sizin koşullarınız. Dükkân sizin.',
      },
      updates: {
        name: 'Müşteri bilgilendirme',
        line: 'Hazır olunca SMS, WhatsApp veya e-posta',
      },
      tax: { name: 'Vergi ve KDV', line: 'Vergi numaranız, her fişte' },
    },
    say: {
      sent: 'Yalnızca demo: {channel} ile hiçbir şey gönderilmedi',
      shared: 'Yalnızca demo: hiçbir şey paylaşılmadı',
      printed: 'Yalnızca demo: hiçbir şey yazdırılmadı',
      skipped: 'Bu demonun parçası değil',
    },
    facts:
      'Hesap gerekmez. Çevrimdışı çalışır. iPhone ve iPad, eski modeller dahil.',
    qrAlt: 'PhoneRepairPOS’u App Store’da açan QR kodu',
  },
  id: {
    cue: 'Ini aplikasi aslinya.',
    cueAction: 'Ketuk satu tiket.',
    note: 'Layar asli dari aplikasi, di sini dalam bahasa Inggris. Tidak ada yang disimpan atau dikirim.',
    reset: 'Mulai lagi',
    featuresLabel: 'Buktikan sendiri. Ketuk salah satu:',
    features: {
      tickets: {
        name: 'Tiket servis',
        line: 'Setiap pekerjaan di satu layar, dari terima sampai diambil',
      },
      book: {
        name: 'Catat servis',
        line: 'Satu formulir: perangkat, kerusakan, pelanggan. Selesai.',
      },
      pay: {
        name: 'Catat pembayaran',
        line: 'Lunas, bayar sebagian, atau belum bayar, di tiketnya',
      },
      receipts: {
        name: 'Struk yang bisa diedit',
        line: 'Kata-kata Anda, ketentuan Anda. Ini toko Anda.',
      },
      updates: {
        name: 'Kabar untuk pelanggan',
        line: 'SMS, WhatsApp, atau email saat sudah selesai',
      },
      tax: { name: 'Pajak & PPN', line: 'Nomor pajak Anda, di setiap struk' },
    },
    say: {
      sent: 'Hanya demo: tidak ada yang dikirim lewat {channel}',
      shared: 'Hanya demo: tidak ada yang dibagikan',
      printed: 'Hanya demo: tidak ada yang dicetak',
      skipped: 'Bukan bagian dari demo ini',
    },
    facts:
      'Tanpa akun. Bisa dipakai offline. iPhone dan iPad, termasuk yang lama.',
    qrAlt: 'Kode QR yang membuka PhoneRepairPOS di App Store',
  },
  vi: {
    cue: 'Đây là ứng dụng thật.',
    cueAction: 'Chạm vào một phiếu.',
    note: 'Màn hình thật của ứng dụng, ở đây bằng tiếng Anh. Không có gì được lưu hay gửi đi.',
    reset: 'Bắt đầu lại',
    featuresLabel: 'Hãy tự mình xem. Chạm vào một mục:',
    features: {
      tickets: {
        name: 'Phiếu sửa chữa',
        line: 'Mỗi máy trên một màn hình, từ lúc nhận đến lúc trả',
      },
      book: {
        name: 'Nhận máy sửa',
        line: 'Một biểu mẫu: thiết bị, lỗi, khách hàng. Xong.',
      },
      pay: {
        name: 'Ghi nhận thanh toán',
        line: 'Đã trả, trả một phần hoặc còn nợ, ngay trên phiếu',
      },
      receipts: {
        name: 'Biên nhận chỉnh sửa được',
        line: 'Lời lẽ của bạn, điều khoản của bạn. Tiệm là của bạn.',
      },
      updates: {
        name: 'Báo cho khách',
        line: 'SMS, WhatsApp hoặc email khi máy đã xong',
      },
      tax: {
        name: 'Thuế & VAT',
        line: 'Mã số thuế của bạn, trên mọi biên nhận',
      },
    },
    say: {
      sent: 'Chỉ là bản demo: không có gì được gửi qua {channel}',
      shared: 'Chỉ là bản demo: không có gì được chia sẻ',
      printed: 'Chỉ là bản demo: không có gì được in',
      skipped: 'Không thuộc bản demo này',
    },
    facts:
      'Không cần tài khoản. Dùng được ngoại tuyến. iPhone và iPad, kể cả máy đời cũ.',
    qrAlt: 'Mã QR mở PhoneRepairPOS trên App Store',
  },
  th: {
    cue: 'นี่คือแอปจริง',
    cueAction: 'แตะที่ใบงาน',
    note: 'หน้าจอจริงจากแอป ในที่นี้เป็นภาษาอังกฤษ ไม่มีการบันทึกหรือส่งข้อมูลใด ๆ',
    reset: 'เริ่มใหม่',
    featuresLabel: 'ลองดูด้วยตัวเอง แตะสักข้อ:',
    features: {
      tickets: {
        name: 'ใบงานซ่อม',
        line: 'ทุกงานในหน้าจอเดียว ตั้งแต่รับเครื่องจนถึงส่งคืน',
      },
      book: { name: 'รับงานซ่อม', line: 'ฟอร์มเดียว: เครื่อง อาการ ลูกค้า จบ' },
      pay: {
        name: 'บันทึกการชำระเงิน',
        line: 'จ่ายแล้ว จ่ายบางส่วน หรือค้างชำระ อยู่ในใบงาน',
      },
      receipts: {
        name: 'ใบเสร็จที่แก้ไขได้',
        line: 'ข้อความของคุณ เงื่อนไขของคุณ ร้านของคุณ',
      },
      updates: { name: 'แจ้งลูกค้า', line: 'SMS, WhatsApp หรืออีเมลเมื่อซ่อมเสร็จ' },
      tax: { name: 'ภาษีและ VAT', line: 'เลขประจำตัวผู้เสียภาษีของคุณ บนใบเสร็จทุกใบ' },
    },
    say: {
      sent: 'เดโมเท่านั้น: ไม่มีการส่งอะไรทาง {channel}',
      shared: 'เดโมเท่านั้น: ไม่มีการแชร์อะไร',
      printed: 'เดโมเท่านั้น: ไม่มีการพิมพ์อะไร',
      skipped: 'ไม่ได้อยู่ในเดโมนี้',
    },
    facts: 'ไม่ต้องมีบัญชี ใช้งานออฟไลน์ได้ iPhone และ iPad รวมถึงรุ่นเก่า',
    qrAlt: 'คิวอาร์โค้ดที่เปิด PhoneRepairPOS บน App Store',
  },
  hi: {
    cue: 'यह असली ऐप है।',
    cueAction: 'किसी टिकट पर टैप करें।',
    note: 'ऐप की असली स्क्रीन, यहाँ अंग्रेज़ी में। कुछ भी सेव या भेजा नहीं जाता।',
    reset: 'फिर से शुरू करें',
    featuresLabel: 'ख़ुद देख लीजिए। किसी एक पर टैप करें:',
    features: {
      tickets: {
        name: 'रिपेयर टिकट',
        line: 'हर काम एक स्क्रीन पर, जमा करने से लेकर वापसी तक',
      },
      book: {
        name: 'रिपेयर दर्ज करें',
        line: 'एक फ़ॉर्म: डिवाइस, ख़राबी, ग्राहक। बस।',
      },
      pay: {
        name: 'भुगतान दर्ज करें',
        line: 'पूरा भुगतान, आंशिक या बकाया, टिकट पर ही',
      },
      receipts: {
        name: 'बदली जा सकने वाली रसीदें',
        line: 'आपके शब्द, आपकी शर्तें। दुकान आपकी है।',
      },
      updates: {
        name: 'ग्राहक को सूचना',
        line: 'तैयार होने पर SMS, WhatsApp या ईमेल',
      },
      tax: { name: 'टैक्स और GST', line: 'आपका टैक्स नंबर, हर रसीद पर' },
    },
    say: {
      sent: 'सिर्फ़ डेमो: {channel} से कुछ नहीं भेजा गया',
      shared: 'सिर्फ़ डेमो: कुछ भी शेयर नहीं हुआ',
      printed: 'सिर्फ़ डेमो: कुछ भी प्रिंट नहीं हुआ',
      skipped: 'इस डेमो का हिस्सा नहीं',
    },
    facts: 'अकाउंट की ज़रूरत नहीं। ऑफ़लाइन चलता है। iPhone और iPad, पुराने भी।',
    qrAlt: 'QR कोड जो App Store पर PhoneRepairPOS खोलता है',
  },
  ar: {
    cue: 'هذا هو التطبيق الحقيقي.',
    cueAction: 'اضغط على تذكرة.',
    note: 'شاشات حقيقية من التطبيق، وهي هنا بالإنجليزية. لا يُحفظ أو يُرسل أي شيء.',
    reset: 'ابدأ من جديد',
    featuresLabel: 'جرّب بنفسك. اضغط على واحدة:',
    features: {
      tickets: {
        name: 'تذاكر الصيانة',
        line: 'كل عملية في شاشة واحدة، من الاستلام إلى التسليم',
      },
      book: {
        name: 'تسجيل صيانة',
        line: 'نموذج واحد: الجهاز، العطل، العميل. انتهى.',
      },
      pay: {
        name: 'تسجيل المدفوعات',
        line: 'مدفوع، مدفوع جزئيًا أو مستحق، على التذكرة',
      },
      receipts: {
        name: 'إيصالات قابلة للتعديل',
        line: 'صياغتك وشروطك. إنه محلك.',
      },
      updates: {
        name: 'إشعارات العملاء',
        line: 'رسالة قصيرة أو واتساب أو بريد إلكتروني عند الجاهزية',
      },
      tax: {
        name: 'الضرائب وضريبة القيمة المضافة',
        line: 'رقمك الضريبي على كل إيصال',
      },
    },
    say: {
      sent: 'عرض تجريبي فقط: لم يُرسل شيء عبر {channel}',
      shared: 'عرض تجريبي فقط: لم تتم مشاركة أي شيء',
      printed: 'عرض تجريبي فقط: لم يُطبع شيء',
      skipped: 'ليس جزءًا من هذا العرض التجريبي',
    },
    facts: 'بلا حساب. يعمل بدون إنترنت. iPhone و iPad، حتى القديمة منها.',
    qrAlt: 'رمز QR يفتح PhoneRepairPOS في App Store',
  },
  he: {
    cue: 'זו האפליקציה האמיתית.',
    cueAction: 'הקישו על כרטיס.',
    note: 'מסכים אמיתיים מהאפליקציה, כאן באנגלית. שום דבר לא נשמר ולא נשלח.',
    reset: 'להתחיל מחדש',
    featuresLabel: 'תראו בעצמכם. הקישו על אחת:',
    features: {
      tickets: {
        name: 'כרטיסי תיקון',
        line: 'כל עבודה במסך אחד, מהקבלה ועד האיסוף',
      },
      book: { name: 'רישום תיקון', line: 'טופס אחד: מכשיר, תקלה, לקוח. זהו.' },
      pay: {
        name: 'רישום תשלומים',
        line: 'שולם, שולם חלקית או חוב, על הכרטיס',
      },
      receipts: {
        name: 'קבלות שאפשר לערוך',
        line: 'הניסוח שלכם, התנאים שלכם. זו המעבדה שלכם.',
      },
      updates: {
        name: 'עדכונים ללקוח',
        line: 'SMS, WhatsApp או אימייל כשהמכשיר מוכן',
      },
      tax: { name: 'מסים ומע״מ', line: 'מספר העוסק שלכם, על כל קבלה' },
    },
    say: {
      sent: 'הדגמה בלבד: שום דבר לא נשלח ב-{channel}',
      shared: 'הדגמה בלבד: שום דבר לא שותף',
      printed: 'הדגמה בלבד: שום דבר לא הודפס',
      skipped: 'לא חלק מההדגמה הזאת',
    },
    facts: 'בלי חשבון. עובדת בלי אינטרנט. iPhone ו-iPad, גם ישנים.',
    qrAlt: 'קוד QR שפותח את PhoneRepairPOS ב-App Store',
  },
}
