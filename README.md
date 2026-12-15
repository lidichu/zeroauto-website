# ZeroAuto 立曄汽車科技｜品牌網站

Astro 靜態網站，發布在 GitHub Pages。動畫使用 GSAP（ScrollTrigger、SplitText）與 Lenis 平滑捲動。

## 常用指令

```bash
npm install        # 第一次安裝
npm run dev        # 本機預覽：http://localhost:4321/zeroauto-website/
npm run build      # 建置到 dist/
```

## 修改內容

| 想改什麼 | 改哪裡 |
|---|---|
| 電話、LINE、服務範圍、表單送出網址 | `src/data/site.js` 的 `contact` |
| 服務項目、流程、案例、產品、FAQ、評價 | `src/data/site.js` |
| 行政區、車廠、預算選項 | `src/data/areas.js` |
| 圖片 | `src/assets/`（原始素材用 `node scripts/import-assets.mjs` 重新匯入） |
| 顏色、字體 | `src/styles/global.css` 開頭的變數 |

### 「待確認」標記

`site.js` 裡標 `draft: true` 的是暫時的替代文字，網站上會顯示橘色虛線「待確認」標記。
全部確認後，把 `SHOW_DRAFT_MARKS` 改成 `false`，標記就會全部隱藏。

## 上架（GitHub Pages）

- 正式網址：https://zero-auto.com（www 會自動轉到這裡）
- Repo：https://github.com/lidichu/zeroauto-website
- 推送到 main 就會自動建置並發布，約 1 分鐘後更新

```bash
git add -A
git commit -m "說明這次改了什麼"
git push
```

### 網域設定紀錄

| 位置 | 設定 |
|---|---|
| GoDaddy DNS | A（@）→ 185.199.108.153、185.199.109.153、185.199.110.153、185.199.111.153 |
| GoDaddy DNS | CNAME（www）→ lidichu.github.io |
| GitHub → Settings → Pages | Custom domain：zero-auto.com |
| GitHub → Settings → Secrets and variables → Actions → Variables | CUSTOM_DOMAIN = zero-auto.com |

## 預約表單

表單資料送到 Google Apps Script，寫入 Google 試算表並寄 Gmail 通知。
收件程式與設定步驟在專案外的 `../google-apps-script/Code.gs`（含通知信箱，不放進公開 repo）。
部署後把網址填到 `src/data/site.js` 的 `contact.formEndpoint`；未填時表單為示範模式，不會真的送出。
