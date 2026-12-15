// ZeroAuto 網站內容資料。改文字、加案例、改聯絡方式，都在這個檔案。
// draft: true 的內容是「待確認的替代文字」，SHOW_DRAFT_MARKS 為 true 時會在網站上標示「待確認」。
// SHOW_DRAFT_MARKS 為 false（正式上線）時：標記隱藏，標 draft 的數據、評價、FAQ 也不會顯示。
// 內容確認後，填入正確文字並拿掉該筆的 draft: true，就會出現在網站上。

export const SHOW_DRAFT_MARKS = false;

// 正式上線時濾掉還沒確認的項目
export const visible = (list) => (SHOW_DRAFT_MARKS ? list : list.filter((x) => !x.draft));

export const contact = {
  phone: '0987-791725',
  phoneHref: 'tel:+886987791725',
  lineId: '@826hpsrl',
  lineHref: 'https://line.me/R/ti/p/@826hpsrl',
  areas: ['台北市', '新北市', '桃園市'],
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
};

export const stats = visible([
  { label: '服務年資', value: null, unit: '年', draft: true },
  { label: '累積安裝', value: null, unit: '台', draft: true },
  { label: '服務縣市', value: 3, unit: '個', note: '台北・新北・桃園' },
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
    items: ['盲點偵測', '胎壓偵測', '測速提醒'],
    draft: true,
    image: 'works/toyota-camry/after-2.jpg',
  },
  {
    id: 'tailgate', no: '04', title: '尾門升級', en: 'Tailgate',
    lead: '雙手提滿東西時，尾門自己打開。',
    items: ['電動尾門加裝', '尾門撐桿更換'],
    draft: true,
    image: 'works/mitsubishi-zinger/camera-after-2.jpg',
  },
  {
    id: 'cabin', no: '05', title: '座艙娛樂', en: 'Cabin Audio',
    lead: '讓每個座位，都有自己的好時光。',
    items: ['後座娛樂螢幕', '喇叭升級', '重低音', '音響系統規劃'],
    draftItems: ['後座娛樂螢幕'],
    image: 'works/mitsubishi-zinger/android-after-1.jpg',
  },
  {
    id: 'electronics', no: '06', title: '車內電子', en: 'Electronics',
    lead: '從細節提升車內質感。',
    items: ['氣氛燈', '車內照明', '車用電子配件'],
    image: 'works/honda-v59gh/after-1.jpg',
  },
];

export const craft = [
  { title: '線路配置', text: '隱藏走線、線材整理，看不見的地方也做好。', image: 'works/mitsubishi-zinger/android-during-1.jpg' },
  { title: '原車保護', text: '施工前做好內裝防護，維持原車的完整與整潔。', image: 'works/toyota-corolla-cross/after-3.jpg' },
  { title: '設備固定', text: '牢固、不異音，長期使用也安心。', image: 'works/honda-v59gh/after-1.jpg' },
  { title: '完工測試', text: '畫面、聲音、連線逐項確認，沒問題才交車。', image: 'works/mitsubishi-zinger/camera-after-1.jpg' },
];

export const process = [
  { no: '01', title: '需求確認', text: '透過 LINE 或線上表單告訴我們車款、年份與想升級的項目，可以附上車內照片。' },
  { no: '02', title: '方案與報價', text: '不分廠牌，依車款與預算建議合適的產品，清楚說明功能、施工方式與費用，確認後再預約。' },
  { no: '03', title: '預約施工', text: '約定日期、時段與施工地點，住家或公司都可以。', note: '訂金規則待確認', draft: true },
  { no: '04', title: '到府施工', text: '技師準時到達，先做內裝保護，再進行安裝與線路整理。' },
  { no: '05', title: '測試與教學', text: '逐項確認畫面、聲音、連線功能，並當場教您操作。' },
  { no: '06', title: '安心使用', text: '完工後持續提供諮詢，使用上有任何問題，LINE 找我們就好。', note: '保固期限待確認', draft: true },
];

