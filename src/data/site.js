// ZeroAuto 網站內容資料。改文字、加案例、改聯絡方式，都在這個檔案。
// draft: true 的內容是「待確認的替代文字」，SHOW_DRAFT_MARKS 為 true 時會在網站上標示「待確認」。
// SHOW_DRAFT_MARKS 為 false（正式上線）時：標記隱藏，標 draft 的數據、評價、FAQ 也不會顯示。
// 內容確認後，填入正確文字並拿掉該筆的 draft: true，就會出現在網站上。

export const SHOW_DRAFT_MARKS = false;

// 正式上線時濾掉還沒確認的項目
export const visible = (list) => (SHOW_DRAFT_MARKS ? list : list.filter((x) => !x.draft));

export const contact = {
  phone: '0972-282902',
  phoneHref: 'tel:+886972282902',
  lineId: '@826hpsrl',
  lineHref: 'https://line.me/R/ti/p/@826hpsrl',
  social: [
    { name: 'facebook', label: 'Facebook 粉絲專頁', href: 'https://www.facebook.com/profile.php?id=61597589672688' },
    { name: 'instagram', label: 'Instagram', href: 'https://www.instagram.com/zeroauto1993/' },
  ],
  areas: ['台北市', '新北市', '桃園市', '基隆市'],
  hours: { text: '服務時間待提供', draft: true },
  // 預約表單送出網址（Google Apps Script，收件程式見專案外的 google-apps-script/Code.gs）
  formEndpoint: 'https://script.google.com/macros/s/AKfycbyIlSmJtJEOlrlUmsPsMvlIpQfSPbMh8TliiyKSqepKz5HEv3bpHaSlevc_vrEZhkkQSg/exec',
};

export const brand = {
  name: 'ZeroAuto 立曄汽車科技',
  slogan: '專注細節，讓每一次升級都值得信賴。',
  promise: '買得安心、裝得放心、用得順心。',
};

// 車款說明：首頁與施工案例頁的「車款」區塊、服務頁的適用車款都用這裡的文字
export const vehicles = {
  title: '拍下來的不多，<br />能裝的很多。',
  text: [
    '市面上的車款，我們基本上都能處理。只是過去心思都放在施工上，很少停下來拍照，網站上的案例只是其中一小部分。',
    '沒看到您的車，不代表不能裝。把車款與年份傳給我們，我們確認原車配備後，再告訴您適合的做法與報價。',
  ],
  short: '不分廠牌，市面上的車款基本上都能處理；可以安裝的項目與施工方式，會依年份與原車配備確認。',
  exclude: '目前未提供特斯拉車款安裝。',
};

export const stats = visible([
  { label: '安裝經驗', value: 10, unit: '年以上' },
  { label: '累積安裝', value: null, unit: '台', draft: true },
  { label: '服務縣市', value: 4, unit: '個', note: '雙北・桃園・基隆' },
  { label: 'Google 評價', value: null, unit: '顆星', draft: true },
]);

