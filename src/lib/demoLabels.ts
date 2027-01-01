/*
  The words around the phone demo (PhoneDemo) on the translated landing pages.
  The captures inside the phone are of the English app and stay English; the
  note under the phone says so. The English homepage uses PhoneDemo's own
  wording and passes none of this.
*/
export type DemoFeatureKey =
  | 'tickets'
  | 'book'
  | 'pay'
  | 'receipts'
  | 'updates'
  | 'tax'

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

export type LandingLang = 'es' | 'pt' | 'fr' | 'de' | 'it' | 'ja' | 'ru' | 'zh'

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
}
