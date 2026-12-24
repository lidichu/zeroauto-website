import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { Flip } from 'gsap/Flip';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger, SplitText, Flip);

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const isTouch = matchMedia('(hover: none)').matches;
const mm = gsap.matchMedia();

/* ---------- 平滑捲動 ---------- */
const lenis = new Lenis({ duration: 1.15, smoothWheel: true });
lenis.on('scroll', ScrollTrigger.update);
gsap.ticker.add((t) => lenis.raf(t * 1000));
gsap.ticker.lagSmoothing(0);

// 站內錨點連結交給 Lenis
$$('a[href*="#"]').forEach((a) => {
  a.addEventListener('click', (e) => {
    const url = new URL(a.href);
    if (url.pathname !== location.pathname || !url.hash) return;
    const target = $(url.hash);
    if (!target) return;
    e.preventDefault();
    closeMenu();
    lenis.scrollTo(target, { offset: -60, duration: 1.4 });
  });
});

/* ---------- 頁首：捲動時縮小、往下隱藏、往上出現 ---------- */
const header = $('[data-header]');
let lastY = 0;
lenis.on('scroll', ({ scroll }) => {
  header.classList.toggle('is-scrolled', scroll > 40);
  const down = scroll > lastY && scroll > 300;
  if (!document.documentElement.classList.contains('menu-open')) header.classList.toggle('is-hidden', down);
  lastY = scroll;
});

/* ---------- 全螢幕選單 ---------- */
const menu = $('[data-menu]');
const menuBtn = $('[data-menu-btn]');
let menuTl;
function openMenu() {
  document.documentElement.classList.add('menu-open');
  menuBtn.setAttribute('aria-expanded', 'true');
  lenis.stop();
  menuTl?.kill();
  menuTl = gsap.timeline()
    .set(menu, { visibility: 'visible' })
    .to(menu, { clipPath: 'polygon(0 0, 130% 0, 100% 100%, -30% 100%)', duration: 0.9, ease: 'expo.inOut' })
    .from($$('[data-menu-link]'), { yPercent: 60, opacity: 0, stagger: 0.05, duration: 0.7, ease: 'expo.out' }, '-=0.4');
}
function closeMenu() {
  if (!document.documentElement.classList.contains('menu-open')) return;
  document.documentElement.classList.remove('menu-open');
  menuBtn.setAttribute('aria-expanded', 'false');
  lenis.start();
  menuTl?.kill();
  menuTl = gsap.timeline()
    .to(menu, { clipPath: 'polygon(100% 0, 130% 0, 100% 100%, 70% 100%)', duration: 0.7, ease: 'expo.inOut' })
    .set(menu, { visibility: 'hidden', clipPath: 'polygon(0 0, 0 0, 0 100%, 0 100%)' });
}
menuBtn?.addEventListener('click', () => (document.documentElement.classList.contains('menu-open') ? closeMenu() : openMenu()));

/* ---------- 載入畫面：黑 Z、紅 Z 依序滑入 ---------- */
function playIntro() {
  const intro = $('.intro');
  if (!intro || document.documentElement.classList.contains('intro-seen')) return gsap.timeline();
  try { sessionStorage.setItem('za-intro', '1'); } catch (e) {}
  const dark = $('#z-dark', intro), red = $('#z-red', intro);
  const short = innerWidth < 768;
  lenis.stop();
  return gsap.timeline({ onComplete: () => { intro.remove(); lenis.start(); } })
    .from(dark, { xPercent: -30, opacity: 0, duration: short ? 0.45 : 0.6, ease: 'expo.out' })
    .from(red, { xPercent: 30, opacity: 0, duration: short ? 0.45 : 0.6, ease: 'expo.out' }, '-=0.3')
    .to('.intro__wipe', { xPercent: 260, duration: 0.8, ease: 'expo.inOut' }, '+=0.15')
    .to(intro, { clipPath: 'polygon(100% 0, 100% 0, 80% 100%, 80% 100%)', duration: 0.8, ease: 'expo.inOut' }, '<0.2');
}
gsap.set('.intro', { clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0 100%)' });

/* ---------- Hero ---------- */
function initHero() {
  const hero = $('[data-hero]');
  if (!hero) return gsap.timeline();
  const title = $('.hero__title', hero);
  const split = SplitText.create(title.children, { type: 'chars', charsClass: 'char' });
  const tl = gsap.timeline()
    .from(split.chars, { yPercent: 110, opacity: 0, rotateX: -40, stagger: 0.035, duration: 1.1, ease: 'expo.out' })
    .from($$('[data-hero-fade]', hero), { y: 24, opacity: 0, stagger: 0.1, duration: 1, ease: 'expo.out' }, '-=0.8')
    .fromTo($$('.hero__img', hero), { scale: 1.18 }, { scale: 1.08, duration: 2.4, ease: 'expo.out' }, 0);

  // 主視覺圖片輪播（交叉淡入）
  const imgs = $$('.hero__img', hero);
  let i = 0;
  setInterval(() => { imgs[i].classList.remove('is-active'); i = (i + 1) % imgs.length; imgs[i].classList.add('is-active'); }, 6000);

  // 捲動視差
  gsap.to('[data-hero-media]', { yPercent: 14, ease: 'none', scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: true } });
  gsap.to('.hero__content', { yPercent: -18, opacity: 0.2, ease: 'none', scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: true } });

  // 滑鼠視差（桌機）
  if (!isTouch) {
    const media = $('[data-hero-media]', hero);
    const qx = gsap.quickTo(media, 'x', { duration: 1.2, ease: 'power3' });
    const qy = gsap.quickTo(media, 'y', { duration: 1.2, ease: 'power3' });
    hero.addEventListener('pointermove', (e) => { qx((e.clientX / innerWidth - 0.5) * -24); qy((e.clientY / innerHeight - 0.5) * -16); });
  }
  return tl;
}