export const services = [
  {
    id: 'infotainment', no: '01', title: '車載影音', en: 'Infotainment',
    lead: '不只換一個螢幕，更保留原車功能與操作習慣。',
    items: ['安卓主機', '安卓盒', 'CarPlay / Android Auto', '影音螢幕升級', '原車功能整合'],
    draftItems: ['安卓盒'],
    image: 'works/mitsubishi-zinger/android-after-2.jpg',
  },
  {
    id: 'vision', no: '02', title: '行車視野', en: 'Vision',
    lead: '看得更清楚，停車與行車都更安心。',
    items: ['電子後視鏡', '前後雙鏡頭行車記錄器', '倒車顯影', '360 度環景'],
    image: 'works/toyota-corolla-cross/after-2.jpg',
  },
  {
    id: 'alerts', no: '03', title: '行車提醒', en: 'Alerts',
    lead: '在注意不到的時候，多一道提醒。',
    items: ['盲點偵測', '測速提醒'],
    image: 'works/toyota-camry/after-2.jpg',
  },
  {
    id: 'tailgate', no: '04', title: '尾門升級', en: 'Tailgate',
    lead: '雙手提滿東西時，尾門自己打開。',
    items: ['電動尾門加裝', '腳踢感應啟閉', '尾門撐桿更換'],
    image: 'works/mitsubishi-zinger/camera-after-2.jpg',
  },
  {
    id: 'cabin', no: '05', title: '座艙娛樂', en: 'Cabin Audio',
    lead: '讓每個座位，都聽得舒服。',
    items: ['喇叭升級', '重低音', '音響系統規劃'],
    image: 'works/mitsubishi-zinger/android-after-1.jpg',
  },
  {
    id: 'electronics', no: '06', title: '車內電子', en: 'Electronics',
    lead: '從細節提升車內質感。',
    items: ['氣氛燈', '車內照明', '車用電子配件'],
    image: 'works/honda-v59gh/after-1.jpg',
    listImage: 'works/honda-accord/during-5.jpg', // 服務項目頁與首頁服務卡片（2026-12-22 首頁改用同一張）
  },
];

export const craft = [
  { title: '線路配置', text: '隱藏走線、線材整理，看不見的地方也做好。', image: 'works/mitsubishi-zinger/android-during-1.jpg' },
  { title: '原車保護', text: '施工前做好內裝防護，維持原車的完整與整潔。', image: 'works/toyota-corolla-cross/after-3.jpg' },
  { title: '設備固定', text: '牢固、不異音，長期使用也安心。', image: 'works/honda-v59gh/after-1.jpg' },
  { title: '完工測試', text: '畫面、聲音、連線逐項確認，沒問題才交車。', image: 'works/mitsubishi-zinger/camera-after-1.jpg' },
];

// 首頁 Banner 輪播：圖片在 src/assets/banners/{id}.jpg（手機版 {id}-m.jpg），文字給手機版與圖片說明用
export const banners = [
  { id: 'install', tag: 'Mobile Service', title: '指定車位・到府安裝', text: '告訴我們愛車停哪裡，專業技師到府施工，完工立即通知', chips: ['免跑門市', '住家/公司皆可', '雙北・桃園・基隆'] },
  { id: 'warranty', tag: '安心售後保固・服務至上', title: '保固期內・免費到府處理到好', text: '依各原廠保固期間（如快譯通主機 3 年），一通電話免費到府檢修', chips: ['零奔波安心售後', '雙北・桃園・基隆'] },
];

// 走不開的車主（首頁情境區塊）
export const busy = {
  lead: '家裡有人要照顧，或手上的事放不下，都不必為了升級車子特地跑一趟車廠。',
  situations: [
    ['家裡有小朋友要照顧', '不用帶著孩子在車廠等，您在家陪他們就好。'],
    ['家裡有長輩要照顧', '不用離開家裡，家人需要您的時候，您都在。'],
    ['手上的工作走不開', '不用特地請假，車停在公司停車場也能施工。'],
  ],
  day: [
    ['我們到您的停車場', '您家或公司的停車場，或樓下附近適合施工的停車場。'],
    ['您繼續忙自己的事', '安裝期間不用在旁邊等。'],
    ['裝好打電話給您', '請您到車邊驗收，一起確認安裝品質。'],
    ['技師當面說明', '由專業技師教您怎麼使用，有疑問當場問。'],
  ],
  end: '下一次開車出門，就能享受升級後的便利。',
};

// 服務區塊下方的保固承諾
export const promise = {
  tag: '我們的承諾',
  title: ['敢承諾，', '是因為對品質有信心。'],
  text: '商品保固期間內有問題，只要您的車在台北、新北、基隆、桃園，我們就免費派技師過去處理。',
};

