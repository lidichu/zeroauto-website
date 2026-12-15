// 預約表單：三步驟切換、驗證、行政區連動、防機器人、送出到 Google Apps Script
import { gsap } from 'gsap';

const form = document.querySelector('[data-booking]');
if (form) {
  const steps = [...form.querySelectorAll('[data-form-step]')];
  const dots = [...form.querySelectorAll('[data-step-dot]')];
  const bar = form.querySelector('[data-form-bar]');
  const prev = form.querySelector('[data-prev]');
  const next = form.querySelector('[data-next]');
  const submit = form.querySelector('[data-submit]');
  const errorBox = form.querySelector('[data-form-error]');
  const districts = JSON.parse(form.dataset.districts || '{}');
  let current = 0;

  form.startedAt.value = Date.now();

  // 縣市 → 行政區
  const city = form.querySelector('[data-city]');
  const district = form.querySelector('[data-district]');
  const warn = form.querySelector('[data-area-warn]');
  city.addEventListener('change', () => {
    const list = districts[city.value];
    district.innerHTML = '';
    if (list) {
      district.disabled = false;
      district.required = true;
      district.append(new Option('請選擇行政區', ''), ...list.map((d) => new Option(d, d)));
    } else {
      district.disabled = city.value !== '其他';
      district.required = false;
      district.append(new Option(city.value === '其他' ? '（服務範圍外）' : '請先選擇縣市', ''));
    }
    warn.hidden = city.value !== '其他';
  });

  function showError(msg) {
    errorBox.textContent = msg;
    errorBox.hidden = !msg;
  }

  function validate(stepEl) {
    showError('');
    for (const el of stepEl.querySelectorAll('[required]')) {
      el.closest('.field, .consent')?.classList.remove('is-invalid');
      const bad = el.type === 'checkbox' ? !el.checked : !el.value.trim() || (el.pattern && !new RegExp(el.pattern).test(el.value.trim()));
      if (bad && !el.disabled) {
        el.closest('.field, .consent')?.classList.add('is-invalid');
        el.focus({ preventScroll: true });
        const label = el.closest('.field')?.querySelector('span')?.textContent.replace('*', '').trim() || '必填欄位';
        showError(el.name === 'phone' && el.value ? '手機號碼格式不正確，請填 09 開頭的 10 碼手機號碼。' : el.name === 'consent' ? '請勾選同意個資使用說明。' : `請填寫「${label}」。`);
        return false;
      }
    }
    for (const group of stepEl.querySelectorAll('[data-required-group]')) {
      if (!group.querySelector('input:checked')) { showError('請至少選擇一個想安裝的項目。'); return false; }
    }
    return true;
  }

  function go(n) {
    const dir = n > current ? 1 : -1;
    const from = steps[current], to = steps[n];
    gsap.to(from, { x: -40 * dir, opacity: 0, duration: 0.3, ease: 'power2.in', onComplete: () => {
      from.classList.remove('is-active');
      to.classList.add('is-active');
      gsap.fromTo(to, { x: 40 * dir, opacity: 0 }, { x: 0, opacity: 1, duration: 0.5, ease: 'expo.out' });
    } });
    current = n;
    dots.forEach((d, i) => d.classList.toggle('is-active', i <= n));
    gsap.to(bar, { scaleX: (n + 1) / steps.length, duration: 0.6, ease: 'expo.out' });
    prev.hidden = n === 0;
    next.hidden = n === steps.length - 1;
    submit.hidden = n !== steps.length - 1;
    form.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
  gsap.set(bar, { scaleX: 1 / steps.length });

  next.addEventListener('click', () => validate(steps[current]) && go(current + 1));
  prev.addEventListener('click', () => go(current - 1));

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (!validate(steps[current])) return;
    const data = new FormData(form);
    // 機器人檢查：隱藏欄位有填、或 3 秒內送出
    if (data.get('website') || Date.now() - Number(data.get('startedAt')) < 3000) return;
    // 同一支手機 10 分鐘內只送一次
    const key = 'za-sent-' + String(data.get('phone')).replace(/\D/g, '');
    const last = Number(localStorage.getItem(key) || 0);
    if (Date.now() - last < 10 * 60 * 1000) { showError('您剛剛已送出預約，我們會盡快與您聯繫。如需補充請直接 LINE 我們。'); return; }

    const payload = {};
    for (const [k, v] of data.entries()) {
      if (k === 'website' || k === 'startedAt') continue;
      payload[k] = payload[k] ? [].concat(payload[k], v) : v;
    }
    payload.services = [].concat(payload.services || []).join('、');
    payload.page = location.href;

    const label = form.querySelector('[data-submit-label]');
    submit.disabled = true;
    label.textContent = '送出中…';
    const endpoint = form.dataset.endpoint;
    try {
      if (!endpoint) {
        // 尚未串接 Google Apps Script（開發階段）：模擬送出
        console.info('[ZeroAuto] 表單尚未設定送出網址，以下是會送出的資料：', payload);
        await new Promise((r) => setTimeout(r, 800));
      } else {
        // 用 text/plain 避免瀏覽器跨網域預檢，Apps Script 端用 JSON.parse(e.postData.contents)
        const res = await fetch(endpoint, { method: 'POST', body: JSON.stringify(payload), headers: { 'Content-Type': 'text/plain;charset=utf-8' } });
        const json = await res.json().catch(() => ({ ok: res.ok }));
        if (!json.ok) throw new Error(json.error || '送出失敗');
      }
      localStorage.setItem(key, String(Date.now()));
      location.href = form.dataset.thanks + (endpoint ? '' : '?demo=1');
    } catch (err) {
      showError('送出時發生問題，請稍後再試，或直接用 LINE／電話聯絡我們。');
      submit.disabled = false;
      label.textContent = '送出預約';
    }
  });
}