/* ---------- 一般進場動畫 ---------- */
function initBanners() {
  const root = $('[data-banners]');
  if (!root) return;
  const track = $('[data-banners-track]', root);
  const dots = $$('[data-banners-dot]', root);
  const n = dots.length;
  let cur = 0, timer = 0, inView = false, held = false;
  const go = (i) => track.scrollTo({ left: ((i + n) % n) * track.clientWidth, behavior: 'smooth' });
  const play = () => {
    clearInterval(timer);
    if (inView && !held) timer = setInterval(() => { if (!document.hidden) go(cur + 1); }, 6000);
  };
  track.addEventListener('scroll', () => {
    const i = Math.round(track.scrollLeft / track.clientWidth);
    if (i === cur) return;
    cur = i;
    dots.forEach((d, k) => d.classList.toggle('is-active', k === i));
    play();
  }, { passive: true });
  dots.forEach((d, i) => d.addEventListener('click', () => go(i)));
  $('[data-banners-prev]', root).addEventListener('click', () => go(cur - 1));
  $('[data-banners-next]', root).addEventListener('click', () => go(cur + 1));
  // 滑鼠停在圖上或手指按住時先不要換
  const hold = (v) => () => { held = v; play(); };
  if (!isTouch) { root.addEventListener('pointerenter', hold(true)); root.addEventListener('pointerleave', hold(false)); }
  track.addEventListener('touchstart', hold(true), { passive: true });
  ['touchend', 'touchcancel'].forEach((e) => track.addEventListener(e, hold(false), { passive: true }));
  new IntersectionObserver(([e]) => { inView = e.isIntersecting; play(); }, { threshold: 0.4 }).observe(track);
}

function initReveals() {
  ScrollTrigger.batch('[data-reveal]', {
    start: 'top 88%',
    once: true,
    onEnter: (els) => gsap.to(els, { opacity: 1, y: 0, stagger: 0.1, duration: 1.1, ease: 'expo.out' }),
  });
}

/* ---------- 品牌宣言：逐字亮起 ---------- */
function initManifesto() {
  const el = $('[data-manifesto-text]');
  if (!el) return;
  const split = SplitText.create(el, { type: 'chars', charsClass: 'char' });
  mm.add({ desktop: '(min-width: 768px)', mobile: '(max-width: 767px)' }, (ctx) => {
    const { desktop } = ctx.conditions;
    gsap.to(split.chars, {
      opacity: 1, stagger: 0.1, ease: 'none',
      scrollTrigger: desktop
        ? { trigger: '[data-manifesto]', start: 'center center', end: '+=120%', pin: true, scrub: 0.6 }
        : { trigger: el, start: 'top 75%', end: 'bottom 40%', scrub: 0.6 },
    });
  });
}