// 保固到府處理（首頁主打區塊）
export const warranty = {
  lead: '裝好不是結束。商品在保固期間內有任何問題，我們都會免費過去處理。',
  steps: [
    ['保固看得清楚', '保固期限依各品牌原廠規範，例如快譯通主機保固三年。'],
    ['有問題，LINE 告訴我們', '傳購買資訊和故障情況，我們先幫您確認。'],
    ['我們免費過去處理', '約好時間，到您家或公司的停車場。'],
  ],
};

export const process = [
  { no: '01', title: '需求確認', text: '透過 LINE 或線上表單告訴我們車款、年份與想升級的項目，可以附上車內照片。' },
  { no: '02', title: '方案與報價', text: '不分廠牌，依車款與預算建議合適的產品，清楚說明功能與施工方式。報價已包含商品、安裝工資與到府服務費，確認後再預約。' },
  { no: '03', title: '預約施工', text: '約定日期、時段與施工地點，住家或公司都可以。確認預約後先付總金額 50% 訂金，餘款完工後支付。' },
  { no: '04', title: '到府施工', text: '技師準時到達，先做內裝保護，再進行安裝與線路整理。這段時間您可以繼續忙自己的事，不用在旁邊等。' },
  { no: '05', title: '測試與教學', text: '裝好後打電話請您來驗收，逐項確認畫面、聲音、連線功能，並當場教您操作。' },
  { no: '06', title: '安心使用', text: '完工後持續提供諮詢，商品保固依各品牌原廠規範。保固期間內有任何問題，LINE 告訴我們，我們會免費過去處理。' },
];

export const works = [
  {
    slug: 'mitsubishi-zinger', brand: 'MITSUBISHI', brandZh: '三菱', model: 'Zinger', year: '2018',
    items: ['安卓主機', 'AHD 高畫質倒車顯影'], product: 'JHY 安卓主機', service: 'infotainment',
    cover: 'works/mitsubishi-zinger/android-after-1.jpg',
    before: 'works/mitsubishi-zinger/android-before-2.jpg', after: 'works/mitsubishi-zinger/android-after-2.jpg',
    note: '車主想增加導航與影音播放，把原車 CD 音響換成安卓大螢幕，並整合倒車顯影。',
  },
  {
    slug: 'honda-accord', brand: 'HONDA', brandZh: '本田', model: 'Accord', trim: '7 代 2.0', year: '2007',
    items: ['遙控上鎖後視鏡自動收折'], product: 'HONDA 專用自動折鏡控制組', service: 'electronics',
    cover: 'works/honda-accord/during-3.jpg',
    video: { src: 'works/honda-accord/mirror-fold.mp4', title: '遙控上鎖，後視鏡自動收折' },
    note: '用原車遙控器就能控制：上鎖自動收折，解鎖自動展開，停車更方便。',
  },
  {
    slug: 'toyota-corolla-cross', brand: 'TOYOTA', brandZh: '豐田', model: 'Corolla Cross', year: '2026',
    items: ['電子後視鏡移機'], product: '快譯通 S86', service: 'vision',
    cover: 'works/toyota-corolla-cross/after-2.jpg',
    note: '換了新車，把舊車上的電子後視鏡移過來繼續用。',
  },
  {
    slug: 'toyota-camry', brand: 'TOYOTA', brandZh: '豐田', model: 'Camry', year: '',
    items: ['電子後視鏡安裝', '移機'], product: '快譯通 S86', service: 'vision',
    cover: 'works/toyota-camry/after-2.jpg',
    note: '從傳統行車記錄器改裝電子後視鏡；換車後，再把原本的設備移到新車。',
  },
  {
    slug: 'honda-v59gh', brand: 'HONDA', brandZh: '本田', model: '', year: '',
    items: ['行車記錄器更換'], product: '快譯通 V59GH', service: 'vision',
    cover: 'works/honda-v59gh/after-1.jpg', draft: true,
    note: '原本的行車記錄器故障，車主想繼續用一般款式，換上新機。',
  },
  {
    slug: 'nissan-tiida', brand: 'NISSAN', brandZh: '日產', model: 'Tiida', year: '2009',
    items: ['電子後視鏡'], product: '快譯通 S86', service: 'vision',
    cover: 'works/nissan-tiida/after-1.jpg',
    note: '買了中古車後重新安裝行車記錄器，裝的是電子後視鏡款式。',
  },
];

