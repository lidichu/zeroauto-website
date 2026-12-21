// 快譯通 abee 產品頁（規劃書第 12 章，2026-12-18）
// 圖片：src/assets/products/<id>/main.webp（主圖）、g1–g4.webp（原廠介紹圖），經快譯通總公司授權使用。
// 網站不寫價格、不寫庫存；有沒有貨、多少錢一律請客人 LINE 私訊。

export const priceNote = {
  title: '價格請私訊，有驚喜價！',
  text: '加入 LINE @826hpsrl 傳「型號＋車款年份」，我們回覆您專屬報價。',
  includes: ['到府服務', '安裝工資', '商品與材料費'],
  short: '價格請 LINE 私訊',
  button: 'LINE 私訊詢問驚喜價',
};

export const imageCredit = '產品圖片由快譯通 abee 原廠授權使用';

export const groups = [
  { id: 'mirror', title: '電子後視鏡', en: 'Smart Mirror', lead: '直接換掉原本的後視鏡，前後錄影、後方畫面都在鏡面上。' },
  { id: 'dashcam', title: '行車記錄器', en: 'Dash Cam', lead: '保留原廠後視鏡，前後雙鏡頭完整記錄。' },
];

const mem256 = '支援32GB～256GB Micro SD記憶卡，需使用規格在U3、A2以上的記憶卡，卡片規格持續性寫入至少要30MB/s 以上。';
const mem128 = '支援32GB～128GB Micro SD記憶卡，需使用規格在U3、A2以上的記憶卡，卡片規格持續性寫入至少要30MB/s 以上。';
const featSpeed = ['測速與科技執法提醒', '區分隧道內外與平面高架，提前提示執法路段'];
const featCabinRear = ['車內型後鏡頭', '裝於後擋玻璃內側，維護單純不受氣候影響'];
const featOutRear = ['車外型後鏡頭', '無懼深色隔熱紙，防水無遮擋'];
const featSplit = ['分離式鏡頭彈性安裝', '前鏡頭採獨立分離式設計，確保最佳拍攝視角。'];

