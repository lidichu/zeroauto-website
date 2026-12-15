// @ts-check
import { defineConfig } from 'astro/config';

// 現階段發布在 GitHub Pages 專案網址：https://<帳號>.github.io/zeroauto-website/
// 之後換成自訂網域時：SITE 改成新網域、BASE 改成 '/'（見規劃書 6-4）
const SITE = process.env.SITE_URL || 'https://example.github.io';
const BASE = process.env.BASE_PATH ?? '/zeroauto-website';

export default defineConfig({
  site: SITE,
  base: BASE,
  trailingSlash: 'ignore',
  build: { format: 'directory' },
});
