// Terms of use; on the Taiwan pages the company details as well.
import { COMPANY_ZH, LEGAL, OWNER } from '../config.mjs';
import { plainPage } from '../plain.mjs';

export const route = 'legal';
export const css = ['plain'];

const zh = COMPANY_ZH; const branch = LEGAL.twBranchName;
const twWho = zh ? `${zh}（Byteraft Limited）` : 'Byteraft Limited';
const own = (k) => [...(OWNER.brNumber ? [[k === 'en' ? 'BR number' : '商業登記', OWNER.brNumber]] : []), ...(OWNER.address[k] ? [[k === 'en' ? 'Address' : '地址', OWNER.address[k]]] : [])];

export const copy = {
  'zh-Hant': {
    title: '網站使用條款｜Byteraft Limited 香港',
    description: 'Byteraft 網站的使用條款：網站內容和樣本、服務報價與合約、知識產權和字型授權、外部連結，以及適用法律。',
    name: '使用條款', updated: '最後更新：2026 年 12 月',
    lede: '這些條款適用於瀏覽本網站。實際的服務安排，以雙方簽署的報價單或合約為準。',
    facts: [['公司', 'Byteraft Limited'], ['註冊地', '香港'], ...own('zh-Hant'), ['聯絡', '{email}']],
    clauses: [
      ['網站內容', '本網站介紹我們的服務和一般資訊，不構成要約、專業意見或法律意見。我們會盡力確保內容準確，但不保證內容完整、最新或沒有錯誤。Blog 文章中的價錢和規例以文章所示日期為準，作決定前請向有關公司或機構查證。'],
      ['樣本及示範', '標有「樣本」、「示範」或「虛構」的表格、訂單、報告和網站，當中的公司、人名、電話和數字全部虛構，只用來說明我們的服務。'],
      ['報價及合約', '首次諮詢和提交查詢不會令雙方建立服務合約。服務範圍、費用、付款、驗收、保養、保密和知識產權安排，以雙方確認的書面報價或合約為準。如與本網站內容不一致，以合約為準。'],
      ['知識產權', '<p>除另有說明外，本網站的文字、圖片、設計和程式碼屬 Byteraft Limited 所有。你可以分享網頁連結或引述少量內容並註明出處；如要複製或作商業用途，請先取得書面同意。</p><p>案例和文章中提及的公司名稱、產品名稱和商標，屬各自的擁有人所有，提及不代表對方認可我們的服務。網站上的相片全部來自 Alpha AIR 項目。</p>'],
      ['字型', '本網站的字型由以下字型裁剪或修改而成，全部按 SIL Open Font License 1.1 授權使用：Chiron Sung HK、Chiron Hei HK、Old Standard TT、Courier Prime、Noto Serif CJK 和 Noto Sans CJK。手寫字型以辰宇落雁體為基礎，按授權要求改名為 Byteraft Pen。<a class="tx" href="/assets/fonts/OFL.txt">查看授權全文（英文）</a>'],
      ['外部連結', '本網站可能連結至其他公司的網站。我們不負責這些網站的內容、收費或私隱做法。'],
      ['責任', '在法律容許的範圍內，我們不會就因依賴本網站的一般資訊而引致的損失承擔責任。本條款並不排除或限制法律不容許排除或限制的責任，也不影響雙方已簽署的合約。'],
      ['個人資料', '我們怎樣處理個人資料，請參閱<a class="tx" href="{privacy}">私隱政策</a>。'],
      ['適用法律', '本條款受香港特別行政區法律管轄，並按其詮釋。'],
      ['更新及查詢', '我們可能不時更新本條款，並在本頁列明更新日期。如有疑問，請電郵至 {email}。'],
    ],
  },
  en: {
    title: 'Website terms of use | Byteraft Limited, Hong Kong',
    description: 'Terms of use for the Byteraft website: content and samples, quotes and contracts, intellectual property and font licences, external links and governing law.',
    name: 'Terms of use', updated: 'Last updated: December 2026',
    lede: 'These terms cover your use of this website. Actual services are governed by the quote or contract both sides sign.',
    facts: [['Company', 'Byteraft Limited'], ['Registered', 'Hong Kong'], ...own('en'), ['Contact', '{email}']],
    clauses: [
      ['Content', 'This website describes our services and gives general information. It is not an offer, professional advice or legal advice. We try to keep it accurate but do not guarantee that it is complete, current or free of errors. Prices and rules mentioned in blog articles are correct as of the date shown, so please check with the company or authority concerned before making a decision.'],
      ['Samples', 'In every form, order, report or website marked “sample” or “made up”, the companies, people, telephone numbers and figures are invented. They are there only to explain our services.'],
      ['Quotes and contracts', 'A consultation or enquiry does not create a contract for services. Scope, fees, payment, acceptance, maintenance, confidentiality and intellectual property are governed by the written quote or contract agreed by both sides, which takes priority over anything on this website.'],
      ['Intellectual property', '<p>Unless stated otherwise, the text, images, design and code on this website belong to Byteraft Limited. You may share links or quote short passages with credit. Please get our written consent before copying the content or using it commercially.</p><p>Company names, product names and trade marks mentioned in case studies and articles belong to their owners, and mentioning them does not mean they endorse us. All photographs on this website come from the Alpha AIR project.</p>'],
      ['Fonts', 'The fonts on this website are cut from, or are changed versions of, the following fonts, all used under the SIL Open Font License 1.1: Chiron Sung HK, Chiron Hei HK, Old Standard TT, Courier Prime, Noto Serif CJK and Noto Sans CJK. The handwriting is based on Chenyuluoyan and, as its licence requires, carries another name: Byteraft Pen. <a class="tx" href="/assets/fonts/OFL.txt">Read the full licence</a>'],
      ['External links', 'We may link to websites run by others. We are not responsible for their content, prices or privacy practices.'],
      ['Liability', 'To the extent the law allows, we are not liable for loss caused by relying on the general information on this website. Nothing in these terms excludes or limits liability that cannot be excluded or limited by law, or affects a contract both sides have signed.'],
      ['Personal data', 'How we handle personal data is set out in our <a class="tx" href="{privacy}">privacy policy</a>.'],
      ['Governing law', 'These terms are governed by the laws of the Hong Kong Special Administrative Region.'],
      ['Changes and questions', 'We may update these terms and will show the date on this page. Email {email} with any questions.'],
    ],
  },
  'zh-TW': {
    title: '公司資訊與法律聲明｜Byteraft',
    description: `${twWho}與台灣分公司的公司資訊、統一發票開立方式、網站使用條款、智慧財產權與準據法。`,
    name: '法律聲明', h1: '公司資訊|與法律聲明', updated: '最後更新：2026 年 12 月',
    lede: `Byteraft 是${zh ? `${twWho}的品牌。本公司依香港法律設立` : ' Byteraft Limited 的品牌。Byteraft Limited 是依香港法律設立的公司'}，並在台灣設有分公司；台灣客戶的合約、收款和統一發票，都由台灣分公司處理。`,
    facts: [...(zh ? [['公司', zh], ['英文名稱', 'Byteraft Limited（香港註冊）']] : [['公司', 'Byteraft Limited（香港）']]), ['台灣分公司', branch || '已設立，可開立統一發票'], ...(LEGAL.twTaxId ? [['統一編號', LEGAL.twTaxId]] : []), ...(LEGAL.twAddress ? [['地址', LEGAL.twAddress]] : []), ['聯絡', '{email}']],
    clauses: [
      ['經營者', `本網站由${zh ? `${zh}（英文名稱 Byteraft Limited，以下稱「Byteraft」或「我們」）經營。本公司` : ' Byteraft Limited（以下稱「Byteraft」或「我們」）經營。Byteraft Limited '}為依香港法律設立的公司，並依中華民國法令在台灣辦理分公司登記${branch ? `，登記名稱為「${branch}」${LEGAL.twTaxId ? `，統一編號 ${LEGAL.twTaxId}` : ''}${LEGAL.twAddress ? `，地址：${LEGAL.twAddress}` : ''}` : ''}。`],
      ['統一發票與付款', '台灣客戶與台灣分公司簽約並付款，由台灣分公司依法開立統一發票；買受人提供統一編號者，發票上會載明。付款方式、幣別、期程與金額，以雙方簽署的報價單或合約為準。'],
      ['服務說明與合約', '本網站對服務內容、流程與合作條件的說明為一般介紹，不構成要約。實際的服務範圍、費用、交付方式、智慧財產權歸屬與終止條件，以雙方簽署的書面合約為準；網站內容與合約不一致時，以合約為準。標有「樣本」的單據為虛構內容，只用來說明我們的服務。'],
      ['智慧財產權', `<p>本網站的文字、圖片、版面設計與程式碼，除另有標示外，著作權屬${zh || ' Byteraft Limited '}所有；未經書面同意，請勿重製、改作、公開傳輸或作商業使用。案例中提到的公司名稱、產品名稱與商標，屬各自的權利人所有。網站上的照片全部來自 Alpha AIR 專案。</p><p>本網站的字型由 Noto Serif CJK、Noto Sans CJK、Old Standard TT 和 Courier Prime 裁剪而成，手寫字型以辰宇落雁體為基礎並改名為 Byteraft Pen，全部依 SIL Open Font License 1.1 授權使用。<a class="tx" href="/assets/fonts/OFL.txt">查看授權全文（英文）</a></p>`],
      ['網站內容與|外部連結', '我們會盡力維持本網站的資訊正確並適時更新，但不保證內容完整、即時或沒有錯誤。本網站如連結至第三方網站，該網站的內容與隱私做法由第三方負責。'],
      ['個人資料', '我們如何蒐集與使用你的個人資料，請見<a class="tx" href="{privacy}">隱私權政策與個資告知</a>。'],
      ['準據法與|管轄法院', '本聲明及本網站的使用，以中華民國法律為準據法；如有爭議，以臺灣臺北地方法院為第一審管轄法院。'],
      ['聯絡我們', '對本聲明有任何疑問，請來信 {email}。'],
    ],
  },
};
export const render = (t, x) => plainPage(t, x);
export const ready = ['zh-Hant', 'en', 'zh-Hans', 'zh-TW'];
