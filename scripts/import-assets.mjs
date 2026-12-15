// 把 ZeroAuto 原始素材整理成網站用圖檔（縮到最長邊 1600px、檔名改英文）。
// 原始素材不進 Git；重新匯入時執行：node scripts/import-assets.mjs
import sharp from 'sharp';
import fs from 'node:fs';
import path from 'node:path';

const RAW = 'C:/ZeroAuto';
const OUT = 'src/assets';
const P = `${RAW}/02_產品素材-20261215T004010Z-1-001/02_產品素材`;
const C = `${RAW}/03_車輛案例-20261215T004011Z-1-001/03_車輛案例`;

const jobs = [
  // 產品（白底）
  [`${P}/01_產品照片/S95B 前4K後2K 全屏觸控 WiFi 電子後視鏡_(車外鏡頭版)/1742548899_S95B-Photo-All-02-1000px.jpg`, 'products/s95b.jpg'],
  [`${P}/01_產品照片/S91A 前2K後2K 全屏觸控 WiFi 電子後視鏡_(三鏡頭版)/1766480247_S91A-Product-only.jpg`, 'products/s91a.jpg'],
  // S82A 只有型錄圖：裁出後視鏡本體（暫用，待補去背照）
  [`${P}/03_產品型錄/S82A 前2K後2K 全屏觸控 WiFi 電子後視鏡_(車內鏡頭版)/S__779354137.jpg`, 'products/s82a.jpg', { extract: { left: 40, top: 255, width: 920, height: 400 } }],
  // 案例
  ...[1, 2, 3].map(n => [`${C}/HONDA 本田_快譯通V59GH行車記錄器/02_完工照片/HONDA 本田_快譯通V59GH行車記錄器_完工00${n}.JPG`, `works/honda-v59gh/after-${n}.jpg`]),
  ...[1, 2, 3, 4].map(n => [`${C}/Toyota 豐田 Camry_快譯通S86行車記錄器/02_完工照片/Toyota 豐田 Camry_快譯通S86行車記錄器_完工00${n}.jpg`, `works/toyota-camry/after-${n}.jpg`]),
  ...[1, 2, 3, 4].map(n => [`${C}/Toyota 豐田 Corolla Cross_快譯通S86行車記錄器/02_完工照片/Toyota 豐田 Corolla Cross_快譯通S86行車記錄器_完工00${n}.jpg`, `works/toyota-corolla-cross/after-${n}.jpg`]),
  ...[1, 2].map(n => [`${C}/Nissan 日產 Tiida_快譯通S86行車記錄器/02_完工照片/Nissan 日產 Tiida_快譯通S86行車記錄器_完工00${n}.jpg`, `works/nissan-tiida/after-${n}.jpg`]),
  [`${C}/Nissan 日產 Tiida_快譯通S86行車記錄器/快譯通S86行車記錄器.jpg`, 'products/abee-s86.jpg'],
  [`${C}/MITSUBISHI 三菱 Zinger 2018年_JHY安卓機+AHD高畫質倒車顯影/JHY安卓機.jpg`, 'products/jhy-android.jpg'],
];
const Z = `${C}/MITSUBISHI 三菱 Zinger 2018年_JHY安卓機+AHD高畫質倒車顯影`;
for (const f of fs.readdirSync(`${Z}/01_施工照片`)) jobs.push([`${Z}/01_施工照片/${f}`, `works/mitsubishi-zinger/${slug(f)}`]);
for (const f of fs.readdirSync(`${Z}/02_完工照片`)) jobs.push([`${Z}/02_完工照片/${f}`, `works/mitsubishi-zinger/${slug(f)}`]);

function slug(f) {
  const kind = f.includes('AHD') ? 'camera' : 'android';
  const stage = f.includes('施工前') ? 'before' : f.includes('施工中') ? 'during' : 'after';
  const n = (f.match(/(\d{3})\./) || [0, '001'])[1].replace(/^0+/, '');
  return `${kind}-${stage}-${n || 1}.jpg`;
}

for (const [src, dst, opt = {}] of jobs) {
  const out = path.join(OUT, dst);
  fs.mkdirSync(path.dirname(out), { recursive: true });
  let img = sharp(src).rotate();
  if (opt.extract) img = img.extract(opt.extract);
  await img.resize({ width: 1600, height: 1600, fit: 'inside', withoutEnlargement: true })
    .jpeg({ quality: 82, mozjpeg: true }).toFile(out);
  console.log('✓', dst);
}
// LOGO
fs.mkdirSync(`${OUT}/logo`, { recursive: true });
for (const f of fs.readdirSync(`${RAW}/brand-assets/logo`).filter(f => f.endsWith('.svg'))) fs.copyFileSync(`${RAW}/brand-assets/logo/${f}`, `${OUT}/logo/${f}`);
fs.mkdirSync('public', { recursive: true });
fs.copyFileSync(`${RAW}/brand-assets/logo/zeroauto-mark.svg`, 'public/favicon.svg');
console.log('✓ logo');