export const works = [
  {
    slug: 'mitsubishi-zinger', brand: 'MITSUBISHI', brandZh: '三菱', model: 'Zinger', year: '2018',
    items: ['安卓主機', 'AHD 高畫質倒車顯影'], product: 'JHY 安卓主機', service: 'infotainment',
    cover: 'works/mitsubishi-zinger/android-after-1.jpg',
    before: 'works/mitsubishi-zinger/android-before-2.jpg', after: 'works/mitsubishi-zinger/android-after-2.jpg',
    note: '原車 CD 音響升級為安卓大螢幕，並整合倒車顯影畫面。',
  },
  {
    slug: 'toyota-corolla-cross', brand: 'TOYOTA', brandZh: '豐田', model: 'Corolla Cross', year: '',
    items: ['電子後視鏡'], product: '快譯通 S86', service: 'vision',
    cover: 'works/toyota-corolla-cross/after-2.jpg',
    note: '前後雙鏡頭隱藏走線，保留原車內裝完整。',
  },
  {
    slug: 'toyota-camry', brand: 'TOYOTA', brandZh: '豐田', model: 'Camry', year: '',
    items: ['電子後視鏡'], product: '快譯通 S86', service: 'vision',
    cover: 'works/toyota-camry/after-2.jpg',
    note: '夜間與地下室也清楚，停車更安心。',
  },
  {
    slug: 'honda-v59gh', brand: 'HONDA', brandZh: '本田', model: '', year: '',
    items: ['行車記錄器'], product: '快譯通 V59GH', service: 'vision',
    cover: 'works/honda-v59gh/after-1.jpg', draft: true,
    note: '前後 2K 行車記錄器，線路沿飾板隱藏。',
  },
  {
    slug: 'nissan-tiida', brand: 'NISSAN', brandZh: '日產', model: 'Tiida', year: '',
    items: ['電子後視鏡'], product: '快譯通 S86', service: 'vision',
    cover: 'works/nissan-tiida/after-1.jpg',
    note: '電子後視鏡取代原車鏡面，後方視野不再被遮擋。',
  },
];

export const products = [
  {
    id: 's95b', name: 'S95B', title: '前 4K 後 2K 全屏觸控 WiFi 電子後視鏡', sub: '車外鏡頭版',
    image: 'products/s95b.jpg',
    specs: [['前鏡頭', '4K'], ['後鏡頭', '2K・車外'], ['操作', '全屏觸控'], ['連線', 'WiFi']],
  },
  {
    id: 's91a', name: 'S91A', title: '前 2K 後 2K 全屏觸控 WiFi 電子後視鏡', sub: '三鏡頭版（前・後・車內）',
    image: 'products/s91a.jpg',
    specs: [['前鏡頭', '2K'], ['後鏡頭', '2K'], ['車內鏡頭', '1080p 紅外線'], ['螢幕', '11.26 吋']],
  },
  {
    id: 's82a', name: 'S82A', title: '前 2K 後 2K 全屏觸控 WiFi 電子後視鏡', sub: '車內鏡頭版',
    image: 'products/s82a.jpg', draft: true, draftNote: '暫用型錄裁切圖，待補去背產品照',
    specs: [['前鏡頭', '2K'], ['後鏡頭', '2K・車內'], ['螢幕', '11.6 吋'], ['定位', 'GPS']],
  },
];

export const reviews = visible([
  { name: '待提供', text: '這裡會放上真實的 Google 評論內容。', draft: true },
  { name: '待提供', text: '請提供 3–6 則客戶同意公開的評價。', draft: true },
  { name: '待提供', text: '評論者姓名會以「王○明」方式部分遮蔽。', draft: true },
]);

export const guides = visible([
  { title: '電子後視鏡怎麼選？S82A、S91A、S95B 差異比較', tag: '選購指南', draft: true },
  { title: '到府安裝和門市安裝，差在哪？', tag: '服務說明', draft: true },
  { title: '新北到府安裝電子後視鏡：流程與時間', tag: '在地服務', draft: true },
]);

// group：常見問題頁的分類
export const faq = visible([
  { group: '適用車款', q: '網站案例沒有我的車款，也可以安裝嗎？', a: '可以先問我們。市面上的車款我們基本上都能處理，只是過去比較少拍照，網站上的案例只是其中一小部分。把車款、年份與想升級的項目傳給我們，確認原車配備後就會回覆您。' },
  { group: '到府安裝', q: '一定要去門市嗎？', a: '不用。我們採預約制到府安裝，依約定時間到您的住家或公司施工。' },
  { group: '到府安裝', q: '服務範圍以外的地區可以安裝嗎？', a: '目前主要服務台北市、新北市、桃園市，其他地區歡迎先 LINE 詢問。' },
  { group: '到府安裝', q: '到府安裝需要什麼場地條件？', a: '答案待技師確認後補上（例如：可停車的平面空間、基本照明）。', draft: true },
  { group: '預約與費用', q: '要怎麼預約？', a: '可以填寫線上預約表單，或直接用 LINE、電話聯絡。告訴我們車款、年份與想升級的項目，我們會再與您確認方案、報價與時間。' },
  { group: '預約與費用', q: '施工前會先報價嗎？', a: '會。施工前會先說明產品功能、施工方式與相關費用，您確認後才安排施工。' },
  { group: '預約與費用', q: '不確定適合哪一種設備怎麼辦？', a: '沒關係，先告訴我們車款、使用習慣與預算，我們再建議合適的選擇，不會盲目推薦高價產品。' },
  { group: '預約與費用', q: '有到府服務費嗎？', a: '答案待確認後補上。', draft: true },
  { group: '預約與費用', q: '保固多久？壞了怎麼處理？', a: '答案待確認後補上。', draft: true },
]);

export const nav = [
  { label: '關於我們', href: '/about/' },
  { label: '服務項目', href: '/services/' },
  { label: '施工案例', href: '/works/' },
  { label: '精選產品', href: '/products/' },
  { label: '常見問題', href: '/faq/' },
];
