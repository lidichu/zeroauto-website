// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// 現階段發布在 GitHub Pages 專案網址：https://<帳號>.github.io/zeroauto-website/
// 之後換成自訂網域時：SITE 改成新網域、BASE 改成 '/'（見規劃書 6-4）
const SITE = process.env.SITE_URL || 'https://example.github.io';
const BASE = process.env.BASE_PATH ?? '/zeroauto-website';

export default defineConfig({
  site: SITE,
  base: BASE,
  trailingSlash: 'ignore',
  // 精選產品頁已移除（2026-12-16），舊網址轉到服務項目
  redirects: Object.fromEntries(['', '/s82a', '/s91a', '/s95b'].map((p) => [`/products${p}`, `${BASE.replace(/\/$/, '')}/services/`])),
  // 網站地圖：不列預約完成頁與已轉址的產品頁
  integrations: [sitemap({ filter: (page) => !/\/(contact\/thanks|products)(\/|$)/.test(page) })],
  build: { format: 'directory' },
});
