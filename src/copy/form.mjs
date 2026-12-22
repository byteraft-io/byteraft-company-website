// The enquiry form, in each language. Two sets of words: one for "send it from your own email" (no sending address is
// set in config.mjs) and one for sending straight from the page.
export default {
  'zh-Hant': {
    slip: ['查詢單', 'ENQUIRY'],
    h: '告訴我們|你想解決甚麼', p: '用幾句話說明就可以，不用準備文件。我們會以電郵回覆，並安排一次免費諮詢。',
    name: '姓名', org: '公司或機構', email: '電郵', phone: '電話或 WhatsApp', need: '想查詢的服務', many: '可選多項', unsure: '未確定', message: '你的情況', optional: '選填',
    hint: '例如：訂單用 Excel 記錄，經常出錯，想改用系統。',
    submitMail: '預覽及寄出', noteMail: '按下後會顯示已填好的查詢內容，由你選擇用 Gmail、Outlook 或其他電郵寄出。在你寄出之前，我們不會收到任何資料。',
    submitSend: '送出查詢', noteSend: '資料只會用來回覆這次查詢。',
    subject: '網站查詢', lName: '姓名', lOrg: '公司或機構', lEmail: '電郵', lPhone: '電話或 WhatsApp', lNeed: '服務', none: '未填',
    ready: '查詢已寫好，但仍未寄出', readyP: '請選擇一個方法寄到 {email}。寄出之後，我們才會收到。',
    copy: '複製內容', copied: '已複製。請貼到電郵，寄到 {email}。', gmail: '用 Gmail 寄出', outlook: '用 Outlook 寄出', mail: '用電郵程式寄出', edit: '返回修改',
    sending: '正在送出', sent: '已送出', sentP: '我們已收到你的查詢，會以電郵回覆。以下是你送出的內容。',
    failed: '未能送出', failedP: '你填寫的內容仍然保留。可以再試一次，或者用以下方法寄到 {email}。',
    errName: '請填寫姓名。', errEmail: '請填寫有效的電郵地址，讓我們可以回覆。', errMessage: '請簡單說明你的情況。',
  },
  en: {
    slip: ['Enquiry', '查詢單'],
    h: 'Tell us what you|want to fix', p: 'A few sentences are enough. No documents needed. We reply by email and arrange a free consultation.',
    name: 'Name', org: 'Company or organisation', email: 'Email', phone: 'Phone or WhatsApp', need: 'What is it about?', many: 'Tick any', unsure: 'Not sure', message: 'Your situation', optional: 'optional',
    hint: 'For example: we keep orders in Excel, mistakes are common, and we want a proper system.',
    submitMail: 'Preview and send', noteMail: 'You will see your finished enquiry and choose how to send it: Gmail, Outlook or another email app. We receive nothing until you send it.',
    submitSend: 'Send enquiry', noteSend: 'We use your details only to answer this enquiry.',
    subject: 'Website enquiry', lName: 'Name', lOrg: 'Company', lEmail: 'Email', lPhone: 'Phone or WhatsApp', lNeed: 'Service', none: 'not given',
    ready: 'Your enquiry is written but not sent yet', readyP: 'Choose a way to send it to {email}. We receive it only after you send it.',
    copy: 'Copy the text', copied: 'Copied. Paste it into an email to {email}.', gmail: 'Send with Gmail', outlook: 'Send with Outlook', mail: 'Send with my email app', edit: 'Go back and edit',
    sending: 'Sending', sent: 'Sent', sentP: 'We have your enquiry and will reply by email. This is what you sent.',
    failed: 'It could not be sent', failedP: 'What you typed is still here. Try again, or send it to {email} in one of these ways.',
    errName: 'Please enter your name.', errEmail: 'Please enter a valid email address so that we can reply.', errMessage: 'Please describe your situation briefly.',
  },
};