/* ---------- 服務範圍地圖 ---------- */
function initMap() {
  const map = $('[data-map]');
  if (!map) return;
  // 桃園 → 新北 → 台北 → 基隆 依序亮起，接著路線從桃園畫到台北
  const tl = gsap.timeline({ scrollTrigger: { trigger: map, start: 'top 75%', end: 'bottom 60%', scrub: 0.8 } });
  [2, 0, 1, 3].forEach((n, k) => {
    const area = $(`[data-area="${n}"]`, map);
    tl.call(() => area.classList.toggle('is-on', tl.scrollTrigger ? tl.scrollTrigger.direction > 0 : true), null, k * 0.5 + 0.01)
      .from(`[data-label="${n}"]`, { opacity: 0, y: 10, duration: 0.4 }, k * 0.5);
  });
  tl.fromTo('[data-route]', { clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0% 0 0)', duration: 1, ease: 'none' }, 1.9)
    .from('.map__dot--end', { scale: 0, transformOrigin: 'center', duration: 0.3 }, 2.8);
}

/* ---------- 數字跳動 ---------- */
function initCounters() {
  $$('[data-count]').forEach((el) => {
    const to = +el.dataset.count;
    const o = { v: 0 };
    gsap.to(o, { v: to, duration: 1.6, ease: 'power2.out', scrollTrigger: { trigger: el, start: 'top 90%', once: true }, onUpdate: () => (el.textContent = Math.round(o.v)) });
  });
}

/* ---------- 服務：桌機水平捲動 ---------- */
function initServices() {
  const track = $('[data-services-track]');
  if (!track) return;
  // 斷點與 home.css 一致；用底部對齊，視窗再矮也先保住卡片完整
  mm.add('(min-width: 768px) and (min-height: 400px)', () => {
    const dist = () => track.scrollWidth - innerWidth;
    gsap.to(track, {
      x: () => -dist(), ease: 'none',
      scrollTrigger: {
        trigger: '[data-services]', start: 'bottom bottom', end: () => `+=${dist()}`, pin: true, scrub: 0.8, invalidateOnRefresh: true,
        onUpdate: (st) => gsap.set('[data-services-bar]', { scaleX: st.progress }),
      },
    });
  });
}

/* ---------- 圖片捲動視差 ---------- */
function initParallax() {
  $$('[data-parallax] img').forEach((im) => {
    gsap.fromTo(im, { yPercent: -10 }, { yPercent: 0, ease: 'none', scrollTrigger: { trigger: im.parentElement, start: 'top bottom', end: 'bottom top', scrub: true } });
  });
}

/* ---------- 施工前後對比滑桿 ---------- */
function initBeforeAfter() {
  $$('[data-ba]').forEach((ba) => {
    const handle = $('[data-ba-handle]', ba);
    let dragging = false;
    const set = (pct) => { pct = Math.max(0, Math.min(100, pct)); ba.style.setProperty('--pos', pct + '%'); handle.setAttribute('aria-valuenow', Math.round(pct)); };
    const fromEvent = (e) => { const r = ba.getBoundingClientRect(); set(((e.clientX - r.left) / r.width) * 100); };
    ba.addEventListener('pointerdown', (e) => { dragging = true; ba.classList.add('is-dragging'); ba.setPointerCapture(e.pointerId); fromEvent(e); });
    ba.addEventListener('pointermove', (e) => dragging && fromEvent(e));
    const end = () => { dragging = false; ba.classList.remove('is-dragging'); };
    ba.addEventListener('pointerup', end);
    ba.addEventListener('pointercancel', end);
    handle.addEventListener('keydown', (e) => {
      const now = parseFloat(getComputedStyle(ba).getPropertyValue('--pos')) || 50;
      if (e.key === 'ArrowLeft') set(now - 5);
      if (e.key === 'ArrowRight') set(now + 5);
    });
    // 進場時自動示範一次
    const o = { p: 50 };
    gsap.timeline({ scrollTrigger: { trigger: ba, start: 'top 70%', once: true } })
      .to(o, { p: 22, duration: 0.9, ease: 'power2.inOut', onUpdate: () => set(o.p) })
      .to(o, { p: 72, duration: 1.1, ease: 'power2.inOut', onUpdate: () => set(o.p) })
      .to(o, { p: 50, duration: 0.8, ease: 'power2.inOut', onUpdate: () => set(o.p) });
  });
}

/* ---------- 流程進度線 ---------- */
function initSteps() {
  const steps = $('[data-steps]');
  if (!steps) return;
  gsap.to('[data-steps-bar]', { scaleY: 1, ease: 'none', scrollTrigger: { trigger: steps, start: 'top 60%', end: 'bottom 60%', scrub: true } });
  $$('[data-step]', steps).forEach((s) => ScrollTrigger.create({ trigger: s, start: 'top 60%', onEnter: () => s.classList.add('is-on'), onLeaveBack: () => s.classList.remove('is-on') }));
}

/* ---------- 結尾 Z 字遮罩 ---------- */
function initCta() {
  const m = $('[data-cta-mask]');
  if (!m) return;
  gsap.fromTo(m, { scale: 0.7, rotate: -4 }, { scale: 1.15, rotate: 0, ease: 'none', scrollTrigger: { trigger: '[data-cta]', start: 'top bottom', end: 'bottom top', scrub: true } });
}

/* ---------- 內頁標題：逐字浮現 ---------- */
function initPageHero() {
  const title = $('[data-split-title]');
  if (!title || $('[data-hero]')) return gsap.timeline();
  const split = SplitText.create(title, { type: 'chars', charsClass: 'char' });
  const media = $('[data-page-hero-media]');
  if (media) gsap.to(media, { yPercent: 12, ease: 'none', scrollTrigger: { trigger: media.parentElement, start: 'top top', end: 'bottom top', scrub: true } });
  return gsap.timeline()
    .from(split.chars, { yPercent: 100, opacity: 0, stagger: 0.03, duration: 1, ease: 'expo.out' })
    .from($$('[data-hero-fade]'), { y: 20, opacity: 0, stagger: 0.08, duration: 0.9, ease: 'expo.out' }, 0.15)
    .from(media ? $('img', media) : [], { scale: 1.15, duration: 2, ease: 'expo.out' }, 0);
}

/* ---------- 服務列表：圖片跟著游標 ---------- */
function initHoverReveal() {
  const list = $('[data-hover-reveal]');
  const box = $('[data-hover-follow]');
  if (!list || !box || isTouch) return;
  const im = $('img', box);
  const qx = gsap.quickTo(box, 'x', { duration: 0.6, ease: 'power3' });
  const qy = gsap.quickTo(box, 'y', { duration: 0.6, ease: 'power3' });
  let px = 0, py = 0;
  const hide = () => gsap.to(box, { opacity: 0, scale: 0.85, duration: 0.4, overwrite: 'auto' });
  // 預覽圖不高過清單上緣，避免蓋到頁首文字
  const top = () => Math.max(py - 110, list.getBoundingClientRect().top);
  addEventListener('pointermove', (e) => { px = e.clientX; py = e.clientY; qx(px + 30); qy(top()); });
  // 捲動時滑鼠沒動也要跟著更新；離開清單就收起
  addEventListener('scroll', () => {
    const y = top(), r = list.getBoundingClientRect();
    qy(y, y);
    if (py < r.top || py > r.bottom) hide();
  }, { passive: true });
  $$('[data-hover-img]', list).forEach((a) => {
    a.addEventListener('pointerenter', () => { im.src = a.dataset.hoverImg; gsap.to(box, { opacity: 1, scale: 1, duration: 0.5, ease: 'expo.out', overwrite: 'auto' }); });
    a.addEventListener('pointerleave', hide);
  });
}

/* ---------- 案例篩選：品牌 → 車型 → 年份 + 服務 ---------- */
function initWorksFilter() {
  const wrap = $('[data-filters]');
  const grid = $('[data-works-grid]');
  if (!wrap || !grid) return;
  const tree = JSON.parse(wrap.dataset.tree);
  const state = { brand: '', model: '', year: '', service: '' };
  const cards = $$('.work', grid);
  const rowModel = $('[data-level="model"]', wrap), rowYear = $('[data-level="year"]', wrap);

  const chips = (key, values) => {
    const box = $(`[data-filter="${key}"]`, wrap);
    box.innerHTML = '';
    ['', ...values].forEach((v) => {
      const b = document.createElement('button');
      b.type = 'button'; b.className = 'fchip' + (v === state[key] ? ' is-active' : ''); b.dataset.value = v; b.textContent = v || '全部';
      box.append(b);
    });
  };

  function apply() {
    const state0 = Flip.getState(cards);
    let shown = 0;
    cards.forEach((c) => {
      const ok = (!state.brand || c.dataset.brand === state.brand) && (!state.model || c.dataset.model === state.model)
        && (!state.year || c.dataset.year === state.year) && (!state.service || c.dataset.service === state.service);
      c.classList.toggle('is-hidden', !ok);
      if (ok) shown++;
    });
    $('[data-count-shown]').textContent = shown;
    $('[data-works-empty]').hidden = shown > 0;
    Flip.from(state0, { duration: 0.7, ease: 'expo.inOut', stagger: 0.03, absolute: true,
      onEnter: (els) => gsap.fromTo(els, { opacity: 0, scale: 0.92 }, { opacity: 1, scale: 1, duration: 0.6 }),
      onLeave: (els) => gsap.to(els, { opacity: 0, scale: 0.92, duration: 0.4 }) });
    ScrollTrigger.refresh();
  }

  wrap.addEventListener('click', (e) => {
    const b = e.target.closest('.fchip');
    if (!b) return;
    const key = b.parentElement.dataset.filter;
    state[key] = b.dataset.value;
    $$('.fchip', b.parentElement).forEach((x) => x.classList.toggle('is-active', x === b));
    if (key === 'brand') {
      state.model = ''; state.year = '';
      const models = state.brand ? Object.keys(tree[state.brand]) : [];
      rowModel.hidden = !models.length; rowYear.hidden = true;
      if (models.length) chips('model', models);
    }
    if (key === 'model') {
      state.year = '';
      const years = state.model ? tree[state.brand][state.model] : [];
      rowYear.hidden = !years.length;
      if (years.length) chips('year', years);
    }
    apply();
  });
}

/* ---------- 相簿：滑鼠拖曳 + 大圖檢視 ---------- */
function initGallery() {
  $$('[data-gallery-track]').forEach((t) => {
    if (isTouch) return;
    let down = false, sx = 0, sl = 0, moved = false;
    t.addEventListener('pointerdown', (e) => { if (e.pointerType !== 'mouse') return; down = true; moved = false; sx = e.clientX; sl = t.scrollLeft; });
    addEventListener('pointermove', (e) => { if (!down) return; const dx = e.clientX - sx; if (Math.abs(dx) > 5) { moved = true; t.classList.add('is-dragging'); } t.scrollLeft = sl - dx; });
    addEventListener('pointerup', () => { if (!down) return; down = false; setTimeout(() => t.classList.remove('is-dragging'), 0); });
    t.addEventListener('click', (e) => { if (moved) { e.preventDefault(); e.stopPropagation(); } }, true);
  });
  const dlg = $('[data-lightbox-dialog]');
  if (!dlg) return;
  const im = $('[data-lightbox-img]', dlg);
  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-lightbox]');
    if (!b) return;
    im.src = b.dataset.lightbox;
    im.alt = $('img', b)?.alt || '';
    dlg.showModal();
    lenis.stop();
    gsap.fromTo(im, { scale: 0.92, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.5, ease: 'expo.out' });
  });
  const close = () => dlg.close();
  $('[data-lightbox-close]', dlg).addEventListener('click', close);
  dlg.addEventListener('click', (e) => { if (e.target === dlg) close(); });
  dlg.addEventListener('close', () => lenis.start());
}