export const products = [
  {
    id: 's95b', name: 'S95B', group: 'mirror',
    title: '前 4K 後 2K 全屏觸控 WiFi 電子後視鏡',
    tagline: '前 4K 後 2K 旗艦大螢幕，車外防水鏡頭無懼黑隔熱紙',
    forWho: ['後擋隔熱紙極黑的車主', '追求最頂規4K畫質的人'],
    features: [
      ['頂級高畫質', '前鏡頭4K後鏡頭2K細節完美呈現'],
      ['11.88吋全屏觸控', '超大視野取代傳統後視鏡，支援倒車顯影輔助線'],
      featOutRear,
      featSpeed,
    ],
    specs: [
      ['顯示螢幕', '11.88" IPS 彩色液晶螢幕'],
      ['影像解析度', '前鏡頭 Ultra HD 4K／30fps；後鏡頭 Quad HD 2K／30fps'],
      ['影像感光元件', 'SONY STARVIS 2 星光級高感光感應器'],
      ['光圈', '前鏡頭 F1.7／後鏡頭 F1.8'],
      ['視頻編碼', 'FMP4 儲存格式'],
      ['外接記憶', mem256],
      ['主機尺寸重量', '289 × 37.5 × 72 mm，約 390g'],
      ['原廠保固', '主機三年（後鏡頭一年）'],
    ],
    compare: { res: '前 4K／後 2K', screen: '11.88 吋全屏觸控', front: '一體式', rear: '車外型（防水）', reverse: '有（含輔助線）', cabin: '—', sensor: 'SONY STARVIS 2', aperture: '前 F1.7／後 F1.8', card: '32–256GB', warranty: '主機 3 年、後鏡頭 1 年' },
    alt: ['WiFi＋手機 App', 'Sony STARVIS 2 夜視', '全屏觸控螢幕', '車外型後鏡頭'],
  },
  {
    id: 's95c', name: 'S95C', group: 'mirror',
    title: '前 4K 後 2K 全屏觸控 WiFi 電子後視鏡',
    tagline: '前 4K 後 2K 全屏觸控，車內安裝維護單純最耐用',
    forWho: ['後擋隔熱紙透光佳的車主', '追求最頂規4K畫質的人'],
    features: [
      ['頂級高畫質', '前鏡頭4K後鏡頭2K細節完美呈現'],
      ['11.88吋全屏觸控', '超大視野取代傳統後視鏡，支援倒車顯影輔助線'],
      featCabinRear,
      featSpeed,
    ],
    specs: [
      ['顯示螢幕', '11.88" IPS 彩色液晶螢幕'],
      ['影像解析度', '前鏡頭 Ultra HD 4K／30fps；後鏡頭 Quad HD 2K／30fps'],
      ['影像感光元件', 'SONY STARVIS 2 星光級高感光感應器'],
      ['光圈', '前鏡頭 F1.7／後鏡頭 F1.5'],
      ['視頻編碼', 'FMP4 儲存格式'],
      ['外接記憶', mem256],
      ['主機尺寸重量', '289 × 37.5 × 72 mm，約 390g'],
      ['原廠保固', '主機三年（後鏡頭三年）'],
    ],
    compare: { res: '前 4K／後 2K', screen: '11.88 吋全屏觸控', front: '一體式', rear: '車內型', reverse: '有（含輔助線）', cabin: '—', sensor: 'SONY STARVIS 2', aperture: '前 F1.7／後 F1.5', card: '32–256GB', warranty: '主機、後鏡頭 3 年' },
    alt: ['WiFi＋手機 App', 'Sony STARVIS 2 夜視', '全屏觸控螢幕', '車內型後鏡頭'],
  },
  {
    id: 's91a', name: 'S91A', group: 'mirror',
    title: '三鏡頭 前 2K 後 2K 全屏觸控 WiFi 電子後視鏡',
    tagline: '前、後、車內三個鏡頭同時錄，車內發生的事也有紀錄。',
    forWho: ['多元計程車與營業用車駕駛', '前擋有感應器遮擋的車款'],
    features: [
      ['三鏡頭同步錄影', '前鏡頭2K、後鏡頭2K 搭配車內1K鏡頭，車內外狀況一次掌握'],
      featSplit,
      featCabinRear,
      featSpeed,
    ],
    specs: [
      ['顯示螢幕', '11.26" IPS 彩色液晶螢幕'],
      ['影像解析度', '前鏡頭 Quad HD 2K / 30fps，後鏡頭 Quad HD 2K / 30fps / 車內鏡頭 1K'],
      ['影像感光元件', 'SONY STARVIS 2 星光級高感光感應器'],
      ['光圈', '前鏡頭 F1.5 / 後鏡頭 F1.5 / 車內鏡頭 F1.9'],
      ['視頻編碼', 'FMP4 儲存格式'],
      ['外接記憶', mem256],
      ['主機尺寸重量', '289 × 37.5 × 72 mm，約 390g'],
      ['原廠保固', '主機、前鏡、後鏡、車內鏡皆享三年保固'],
    ],
    compare: { res: '前 2K／後 2K／車內 1K', screen: '11.26 吋', front: '分離式', rear: '車內型', reverse: '—', cabin: '有', sensor: 'SONY STARVIS 2', aperture: '前 F1.5／後 F1.5／車內 F1.9', card: '32–256GB', warranty: '主機、各鏡頭 3 年' },
    alt: ['WiFi＋手機 App', '分離式鏡頭設計', '分離式車內鏡頭', '全屏觸控螢幕'],
  },
  {
    id: 's82a', name: 'S82A', group: 'mirror',
    title: '前 2K 後 2K 全屏觸控 WiFi 電子後視鏡',
    tagline: '前後雙2K＋星光二代，分離式鏡頭安裝不受限',
    forWho: ['追求高CP值雙2K畫質的人', '前擋有感應器遮擋的車款'],
    features: [
      ['前後雙2K高解析錄影', '前後鏡頭皆具備2K畫質，細節同樣清楚'],
      featSplit,
      featCabinRear,
      featSpeed,
    ],
    specs: [
      ['顯示螢幕', '11.26" IPS 彩色液晶螢幕'],
      ['影像解析度', '前後鏡頭 Quad HD 2K / 30fps'],
      ['影像感光元件', 'SONY STARVIS II 675 星光級高感光感應器'],
      ['光圈', '前鏡頭 F1.5 / 後鏡頭 F1.5'],
      ['視頻編碼', '.ts／FMP4 儲存格式'],
      ['外接記憶', mem128],
      ['主機尺寸重量', '285 × 40 × 74 mm，約 390g'],
      ['原廠保固', '主機三年（後鏡頭三年）'],
    ],
    compare: { res: '前 2K／後 2K', screen: '11.26 吋', front: '分離式', rear: '車內型', reverse: '—', cabin: '—', sensor: 'SONY STARVIS 2（675）', aperture: '前 F1.5／後 F1.5', card: '32–128GB', warranty: '主機、後鏡頭 3 年' },
    alt: ['WiFi＋手機 App', '分離式鏡頭設計', 'Sony STARVIS 2 夜視', '全屏觸控螢幕'],
  },
  {
    id: 's72a', name: 'S72A', group: 'mirror',
    title: '前後 1080P 全屏觸控 WiFi 電子後視鏡',
    tagline: '11.6 吋大螢幕搭分離式鏡頭，務實預算享受全屏電子後視鏡',
    forWho: ['電子後視鏡入門族', '前擋有感應器遮擋的車款'],
    features: [
      ['前後1080P雙錄', '日常通勤與路況記錄'],
      featSplit,
      featCabinRear,
      featSpeed,
    ],
    specs: [
      ['顯示螢幕', '11.6" IPS 彩色液晶螢幕'],
      ['影像解析度', '前後鏡頭 1080P / 30fps'],
      ['影像感光元件', '高感光感應器'],
      ['光圈', '前鏡頭 F1.5 / 後鏡頭 F1.5'],
      ['視頻編碼', '.ts／FMP4 儲存格式'],
      ['外接記憶', mem128],
      ['主機尺寸重量', '285 × 40 × 74 mm，約 390g'],
      ['原廠保固', '主機三年（後鏡頭三年）'],
    ],
    compare: { res: '前 1080P／後 1080P', screen: '11.6 吋', front: '分離式', rear: '車內型', reverse: '—', cabin: '—', sensor: '高感光感應器', aperture: '前 F1.5／後 F1.5', card: '32–128GB', warranty: '主機、後鏡頭 3 年' },
    alt: ['WiFi＋手機 App', '分離式鏡頭設計', '全屏觸控螢幕', '車內型後鏡頭'],
  },
  {
    id: 's71b', name: 'S71B', group: 'mirror',
    title: '前後 1080P 全屏觸控 WiFi 電子後視鏡',
    tagline: '入門價位也有星光夜視，後鏡頭是車外防水款。',
    forWho: ['貼深色隔熱紙但預算有限的車主', '貨車、廂型車或無後擋玻璃車款'],
    features: [
      ['前後1080P雙錄', '日常通勤與路況記錄'],
      featSplit,
      featOutRear,
      featSpeed,
    ],
    specs: [
      ['顯示螢幕', '11.26" IPS 彩色液晶螢幕'],
      ['影像解析度', '前後鏡頭 1080P / 30fps'],
      ['影像感光元件', 'SONY STARVIS II 662星光級高感光感應器'],
      ['光圈', '前鏡頭 F1.5 / 後鏡頭 F1.5'],
      ['視頻編碼', 'FMP4 儲存格式'],
      ['外接記憶', mem128],
      ['主機尺寸重量', '285 × 40 × 74 mm，約 390g'],
      ['原廠保固', '主機三年，前鏡頭三年，後鏡頭一年'],
    ],
    compare: { res: '前 1080P／後 1080P', screen: '11.26 吋全屏觸控', front: '分離式', rear: '車外型（防水）', reverse: '有', cabin: '—', sensor: 'SONY STARVIS 2（662）', aperture: '前 F1.5／後 F1.5', card: '32–128GB', warranty: '主機、前鏡頭 3 年，後鏡頭 1 年' },
    alt: ['IP69 防水後鏡頭', 'WiFi＋手機 App', '分離式鏡頭設計', '全屏觸控螢幕'],
  },
  {
    id: 'v92agh', name: 'V92AGH', group: 'dashcam',
    title: '前 4K 後 2K 星光級 WiFi GPS 雙鏡頭行車記錄器',
    tagline: '不換後視鏡，也能有前 4K 後 2K 的行車紀錄。',
    forWho: ['想保留原廠後視鏡', '對畫質有極致要求'],
    features: [
      ['頂級雙鏡頭高畫質', '前鏡頭4K後鏡頭2K細節完美呈現'],
      ['夜間畫面清晰', 'Sony星光夜視二代 STARVIS II高感光感應器'],
      featCabinRear,
      featSpeed,
    ],
    specs: [
      ['顯示螢幕', '4.18" IPS 彩色液晶螢幕'],
      ['影像解析度', '前鏡頭 Ultra HD 4K／30fps；後鏡頭 Quad HD 2K／30fps'],
      ['影像感光元件', 'SONY STARVIS 2 星光級高感光感應器'],
      ['攝影鏡頭', '前鏡頭 140°／後鏡頭 140°'],
      ['光圈', '前鏡頭 F1.7／後鏡頭 F1.5'],
      ['視頻編碼', 'FMP4 儲存格式'],
      ['外接記憶', mem256],
      ['主機尺寸重量', '115 × 55 × 45 mm（L × D × H），約165g'],
      ['原廠保固', '主機三年（後鏡頭三年）'],
    ],
    compare: { res: '前 4K／後 2K', screen: '4.18 吋', sensor: 'SONY STARVIS 2', aperture: '前 F1.7／後 F1.5', angle: '前 140°／後 140°', rear: '車內型', card: '32–256GB', weight: '主機約 165g', warranty: '主機、後鏡頭 3 年' },
    alt: ['WiFi＋手機 App', 'Sony STARVIS 2 夜視', '4.18 吋觸控螢幕', '高速公路測速提醒'],
  },
  {
    id: 'v83gh', name: 'V83GH', group: 'dashcam',
    title: '前後2K星光級 WiFi GPS 雙鏡頭行車記錄器',
    tagline: '前後2K＋HDR，機身小巧不擋視線。',
    forWho: ['想保留原廠後視鏡', '追求機身小巧不擋視線'],
    features: [
      ['前後雙2K高畫質', '前後鏡頭皆為2K HDR，日夜細節完美呈現'],
      ['夜間畫面清晰', '前後Sony星光夜視二代，F1.5大光圈超清晰'],
      featCabinRear,
      featSpeed,
    ],
    specs: [
      ['顯示螢幕', '3" IPS 彩色液晶螢幕'],
      ['影像解析度', '前後鏡頭2K／30fps'],
      ['影像感光元件', '前後鏡頭 SONY STARVIS 2（IMX675）'],
      ['攝影鏡頭', '前鏡頭 140°／後鏡頭 140°'],
      ['光圈', '前鏡頭 F1.5／後鏡頭 F1.5'],
      ['視頻編碼', '.ts／FMP4 儲存格式'],
      ['外接記憶', '支援32GB～128GB Micro SD記憶卡，需使用規格在U3、V30以上的記憶卡，並支援 Class 10（含）以上產品。'],
      ['主機尺寸重量', '前鏡頭 82.2 × 36 × 52.6 mm（L × W × H），約 135g／後鏡頭 69.8 × 30 × 37 mm（L × W × H），約 35g'],
      ['原廠保固', '主機三年'],
    ],
    compare: { res: '前 2K／後 2K（HDR）', screen: '3 吋', sensor: 'SONY STARVIS 2（IMX675）', aperture: '前 F1.5／後 F1.5', angle: '前 140°／後 140°', rear: '車內型', card: '32–128GB', weight: '前鏡頭約 135g、後鏡頭約 35g', warranty: '主機 3 年' },
    alt: ['WiFi＋手機 App', '前後 2K 同步錄影', '雙鏡頭大光圈', 'GPS 區間測速提醒'],
  },
];

