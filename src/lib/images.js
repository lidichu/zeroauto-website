// 以字串路徑（相對 src/assets）取得 Astro 圖片資料，給 <Image>/<Picture> 使用
const all = import.meta.glob('/src/assets/**/*.{jpg,jpeg,png,webp}', { eager: true });

export function img(path) {
  const mod = all[`/src/assets/${path}`];
  if (!mod) throw new Error(`找不到圖片：src/assets/${path}`);
  return mod.default;
}