/* ---------- 經營理念：桌機釘住，捲動切換章節 ---------- */
function initChapters() {
  const sec = $('[data-chapters]');
  if (!sec) return;
  const items = $$('[data-chapter]', sec);
  const counter = $('[data-chapter-current]', sec);
  mm.add('(min-width: 1024px)', () => {
    const tl = gsap.timeline({ scrollTrigger: { trigger: sec, start: 'top top', end: `+=${items.length * 70}%`, pin: true, scrub: 0.6,
      onUpdate: (st) => { counter.textContent = '0' + Math.min(items.length, Math.floor(st.progress * items.length * 0.999) + 1); } } });
    items.forEach((it, k) => {
      if (k === 0) return;
      tl.to(items[k - 1], { opacity: 0, y: -40, duration: 1 }).fromTo(it, { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 1 }, '<0.3');
    });
    return () => gsap.set(items, { clearProps: 'all' });
  });
}

/* ---------- 服務詳細頁：目錄標示目前段落 ---------- */
function initToc() {
  const links = $$('.detail__toc a');
  links.forEach((a) => {
    const sec = $(a.getAttribute('href'));
    if (!sec) return;
    ScrollTrigger.create({ trigger: sec, start: 'top 45%', end: 'bottom 45%', onToggle: (st) => st.isActive && links.forEach((l) => l.classList.toggle('is-active', l === a)) });
  });
}

/* ---------- 啟動 ---------- */
function start() {
  const intro = playIntro();
  const hero = initHero();
  const pageHero = initPageHero();
  hero.pause();
  pageHero.pause();
  intro.add(() => { hero.play(); pageHero.play(); }, intro.duration() ? '-=0.5' : 0);
  initHoverReveal();
  initWorksFilter();
  initGallery();
  // 會釘住畫面的區塊要最先建立，並依頁面順序（首頁：服務 → 品牌宣言），
  // 否則後面的捲動動畫會提早觸發
  initServices();
  initManifesto();
  initChapters();
  initToc();
  initReveals();
  initBanners();
  initMap();
  initCounters();
  initParallax();
  initBeforeAfter();
  initSteps();
  initCta();
  ScrollTrigger.refresh();
}

if (document.fonts?.ready) document.fonts.ready.then(start); else addEventListener('load', start);
addEventListener('load', () => ScrollTrigger.refresh());