// 比較表分兩張：電子後視鏡、雙鏡頭行車記錄器（2026-12-21）
export const compareTables = [
  {
    group: 'mirror', title: '電子後視鏡比較表',
    cols: [
      ['res', '畫質'], ['screen', '螢幕'], ['front', '前鏡頭'], ['rear', '後鏡頭'],
      ['reverse', '倒車顯影'], ['cabin', '車內鏡頭'], ['sensor', '感光元件'], ['aperture', '光圈'],
      ['card', '記憶卡'], ['warranty', '原廠保固'], ['price', '價格'],
    ],
  },
  {
    group: 'dashcam', title: '雙鏡頭行車記錄器比較表',
    cols: [
      ['res', '畫質'], ['screen', '螢幕'], ['sensor', '感光元件'], ['aperture', '光圈'],
      ['angle', '視角'], ['rear', '後鏡頭'], ['card', '記憶卡'], ['weight', '重量'],
      ['warranty', '原廠保固'], ['price', '價格'],
    ],
  },
];

export const howToChoose = [
  ['後鏡頭要裝車內還是車外？', '後擋玻璃貼了深色隔熱紙、或常在雨天夜間開車，選車外款（S95B、S71B），畫面比較清楚；不想在車外加裝鏡頭，選車內款（S95C、S82A、S72A）。'],
  ['畫質要多高？', '想看清楚遠方車牌，選前 4K（S95B、S95C、V92AGH）；一般通勤 2K 就很夠用（S91A、S82A、V83GH）；預算優先選 1080P（S72A、S71B）。'],
  ['要不要錄車內？', '常載客或接送家人，想留下車內畫面，選三鏡頭的 S91A。'],
  ['不想換後視鏡？', '只要一般行車記錄器，選 V92AGH 或 V83GH，原廠後視鏡保持不動。'],
];