export const reviews = visible([
  { name: '待提供', text: '這裡會放上真實的 Google 評論內容。', draft: true },
  { name: '待提供', text: '請提供 3–6 則客戶同意公開的評價。', draft: true },
  { name: '待提供', text: '評論者姓名會以「王○明」方式部分遮蔽。', draft: true },
]);

export const guides = visible([
  { title: '到府安裝和門市安裝，差在哪？', tag: '服務說明', draft: true },
  { title: '新北到府安裝電子後視鏡：流程與時間', tag: '在地服務', draft: true },
]);

// 常見問題：團隊 2026-12-16 提供的 12 題。
// a 是段落陣列，段落裡再放陣列就是條列；home: true 顯示在首頁，service: true 顯示在各服務頁。
export const faq = [
  { group: '服務與車款', q: '目前提供哪些商品及安裝服務？特斯拉車款也可以安裝嗎？', a: ['本公司提供多元化的車用影音設備及車輛功能升級服務，服務項目包含：', ['智慧型安卓機', 'Apple CarPlay', '360 度環景', '盲點偵測系統', '行車記錄器', '電子後視鏡', '電動尾門', '腳踢感應啟閉', '氣氛燈', '測速提醒', '音響升級'], '目前暫未提供特斯拉（Tesla）車款的相關安裝服務。', '若您有其他車款或商品安裝需求，歡迎提供車款及年份，客服人員將協助確認適用商品及安裝方式。'] },
  { group: '服務與車款', home: 5, q: '網站案例沒有我的車款，也可以安排安裝嗎？', a: ['當然可以！網站上的安裝案例僅為部分實際施工紀錄，並非所有服務車款的完整展示。', '我們具備多元車款的安裝經驗，即使網站上沒有您的車款，也歡迎與我們聯繫。請提供車款、年份及預計升級的項目，我們將進一步確認原車配備及安裝條件，並協助您評估適用商品與施工方式。'] },
  { group: '服務與車款', q: '你們有多少年的安裝經驗？', a: ['本公司深耕車用影音設備安裝服務逾 10 年，累積豐富的各車款施工經驗與專業技術。', '從商品諮詢、安裝規劃到售後服務，我們始終重視每個細節，以專業技術與完善服務，為車主提供安心、可靠的安裝體驗。'] },
  { group: '到府安裝', home: 1, q: '到府安裝需要具備哪些場地條件？地下室可以安裝嗎？', a: ['可以。只要符合基本施工環境條件，無論是室內停車場、地下室或戶外停車空間，皆可安排到府安裝服務。', '為確保施工順利，安裝場地需符合以下條件：', ['停車空間：車輛須能固定停放，施工期間不需移動。', '作業空間：車輛左右兩側須保留足夠空間，確保車門能完全開啟，方便技師進行安裝施工。', '遮蔽條件：如遇下雨或天候不佳，須提供可遮雨的施工空間。', '場地管理規範：若安裝地點位於社區大樓、商辦大樓或其他設有管理單位的場所，請事先確認是否允許進行車輛安裝施工，並取得相關許可。'], '另外，建議選擇空間充足且具備基本照明的停車位置，以利技師作業。'] },
  { group: '到府安裝', service: true, q: '家裡有小朋友或長輩要照顧，安裝時需要在旁邊等嗎？', a: ['不用。我們會到您家或公司的停車場，或樓下附近適合施工的停車場進行安裝，安裝期間您可以留在家裡照顧家人，或繼續處理手上的工作。', '安裝完成後，我們會打電話請您來驗收，確認安裝品質，並由專業技師說明使用方法。'] },
  { group: '到府安裝', service: true, q: '商品安裝大約需要多久時間？', a: ['安裝時間會依商品種類及車款而有所不同，以下提供常見商品的預估施工時間：', ['行車記錄器：約 1～1.5 小時。', 'Android 車載多媒體主機（安卓主機）：約 2～2.5 小時。'], '以上為一般情況下的預估時間，實際施工時間仍須依車款、現場車況及安裝內容而定，建議預留充足時間。'] },
  { group: '到府安裝', q: '不在服務範圍內的地區也可以安排安裝嗎？', a: ['目前到府安裝服務範圍為台北市、新北市、桃園市、基隆市。', '若您位於目前服務範圍以外的地區，仍歡迎提供安裝地點及車款資訊，我們將協助確認是否能安排施工服務。'] },
  { group: '預約與費用', q: '要如何預約到府安裝服務？', a: ['您可以透過線上預約表單、LINE 官方帳號或電話與我們聯繫。', '請提供您的車款、年份及預計升級的商品項目，客服人員將協助確認適用商品、安裝方案及相關費用，並與您確認合適的施工時間。'] },
  { group: '預約與費用', home: 2, q: '安裝費用如何計算？需要另外支付到府服務費嗎？', a: ['不需要另外支付到府服務費！本公司提供的安裝報價，皆已包含商品費用、安裝工資及到府服務費，讓您在預約前即可清楚掌握整體費用。', '報價確認後，除非有事先告知並經您同意的額外施工需求，否則安裝當日不會再另外收取其他費用。', '我們重視價格透明，讓每位車主都能安心選購、放心安裝。'] },
  { group: '預約與費用', home: 3, q: '預約安裝需要先支付訂金嗎？', a: ['需要的。由於部分商品具有車款專用性，須事先安排商品備貨及技師施工時段，因此確認預約後，需先支付總金額 50% 作為訂金，以利後續商品及安裝作業安排。', '剩餘款項則於安裝完成後支付。', '感謝您的理解與配合！'] },
  { group: '預約與費用', service: true, q: '可以自備商品，請你們協助安裝嗎？', a: ['目前暫不提供非本公司販售商品的單純代客安裝服務，敬請見諒。', '為確保商品品質、安裝相容性及後續售後服務，建議透過本公司選購商品，由我們協助安排完整的安裝服務。'] },
  { group: '保固', home: 4, service: true, q: '商品保固多久？如果發生故障該如何處理？', a: ['商品保固期限依各品牌及商品原廠提供的保固規範而定。', '例如：快譯通品牌行車記錄器提供三年保固服務。', '若商品於保固期間內發生異常或故障，請聯繫客服人員，並提供購買資訊及故障情況，我們會先協助確認問題，再約時間到您家或公司的停車場免費處理。', '實際保固期限及範圍，皆以各商品原廠保固規範為準。'] },
  { group: '保固', service: true, q: '安裝車用影音設備會影響原廠保固嗎？', a: ['一般安裝作業會依車款及商品特性進行施工，並以不破壞原車結構及線路為原則。常見商品如 CarPlay 系統、行車記錄器等，在適當的安裝方式下，通常不會影響原車結構。', '但部分商品，例如 360° 環景影像系統、倒車顯影系統等，可能依車款及安裝需求涉及鑽孔或其他施工方式。', '若有上述安裝需求，建議事先提供車款及年份，以便客服人員協助確認適用的安裝方式及相關注意事項。', '實際是否影響原廠保固，仍須依車廠保固條款及個別施工情況認定。'] },
];
export const homeFaq = faq.filter((f) => f.home).sort((a, b) => a.home - b.home);
export const serviceFaq = faq.filter((f) => f.service);

export const nav = [
  { label: '關於我們', href: '/about/' },
  { label: '服務項目', href: '/services/' },
  { label: '產品', href: '/products/' },
  { label: '施工案例', href: '/works/' },
  { label: '常見問題', href: '/faq/' },
];
