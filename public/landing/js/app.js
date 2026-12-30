(() => {
'use strict';
/* Paste real addresses here. An empty one shows "coming soon".
   *_store = Microsoft Store / Google Play page, *_direct = the installer / .apk file itself. */
const LINKS = {
  windows_store: '',
  windows_direct: 'https://godmode.zone/updates/v1/god-mode-1.0.2-3-setup.exe',
  android_store: '',
  android_direct: 'https://godmode.zone/updates/v1/god-mode-1.0.2-3-arm64-v8a.apk',
  android_x64: 'https://godmode.zone/updates/v1/god-mode-1.0.2-3-x86_64.apk'
};
const ADDR = {
  USDT: '73d8tty76NzLtXSndvL7wxcQBi2Jppx67RFpixKa8ZHr',   /* USDT on the Solana network */
  BTC: 'bc1q88vepyde7q20hu336wax7s9fl8hp3ra0m0fxmn',
  ETH: '0x6601094f0A8f7287Bb9236f210c06d0DF5AF7e50',
  SOL: '73d8tty76NzLtXSndvL7wxcQBi2Jppx67RFpixKa8ZHr'
};
const NET = { USDT: 'Solana network', BTC: 'Bitcoin network', ETH: 'Ethereum network', SOL: 'Solana network' };
const root = document.documentElement;
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const hashAliases = { '#features': '#clockAct', '#download': '#get', '#support': '#supportAct' };
const sectionFromHash = () => document.getElementById((hashAliases[location.hash] ?? location.hash).slice(1));
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const smooth = (a, b, v) => { const t = clamp((v - a) / (b - a)); return t * t * (3 - 2 * t); };
const damp = (cur, to, k, dt) => cur + (to - cur) * (1 - Math.exp(-k * dt));
const OUT = 'cubic-bezier(.16,1,.3,1)', SPRING = 'cubic-bezier(.3,1.7,.4,1)';


const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const motion = !reduced && 'animate' in Element.prototype;
root.classList.add(motion ? 'motion' : 'static');

/* Weekly focus: one square per minute, five across, as in FocusSummaryPlot. */
let weekChart;
function createWeekChart() {
  const chart = $('#chart'), total = $('#total'), period = $('#period');
  const days = [[gmT('Monday'), 65], [gmT('Tuesday'), 92], [gmT('Wednesday'), 48], [gmT('Thursday'), 77],
    [gmT('Friday'), 104], [gmT('Saturday'), 30], [gmT('Sunday'), 51]];
  const weekMinutes = days.reduce((sum, [, minutes]) => sum + minutes, 0);
  const durationText = m => m < 60 ? `${m}m` : `${Math.floor(m / 60)}h ${m % 60}m`;
  const columns = 5, rows = Math.ceil(Math.max(...days.map(([, m]) => m)) / columns);
  const pitch = 36, stride = columns + 1;
  const ink = getComputedStyle(chart).color;
  const bars = days.map(([name, minutes], day) => {
    const item = document.createElement('li');
    item.tabIndex = 0;
    item.setAttribute('aria-label', `${name}, ${minutes} minutes`);
    item.innerHTML = `<canvas aria-hidden="true" width="${stride * pitch}" height="${rows * pitch}"></canvas><span>${name.slice(0, 3)}</span>`;
    chart.append(item);
    const ctx = item.firstChild.getContext('2d');
    if (ctx) ctx.fillStyle = ink;
    else item.firstChild.replaceWith(document.createTextNode(durationText(minutes)));
    const cells = Array.from({ length: minutes }, (_, i) => {
      const col = i % columns, row = Math.floor(i / columns);
      // The app's reveal sweeps right and up, leaving the last third for the scale ease.
      const start = .36 * (day + col / stride) / days.length + .32 * row / rows;
      return { x: (col + 1) * pitch, y: (rows - row - .5) * pitch, start };
    });
    return { item, ctx, cells };
  });

  let chartStart = null, previewDay = -1;
  function drawWeek(progress) {
    let visible = 0;
    for (const { ctx, cells } of bars) {
      if (!ctx) { visible += cells.length; continue; }
      ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height);
      ctx.beginPath();
      for (const { x, y, start } of cells) {
        if (progress <= start) continue;
        const scale = 1 - (1 - clamp((progress - start) / .32)) ** 3;
        const size = pitch * .78 * scale;
        visible += scale;
        if (ctx.roundRect) ctx.roundRect(x - size / 2, y - size / 2, size, size, size * .12);
        else ctx.rect(x - size / 2, y - size / 2, size, size);
      }
      ctx.fill();
    }
    const value = durationText(Math.round(visible));
    if (total.textContent !== value) total.textContent = value;
    if (progress === 1) chartStart = null;
  }
  function preview(index) {
    if (index === previewDay) return;
    if (chartStart !== null) drawWeek(1);
    previewDay = index;
    bars.forEach(({ item }, i) => item.classList.toggle('active', i === index));
    const [label, minutes] = days[index] ?? ['', weekMinutes];
    period.textContent = label;
    total.textContent = durationText(minutes);
    if (motion) total.animate([{ opacity: .5, translate: '0 5px' }, { opacity: 1, translate: '0 0' }], { duration: 230, easing: OUT });
  }
  const focusedDay = () => bars.findIndex(({ item }) => item.matches(':focus-visible'));
  function pointDay(event) {
    if (event.pointerType === 'mouse') {
      preview(bars.findIndex(({ item }) => item.contains(event.target)));
      return;
    }
    const box = chart.getBoundingClientRect();
    preview(clamp(Math.floor((event.clientX - box.left) / box.width * days.length), 0, days.length - 1));
  }
  chart.addEventListener('pointerdown', pointDay);
  chart.addEventListener('pointermove', pointDay);
  chart.addEventListener('pointerleave', () => preview(focusedDay()));
  chart.addEventListener('pointercancel', () => preview(focusedDay()));
  chart.addEventListener('pointerup', e => { if (e.pointerType === 'touch') preview(-1); });
  chart.addEventListener('focusin', e => { if (e.target.matches(':focus-visible')) preview(focusedDay()); });
  chart.addEventListener('focusout', e => { if (!chart.contains(e.relatedTarget)) preview(-1); });

  if (!motion) drawWeek(1);
  return {
    enter() {
      chartStart = previewDay < 0 ? performance.now() : null;
    },
    update(now) {
      if (chartStart !== null) drawWeek(clamp((now - chartStart) / 1400));
    }
  };
}
if (!motion) createWeekChart();

/* ───────── one place to download: device, plan, price, button ───────── */
const say = (el, t) => { el.textContent = t; if (motion) el.animate([{ opacity: 0, translate: '0 6px' }, { opacity: 1, translate: '0 0' }], { duration: 500, easing: OUT }); };
const saveFile = url => {
  const file = new URL(url, location.href);
  const local = ['127.0.0.1', 'localhost', '[::1]'].includes(location.hostname);
  const a = document.createElement('a');
  a.href = local && file.hostname === 'godmode.zone' ? file.pathname : file.href;
  a.download = '';
  if (new URL(a.href).origin !== location.origin) { a.target = '_blank'; a.rel = 'noopener'; }
  a.click();
};
let device = /android/i.test(navigator.userAgent) ? 'Android' : 'Windows', plan = 'premium', tier = 'year';
let lenis = null;

const chips = $$('.chip'), panels = { pc: $('#devPc'), phone: $('#devPhone') }, KIND = { Windows: 'pc', Android: 'phone' };
const devStage = $('#devStage'), cta = $('#cta'), ctaT = $('#ctaT'), cind = $('#cind'), pind = $('#pind'), tind = $('#tind'), fnd = $('#fnd');
const tierIds = { month: 'monthly', year: 'yearly', lifetime: 'lifetime' };
const catalogData = $('#landing-catalog');
const readCatalog = () => JSON.parse(catalogData.dataset.catalog);
let catalog = readCatalog();
const tierOffer = (selected = tier) => catalog.plans.find(offer => offer.id === tierIds[selected]);
let shown = '';

/* a sliding pill follows the selected option */
function placeInd(ind, el, instant) {
  if (!el) return;
  if (instant) ind.classList.add('nt');
  const line = ind.classList.contains('line');
  ind.style.width = `${el.offsetWidth}px`; ind.style.height = line ? '2px' : `${el.offsetHeight}px`;
  ind.style.transform = `translate(${el.offsetLeft}px,${el.offsetTop + (line ? el.offsetHeight - 2 : 0)}px)`;
  if (instant) { void ind.offsetWidth; ind.classList.remove('nt'); }
}
const placeAll = instant => { placeInd(cind, $('.chip.sel'), instant); placeInd(pind, $('.pcard[aria-checked=true]'), instant); placeInd(tind, $('.tab[aria-pressed=true]'), instant); };
function syncFounders() {
  const on = plan === 'premium' && tier === 'lifetime' && Boolean(tierOffer());
  const claimed = Math.min(catalog.foundersSold, catalog.foundersLimit);
  fnd.classList.toggle('on', on);
  $('#flab').textContent = `Founders Edition · ${claimed}/${catalog.foundersLimit} claimed`;
  $('#fbar').style.setProperty('--f', on ? claimed / catalog.foundersLimit : 0);
}
function updateCta(animate) {
  const offer = tierOffer();
  const label = plan === 'free' ? gmT(`Download for ${device}`) : offer ? `Get ${offer.label} · ${offer.price}` : gmT('Plans unavailable');
  if (plan === 'premium' && offer && catalog.checkoutEnabled) {
    cta.href = `/account/?plan=${offer.id}`;
    cta.removeAttribute('aria-disabled');
    $('#note').textContent = '';
  } else if (plan === 'premium') {
    cta.removeAttribute('href');
    cta.setAttribute('aria-disabled', 'true');
    $('#note').textContent = !catalog.loaded ? gmT('Loading plans…') : offer ? gmT('New purchases are currently unavailable.') : '';
  } else {
    cta.href = '#get';
    cta.removeAttribute('aria-disabled');
  }
  cta.classList.toggle('gold', plan === 'premium'); cta.classList.toggle('solid', plan !== 'premium');
  if (ctaT.textContent === label) return;
  ctaT.textContent = label;
  if (animate && motion) ctaT.animate([{ opacity: 0, translate: '0 10px' }, { opacity: 1, translate: '0 0' }], { duration: 500, easing: OUT });
}
function setPrice(price, per, animate) {
  const box = $('#priceBox'), apply = () => { $('#price').textContent = price; $('#per').textContent = per; box.classList.toggle('long', price.length > 4); };
  box.getAnimations?.().forEach(animation => animation.cancel());
  if (!animate || !motion) { apply(); return; }
  const out = box.animate([{ opacity: 1, translate: '0 0' }, { opacity: 0, translate: '0 -35%' }], { duration: 160, easing: 'ease-in', fill: 'forwards' });
  out.onfinish = () => { apply(); out.cancel(); box.animate([{ opacity: 0, translate: '0 35%' }, { opacity: 1, translate: '0 0' }], { duration: 520, easing: OUT }); };
}
function selectDevice(name, first) {
  device = name;
  chips.forEach(c => { const on = c.dataset.d === name; c.classList.toggle('sel', on); c.setAttribute('aria-checked', on); if (c.getAttribute('aria-disabled') !== 'true') c.tabIndex = on ? 0 : -1; });
  placeInd(cind, $('.chip.sel'), first);
  updateCta(!first);
  const kind = KIND[name];
  if (kind === shown) return;
  const next = panels[kind], prev = shown && panels[shown];
  shown = kind;
  [next, prev].forEach(el => el && el.getAnimations().forEach(a => a.cancel()));
  next.hidden = false;
  if (!motion || first) { if (prev) prev.hidden = true; return; }
  const d = kind === 'phone' ? 1 : -1;
  if (prev) {
    const out = prev.animate([{ transform: 'none', opacity: 1 }, { transform: `translate(${-d * 55}%,-12%) rotate(${-d * 16}deg) scale(.72)`, opacity: 0 }], { duration: 520, easing: 'cubic-bezier(.6,0,.9,.45)', fill: 'forwards' });
    out.onfinish = () => { out.cancel(); if (panels[shown] !== prev) prev.hidden = true; };
  }
  next.animate([{ transform: `translate(${d * 60}%,14%) rotate(${d * 18}deg) scale(.7)`, opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 1100, delay: 220, easing: 'cubic-bezier(.2,1.15,.3,1)', fill: 'backwards' });
}
function setTier(t, animate) {
  tier = t;
  $$('.tab').forEach(b => {
    b.disabled = !tierOffer(b.dataset.t);
    b.setAttribute('aria-pressed', !b.disabled && b.dataset.t === t);
  });
  tind.hidden = !tierOffer();
  placeInd(tind, $('.tab[aria-pressed=true]'), !animate);
  syncFounders();
  if (plan !== 'premium') return;
  const offer = tierOffer();
  const yearly = t === 'year' && offer;
  $('#levelRewards').textContent = gmT(t === 'lifetime'
    ? 'All Premium rewards from level 1'
    : 'Premium rewards starting at your current level');
  /* Yearly shows the monthly equivalent; the note gives the billed total. */
  const price = yearly ? `$${(offer.priceMinor / 1200).toFixed(1)}` : offer?.price ?? '—';
  const per = yearly ? '/ month' : offer?.period ?? '';
  setPrice(price, per, animate);
  $('#save').textContent = yearly ? `${offer.price} billed annually` : '';
  updateCta(animate);
}
function syncCatalog() {
  const updated = readCatalog();
  if (JSON.stringify(updated) === JSON.stringify(catalog)) return;
  catalog = updated;
  const selected = tierOffer() ? tier : ['year', 'month', 'lifetime'].find(id => tierOffer(id)) ?? 'year';
  setTier(selected, false);
}
function setPlan(p, animate) {
  plan = p;
  $$('.pcard').forEach(b => { const on = b.dataset.p === p; b.setAttribute('aria-checked', on); b.tabIndex = on ? 0 : -1; });
  pind.classList.toggle('gold', p === 'premium');
  placeInd(pind, $('.pcard[aria-checked=true]'), !animate);
  ['#tabs', '#manage'].forEach(s => $(s).classList.toggle('off', p !== 'premium'));
  $$('.list').forEach(l => l.classList.toggle('sel', l.dataset.p === p));
  devStage.dataset.plan = p;
  $('#note').textContent = '';
  setTier(tier, animate);
  if (p === 'free') {
    setPrice('$0', '', animate);
    $('#save').textContent = '';
    updateCta(animate);
  }
  if (animate && motion) $$('.list.sel li').forEach((li, i) => li.animate([{ opacity: 0, translate: '0 12px' }, { opacity: 1, translate: '0 0' }], { duration: 600, delay: 120 + i * 55, easing: OUT, fill: 'backwards' }));
}
/* radio groups: click and arrow keys */
function radio(group, items, current, pick) {
  items.forEach(b => b.addEventListener('click', () => pick(b)));
  group.addEventListener('keydown', e => {
    if (!/^Arrow(Left|Right|Up|Down)$/.test(e.key)) return;
    e.preventDefault();
    const list = items.filter(c => c.getAttribute('aria-disabled') !== 'true');
    const i = list.indexOf(current()), n = list[(i + (/Right|Down/.test(e.key) ? 1 : -1) + list.length) % list.length];
    pick(n); n.focus();
  });
}
radio($('#chips'), chips, () => $('.chip.sel'), c => {
  if (c.getAttribute('aria-disabled') === 'true') {
    if (motion) c.animate([{ translate: '0' }, { translate: '-6px' }, { translate: '6px' }, { translate: '-3px' }, { translate: '0' }], { duration: 360 });
    return;
  }
  selectDevice(c.dataset.d);
});
radio($('#pcards'), $$('.pcard'), () => $('.pcard[aria-checked=true]'), b => setPlan(b.dataset.p, true));
$$('.tab').forEach(b => b.addEventListener('click', () => setTier(b.dataset.t, true)));
cta.addEventListener('click', e => {
  if (plan === 'free') { e.preventDefault(); openPick(); }
});
/* Download chooser: the store page or the file itself */
const world = $('#world'), pick = $('#pick'), pickCard = $('#pickCard');
const pickClose = $('.pick-x', pick), pickStatus = $('#pickStatus'), pickScrim = $('.pick-scrim', pick);
const optStore = $('#optStore'), optDirect = $('#optDirect');
let sweepReady;
if (motion) {
  const script = document.createElement('script');
  script.src = '/landing/js/sweep.js';
  script.async = true;
  sweepReady = new Promise(resolve => {
    script.onload = () => {
      const sweep = window.GlassSweep;
      resolve(sweep);
      void sweep?.prepareSweep({ cardOnly: true }).catch(() => {});
    };
    script.onerror = () => resolve(null);
  });
  document.head.appendChild(script);
}
const STORE = { Windows: [gmT('Microsoft Store'), gmT('Updates automatically'), gmT('Windows installer')], Android: [gmT('Google Play'), gmT('Updates automatically'), gmT('Android APK')] };
let pickOpen = false, downloadPending = false, pausedAnimations = [];
const pickItems = () => [optStore, optDirect];
/* Android: the ARM64 APK is the default; x86-64 devices get the x86-64 APK. */
let androidX86 = null;
function guessAndroidX86() {
  return /x86_64|x86-64|amd64|i686/i.test(`${navigator.platform || ''} ${navigator.userAgent || ''}`);
}
async function detectAndroidX86() {
  if (androidX86 !== null) return androidX86;
  let arch = '';
  try {
    const data = navigator.userAgentData;
    if (data?.getHighEntropyValues) arch = (await data.getHighEntropyValues(['architecture'])).architecture || '';
  } catch {}
  return (androidX86 = arch ? arch === 'x86' : guessAndroidX86());
}
function directDownloadUrl() {
  if (device !== 'Android') return LINKS[device.toLowerCase() + '_direct'];
  const x86 = androidX86 ?? guessAndroidX86();
  return x86 ? LINKS.android_x64 || LINKS.android_direct : LINKS.android_direct || LINKS.android_x64;
}
function fillPick() {
  const [n, s, d] = STORE[device], key = device.toLowerCase();
  pick.dataset.d = device; $('#pickT').textContent = device; $('#storeN').textContent = n; $('#storeS').textContent = s; $('#directS').textContent = d;
  const su = LINKS[key + '_store'];
  const du = device === 'Android' ? LINKS.android_direct || LINKS.android_x64 : LINKS[key + '_direct'];
  optStore.classList.toggle('nolink', !su); optStore.setAttribute('aria-disabled', !su);
  if (su) optStore.href = su;
  else optStore.removeAttribute('href');
  optDirect.classList.toggle('nolink', !du); optDirect.setAttribute('aria-disabled', !du);
  if (device === 'Android') void detectAndroidX86();
}
function openPick() {
  if (pickOpen) return;
  pickOpen = true;
  lenis?.stop();
  pausedAnimations = (world.getAnimations?.({ subtree: true }) ?? [])
    .filter(animation => animation.playState === 'running');
  pausedAnimations.forEach(animation => animation.pause());
  root.classList.add('pick-open');
  world.inert = true;
  fillPick();
  pick.inert = false;
  pick.classList.add('on');
  (pickItems().find(b => !b.classList.contains('nolink')) || pickClose).focus({ preventScroll: true });
}
async function closePick(restore = true) {
  if (downloadPending || !pick.classList.replace('on', 'closing')) return;
  pick.inert = true;
  await Promise.allSettled((pickCard.getAnimations?.() ?? []).map(animation => animation.finished));
  pick.classList.remove('closing');
  root.classList.remove('pick-open');
  world.inert = false;
  pickOpen = false;
  pausedAnimations.filter(animation => animation.playState === 'paused').forEach(animation => animation.play());
  pausedAnimations = [];
  lenis?.start();
  if (restore) cta.focus({ preventScroll: true });
}
pick.addEventListener('click', e => { if (e.target.closest('[data-close]')) closePick(); });
pick.addEventListener('pointermove', e => { const o = e.target.closest('.opt'); if (!o) return; const r = o.getBoundingClientRect(); o.style.setProperty('--px', `${e.clientX - r.left}px`); o.style.setProperty('--py', `${e.clientY - r.top}px`); });
optStore.addEventListener('click', e => {
  if (downloadPending) { e.preventDefault(); return; }
  if (optStore.classList.contains('nolink')) { e.preventDefault(); nudge(optStore); return; }
  say($('#note'), `Opening ${STORE[device][0]}`); closePick(false);
});
async function playDownloadSweep(option) {
  if (!sweepReady) return;
  let loadDeadline;
  const sweep = window.GlassSweep ?? await Promise.race([
    sweepReady,
    new Promise(resolve => { loadDeadline = setTimeout(resolve, 800); }),
  ]).finally(() => clearTimeout(loadDeadline));
  if (!sweep) return;

  // An immediate keyboard activation can arrive during the opening transition.
  for (const element of [pickCard, pickScrim]) {
    for (const animation of element.getAnimations({ subtree: true })) {
      if (animation.transitionProperty === 'opacity' || animation.transitionProperty === 'transform') {
        animation.finish();
      }
    }
  }
  await sweep.sweepChooser({
    card: pickCard,
    backdrop: world,
    scrim: pickScrim,
    anchor: option,
    colors: ['#0a8f4a', '#22d36b', '#7dffb0', '#e2fff0'],
  }).catch(() => {});
}

async function downloadFrom(option, url) {
  if (downloadPending || !pick.classList.contains('on')) return;
  if (!url) { nudge(option); return; }
  downloadPending = true;
  option.setAttribute('aria-disabled', 'true');
  // Keep the browser download in the original click's user activation.
  saveFile(url);
  await playDownloadSweep(option);
  option.classList.add('done');
  pickStatus.textContent = gmT('Download started');
  await new Promise(resolve => setTimeout(resolve, 650));
  downloadPending = false;
  await closePick();
  option.classList.remove('done');
  option.setAttribute('aria-disabled', 'false');
  pickStatus.textContent = '';
}
optDirect.addEventListener('click', () => void downloadFrom(optDirect, directDownloadUrl()));
const nudge = el => motion && el.animate([{ translate: '0' }, { translate: '-6px' }, { translate: '6px' }, { translate: '-3px' }, { translate: '0' }], { duration: 360 });
addEventListener('keydown', e => {
  if (!pick.classList.contains('on')) return;
  if (e.key === 'Escape') { e.preventDefault(); closePick(); return; }
  const f = [pickClose, ...pickItems()], i = f.indexOf(document.activeElement);
  if (e.key === 'Tab') { e.preventDefault(); f[(i + (e.shiftKey ? -1 : 1) + f.length) % f.length].focus(); return; }
  if (/^Arrow(Down|Up)$/.test(e.key)) { e.preventDefault(); const o = pickItems(), j = o.indexOf(document.activeElement); o[(j + (e.key === 'ArrowDown' ? 1 : -1) + o.length) % o.length].focus(); return; }
  if (/^(PageUp|PageDown|Home|End| |ArrowLeft|ArrowRight)$/.test(e.key) && !document.activeElement.matches('.opt,.pick-x')) e.preventDefault();
}, true);
selectDevice(device, true);
setTier(['year', 'month', 'lifetime'].find(id => tierOffer(id)) ?? 'year', false);
setPlan('premium', false);
new MutationObserver(syncCatalog).observe(catalogData, { attributeFilter: ['data-catalog'] });
addEventListener('resize', () => placeAll(true));
document.fonts?.ready.then(() => placeAll(true));

function preloadDeviceImages() {
  const preload = () => {
    for (const img of $$('#devStage img')) {
      if (img.loading === 'lazy') {
        img.fetchPriority = 'low';
        img.loading = 'eager';
      }
      void img.decode().catch(() => {});
    }
  };
  if ('requestIdleCallback' in window) requestIdleCallback(preload);
  else setTimeout(preload, 300);
}
if (document.readyState === 'complete') preloadDeviceImages();
else addEventListener('load', preloadDeviceImages, { once: true });

/* support: the coin shows the way to give (front: Donate, back: Crypto); the address appears with a Copy button */
const gtabs = $$('.gtab'), gpanes = $$('.gpane'), gind = $('#gind'), coind = $('#coind'), coinBs = $$('.coinb'), addrEl = $('#addr'), copyB = $('#copy'), addrBox = $('#addrBox'), copyT = $('#copyT');
const coinEl = $('#coin'), coinSpin = $('#coinSpin'), coinTilt = $('#coinTilt'), coinPupil = $('#coinPupil');
let coin = 'USDT', spinDeg = 0, copyTimer = 0;
function spinCoin(to, ms = 1200) {
  const from = spinDeg; spinDeg = to;
  coinSpin.style.transform = `rotateY(${to}deg)`;
  if (motion) coinSpin.animate([{ transform: `rotateY(${from}deg)` }, { transform: `rotateY(${to}deg)` }], { duration: ms, easing: 'cubic-bezier(.25,1.2,.35,1)' });
}
function sparks(n = 14) {
  if (!motion) return;
  const R = coinEl.offsetWidth;
  for (let k = 0; k < n; k++) {
    const s = document.createElement('i'); s.className = 'spark'; coinEl.appendChild(s);
    const a = k / n * Math.PI * 2 + Math.random() * .4, r = R * (.5 + Math.random() * .3);
    s.animate([{ transform: 'translate(0,0) scale(1)', opacity: 1 }, { transform: `translate(${Math.cos(a) * r}px,${Math.sin(a) * r}px) scale(0)`, opacity: 0 }], { duration: 800 + Math.random() * 600, easing: OUT }).onfinish = () => s.remove();
  }
}
function setCoin(c, animate) {
  coin = c;
  coinBs.forEach(b => { const on = b.dataset.c === c; b.classList.toggle('sel', on); b.setAttribute('aria-checked', on); b.tabIndex = on ? 0 : -1; });
  placeInd(coind, $('.coinb.sel'), !animate);
  const a = ADDR[c];
  clearTimeout(copyTimer); copyB.classList.remove('done'); addrBox.classList.remove('ok'); copyT.textContent = gmT('Copy');
  addrEl.textContent = a || gmT('Address coming soon'); addrEl.title = a || ''; addrEl.style.maxWidth = a ? `${Math.ceil(a.length / 2) + .5}ch` : ''; addrEl.classList.toggle('none', !a); copyB.disabled = !a;
  $('#net').textContent = NET[c];
  $('#note2').textContent = '';
  if (animate && motion) addrEl.animate([{ opacity: 0, translate: '0 8px' }, { opacity: 1, translate: '0 0' }], { duration: 520, easing: OUT });
}
function setGive(m, animate) {
  gtabs.forEach(b => { const on = b.dataset.g === m; b.setAttribute('aria-checked', on); b.tabIndex = on ? 0 : -1; });
  gpanes.forEach(p => p.classList.toggle('sel', p.dataset.g === m));
  placeInd(gind, $('.gtab[aria-checked=true]'), !animate);
  placeInd(coind, $('.coinb.sel'), true);
  $('#note2').textContent = '';
  const face = m === 'crypto' ? 180 : 0;
  spinCoin(spinDeg + (((face - spinDeg) % 360 + 360) % 360 || 360), animate ? 1200 : 0);
  if (animate && motion) $$('.gpane.sel > *').forEach((el, i) => el.animate([{ opacity: 0, translate: '0 12px' }, { opacity: 1, translate: '0 0' }], { duration: 650, delay: 80 + i * 70, easing: OUT, fill: 'backwards' }));
}
radio($('#gtabs'), gtabs, () => $('.gtab[aria-checked=true]'), b => setGive(b.dataset.g, true));
radio($('#coins'), coinBs, () => $('.coinb.sel'), b => setCoin(b.dataset.c, true));
coinEl.addEventListener('click', () => { spinCoin(spinDeg + 360, 1400); sparks(12); });
copyB.addEventListener('click', () => {
  const a = ADDR[coin]; if (!a) return;
  const done = () => {
    copyB.classList.add('done'); copyT.textContent = gmT('Copied'); addrBox.classList.add('ok'); $('#note2').textContent = '';
    spinCoin(spinDeg + 360, 1300); sparks(16);
    clearTimeout(copyTimer); copyTimer = setTimeout(() => { copyB.classList.remove('done'); copyT.textContent = gmT('Copy'); addrBox.classList.remove('ok'); }, 2000);
  };
  if (navigator.clipboard) navigator.clipboard.writeText(a).then(done, () => say($('#note2'), a));
  else say($('#note2'), a);
});
setCoin('USDT', false); setGive('fiat', false); spinDeg = 0; coinSpin.style.transform = '';
const placeGive = () => { placeInd(gind, $('.gtab[aria-checked=true]'), true); placeInd(coind, $('.coinb.sel'), true); };
addEventListener('resize', placeGive);
document.fonts?.ready.then(placeGive);

/* routines: a day on a dial; the hand moves on its own, and the pointer can take it */
const RT = [[9, 11.5, gmT('Math')], [14, 16, gmT('Code')], [20, 21.5, gmT('Reading')]]; 
const rtAct = $('#rtAct'), rtEl = $('#rt'), rtHand = $('#rtHand'), rtTime = $('#rtTime'), rtState = $('#rtState');
const polar = (r, a) => [(200 + r * Math.sin(a)).toFixed(1), (200 - r * Math.cos(a)).toFixed(1)];
const ARC = RT.map(([a, b]) => [((b - a) / 24 * 100 - 2).toFixed(2), (-(a / 24 * 100 + 1)).toFixed(2)]);
$('#rtBlocks').innerHTML = ARC.map(([len, off]) => `<circle class="blk" cx="200" cy="200" r="150" pathLength="100" stroke-dasharray="${len} 100" stroke-dashoffset="${off}"/>`).join('');
$('#rtTicks').innerHTML = [...Array(24).keys()].map(h => {
  const a = h / 24 * Math.PI * 2, m = h % 6 === 0, [x1, y1] = polar(m ? 170 : 173, a), [x2, y2] = polar(182, a);
  return `<line class="tk${m ? ' m' : ''}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"/>` + (m ? `<text class="lab" x="${polar(124, a)[0]}" y="${polar(124, a)[1]}">${String(h).padStart(2, '0')}</text>` : '');
}).join('');
const rtBlks = $$('.blk', rtEl);
let rtH = 7.6, rtLock = -2, rtScrub = null, rtStamp = '', rtTT = 0;
const rtIn = h => RT.findIndex(([a, b]) => h >= a && h < b);
function rtRender(h, force) {
  rtHand.style.transform = `rotate(${(h / 24 * 360).toFixed(2)}deg)`;
  const m = Math.floor(h * 60) % 1440, t = `${String(m / 60 | 0).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`;
  if (t !== rtStamp && (force || rtLock === -2 || performance.now() - rtTT > 33)) { rtStamp = t; rtTT = performance.now(); rtTime.textContent = t; }
  const k = rtIn(h);
  if (k !== rtLock) {
    const first = rtLock === -2; rtLock = k;
    rtAct.classList.toggle('locked', k >= 0);
    rtBlks.forEach((b, i) => b.classList.toggle('on', i === k));
    const txt = k >= 0 ? `Locked · ${RT[k][2]}` : 'Free';
    if (first) rtState.textContent = txt; else say(rtState, txt);
  }
}
function rtStep(dt) {
  if (rtScrub !== null) {
    let d = rtScrub - rtH; d -= Math.round(d / 24) * 24;   /* the short way round */
    rtH = (rtH + d * (1 - Math.exp(-12 * dt)) + 24) % 24;
  } else {
    rtH = (rtH + (rtIn(rtH) >= 0 ? .9 : (rtH >= 22.5 || rtH < 7 ? 6 : 3.2)) * dt) % 24;
  }
  rtRender(rtH);
}
const rtAng = e => { const r = rtEl.getBoundingClientRect(); return ((Math.atan2(e.clientX - r.left - r.width / 2, r.top + r.height / 2 - e.clientY) / (Math.PI * 2) + 1) % 1) * 24; };
rtEl.addEventListener('pointermove', e => { if (e.pointerType !== 'touch' || e.buttons) rtScrub = rtAng(e); });
rtEl.addEventListener('pointerdown', e => { rtScrub = rtAng(e); });
['pointerleave', 'pointercancel', 'pointerup'].forEach(t => rtEl.addEventListener(t, e => { if (t !== 'pointerup' || e.pointerType === 'touch') rtScrub = null; }));
rtRender(7.6);

/* big titles: the widest word must stay inside its column, even at the heaviest hover weight */
const bigTitles = $$('.big');
const fitCanvas = document.createElement('canvas').getContext('2d');
function fitBigTitles() {
  if (!fitCanvas) return;
  for (const title of bigTitles) {
    title.style.fontSize = '';
    const parent = title.parentElement;
    const pcs = getComputedStyle(parent);
    const avail = parent.clientWidth - parseFloat(pcs.paddingLeft) - parseFloat(pcs.paddingRight);
    const cs = getComputedStyle(title);
    const base = parseFloat(cs.fontSize);
    if (!(avail > 0) || !(base > 0)) continue;
    fitCanvas.font = `900 ${base}px ${cs.fontFamily}`;
    const text = title.querySelector('.s')?.textContent ?? title.textContent;
    const words = text.trim().toUpperCase().split(/\s+/);
    const widest = Math.max(...words.map(word => fitCanvas.measureText(word).width));
    const limit = avail * .98;
    if (widest > limit) title.style.fontSize = `${(base * limit / widest).toFixed(2)}px`;
  }
}

if (!motion) {
  $$('#protocols li').forEach(li => li.classList.add('on'));
  $('#meter').textContent = '100%'; $('#barFill').style.width = '100%';
  rtRender(9.7, true);
  fitBigTitles();
  document.fonts?.ready.then(fitBigTitles);
  addEventListener('resize', fitBigTitles);
  $('#goGet').addEventListener('click', e => { e.preventDefault(); $('#get').scrollIntoView(); });
  sectionFromHash()?.scrollIntoView();
  addEventListener('hashchange', () => sectionFromHash()?.scrollIntoView());
  return;
}

const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
history.scrollRestoration = 'manual';
const acts = $$('.act');
const LAST = acts.length - 1;
const FIRST_DARK = acts.findIndex(a => a.dataset.w === 'black');
const FIRST_EMBER = acts.findIndex(a => a.dataset.w === 'ember');
const DEV = acts.findIndex(a => a.id === 'get');
const track = $('#track');
const view = { w: innerWidth, h: innerHeight, unit: innerHeight * 1.05, max: 0 };

/* split the big words that react to the pointer, then give every .f a blurred twin */
$$('[data-prox] .f').forEach(el => {
  const text = el.textContent;
  el.parentElement.setAttribute('aria-label', text);
  el.innerHTML = text.split(' ').map(w => `<span class="w" aria-hidden="true">${[...w].map(c => `<span class="c">${c}</span>`).join('')}</span>`).join(' ');
});
$$('.f').forEach(el => {
  const s = document.createElement('span'); s.className = 's';
  s.append(...el.childNodes);
  const g = document.createElement('span'); g.className = 'g'; g.setAttribute('aria-hidden', 'true'); g.textContent = s.textContent;
  el.append(s, g);
});
const actData = acts.map(el => ({
  el, f: $$('.f', el).map(f => [f.firstChild, f.lastChild]),
  chars: el.querySelector('[data-prox]') ? $$('.c', el) : [], rects: null, on: false
}));

const mouse = { x: view.w / 2, y: view.h / 2, sx: view.w / 2, sy: view.h / 2, rx: view.w / 2, ry: view.h / 2, moved: -1e9, hot: false };
const onPointer = e => { mouse.x = e.clientX; mouse.y = e.clientY; mouse.moved = performance.now(); };
addEventListener('pointermove', onPointer, { passive: true });
addEventListener('pointerdown', onPointer, { passive: true });
document.addEventListener('pointerover', e => { mouse.hot = !!e.target.closest('.btn,.pop,.protocols li,.chart li,.pcard,.chip,.coinb,.gtab,.copybtn,.tab,.linkbtn,.coin,.rt,.feats li'); }, { passive: true });

/* ───────── WebGL: one canvas paints the worlds, the aperture and the particles ───────── */
if (fine) $$('.btn').forEach(b => {   /* buttons lean towards the pointer */
  let r;
  b.addEventListener('pointerenter', () => { r = b.getBoundingClientRect(); });
  b.addEventListener('pointermove', e => { if (!r) return; b.style.setProperty('--mx', `${((e.clientX - r.left) / r.width - .5) * 10}px`); b.style.setProperty('--my', `${((e.clientY - r.top) / r.height - .5) * 8}px`); });
  b.addEventListener('pointerleave', () => { r = null; b.style.removeProperty('--mx'); b.style.removeProperty('--my'); });
});
const canvas = $('#gl');
const gl = canvas.getContext('webgl', { antialias: false, alpha: false, depth: false, stencil: false, powerPreference: 'default' });
const small = Math.min(view.w, view.h) < 700;
const COUNT = small ? 7000 : 16000;
let drawCount = COUNT;
let dpr = Math.min(devicePixelRatio || 1, 1.5);

const BG_VS = `attribute vec2 q; void main(){ gl_Position=vec4(q,0.,1.); }`;
const BG_FS = `
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
uniform vec2 uRes;
uniform float uR1,uR2,uOpen,uGlow;
float disc(float d,float r){ return r<=0.?0.:1.-smoothstep(r-1.,r+1.,d); }
void main(){
  vec2 c=gl_FragCoord.xy-uRes*.5;
  float d=length(c), m=min(uRes.x,uRes.y), far=length(uRes)*.5;
  vec3 paper=vec3(.9098,.9098,.9333), black=vec3(.0392);
  vec3 col=paper;
  float k1=disc(d,uR1), k2=disc(d,uR2);
  if(k1>0.){
    float g=exp(-pow(d/(m*.42),2.))*uGlow;
    col=mix(col,black+vec3(.83,.27,.10)*g*.24,k1);
  }
  if(k2>0.){
    vec3 ember=mix(vec3(.52,.15,.045),vec3(.075,.022,.012),smoothstep(.02,.92,d/far));
    col=mix(col,ember,k2);
  }
  col=mix(black,col,disc(d,uOpen));
  col+=(fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453)-.5)/255.*step(.5,k1);
  gl_FragColor=vec4(col,1.);
}`;

const VS = `
precision highp float;
attribute vec4 a;
uniform vec2 uRes,uMouse;
uniform float uTime,uP,uDpr,uOpen,uAp1,uAp2,uPush;
varying vec4 vCol;
const float TAU=6.28318530718;
float h(float n){return fract(sin(n*91.3458)*47453.5453);}
vec2 dir(float x){return vec2(cos(x),sin(x));}

vec3 state(int s,float R){
  float t=uTime;
  if(s==0){ /* drifting noise */
    vec2 p=(a.xy-.5)*uRes*1.12;
    p+=vec2(sin(t*.31*(a.z+.5)+a.w*40.),cos(t*.27*(a.w+.5)+a.z*40.))*R*.055;
    return vec3(p,.18+.55*smoothstep(.05,.62,length(p/uRes)));
  }
  if(s==1){ /* jitter */
    vec2 p=(a.yx-.5)*uRes*1.1;
    float k=floor(t*9.+a.z*9.);
    p+=(vec2(h(k+a.x*71.),h(k+a.y*53.))-.5)*R*.04;
    p+=vec2(sin(t*1.3+a.w*60.),cos(t*1.1+a.z*60.))*R*.03;
    return vec3(p,.08+.8*smoothstep(.12,.5,length(p/uRes)));
  }
  if(s==2){ /* too many windows */
    float id=floor(a.z*16.);
    vec2 c=dir(id/16.*TAU+h(id)*.25)*uRes*(.40+.07*mod(id,2.));
    c+=vec2(sin(t*.4+id),cos(t*.33+id*2.))*R*.015;
    vec2 sz=vec2(.17,.11)*R*(.6+.7*h(id+3.));
    float q=a.x*4., f=fract(q); vec2 r;
    if(q<1.) r=vec2(f-.5,.5);
    else if(q<2.) r=vec2(.5,.5-f);
    else if(q<3.) r=vec2(.5-f,-.5);
    else r=vec2(-.5,f-.5);
    if(a.y<.18) r=vec2(a.x-.5,.3);
    return vec3(c+r*sz,.7);
  }
  if(s==3){ /* one ring around the clock */
    float ang=a.x*TAU+t*.045*(1.+a.z*.4);
    float k=a.y-.5;
    float rad=min(uRes.x*.49,uRes.y*.46)*(1.+k*k*k*.9+sin(ang*3.+t*.7)*.006);
    return vec3(dir(ang)*rad,.8-abs(k)*.9);
  }
  if(s==4){ /* silence */
    float layer=floor(a.y*5.);
    float x=(a.x-.5)*uRes.x*1.1;
    float y=-uRes.y*.39-layer*R*.02+sin(x*.007+t*.55+layer*.8)*R*.014*(1.+layer*.25);
    return vec3(x,y,.6-layer*.1);
  }
  if(s==5){ /* shield: the noise cannot get in */
    float ang=a.x*TAU+t*.03*(a.z-.5);
    float rim=length(uRes*vec2(.36,.40));
    float rr=rim+fract(a.y*a.y-t*.05*(a.z+.3))*R*.55;
    float edge=1.-smoothstep(0.,R*.05,rr-rim);
    return vec3(dir(ang)*rr*vec2(1.,.92),.22+edge*.7);
  }
  if(s==6){ /* routines: a week of hours; booked cells hold still, a scan line passes over them */
    float cx=floor(a.x*24.), cy=floor(a.y*7.);
    float gw=uRes.x*1.02, gh=uRes.y*.86;
    vec2 c=vec2((cx+.5)/24.-.5,(cy+.5)/7.-.5)*vec2(gw,gh);
    vec2 o=(vec2(fract(a.x*24.),fract(a.y*7.))-.5)*min(gw/24.,gh/7.)*.3;
    float bk=step(.66,h(cx*7.31+cy*13.7+2.));
    float near=1.-smoothstep(0.,2.4,abs(cx+.5-fract(t*.06)*24.));
    o+=(1.-bk)*vec2(sin(t*.9+a.w*50.),cos(t*.8+a.z*50.))*R*.012;
    return vec3(c+o,.03+bk*(.1+.4*near)+(1.-bk)*near*.07);
  }
  if(s==7){ /* rhythm */
    float x=(a.x-.5)*uRes.x*1.1;
    float y=(a.y-.5)*uRes.y*1.05;
    y+=sin(x*.006+t*.5+floor(a.y*14.))*R*.02;
    y=floor(y/(R*.09))*R*.09+sin(x*.006+t*.6+floor(a.y*14.))*R*.025;
    return vec3(x,y,.16*step(.5,a.z));
  }
  if(s==8){ /* gold dust */
    float x=(a.x-.5)*uRes.x*1.05+sin(t*.4+a.w*30.)*R*.03;
    float y=(fract(a.y+t*.018*(.4+a.z))-.5)*uRes.y*1.1;
    return vec3(x,y,step(.72,a.w)*(.25+.6*a.z));
  }
  /* entry tunnel */
  float k=floor(a.y*13.)/13.;
  float z=fract(k+t*.065);
  float rad=max(uRes.x,uRes.y)*(.2+.6*z*z*z);
  return vec3(dir(a.x*TAU+k*2.4+t*.05)*rad,smoothstep(0.,.35,z)*(1.-smoothstep(.86,1.,z))*.6);
}

void main(){
  float R=min(uRes.x,uRes.y);
  float i=floor(uP), f=fract(uP);
  float m=smoothstep(0.,1.,clamp((f-.16-a.w*.26)/.44,0.,1.));
  vec3 s=m<1.?state(int(i),R):vec3(0.);
  if(m>0.) s=m<1.?mix(s,state(int(i)+1,R),m):state(int(i)+1,R);
  vec2 p=s.xy;
  p+=vec2(-p.y,p.x)*sin(m*3.14159)*.18*(a.z-.3);
  vec2 d=p-uMouse; float len=length(d)+.001;
  p+=d/len*max(0.,R*.2-len)*.75*uPush;
  float dist=length(p);
  float dark=step(dist,uAp1), deep=step(dist,uAp2);
  float alarm=step(a.w,.055)*(1.-dark);
  vec3 col=mix(vec3(.04),vec3(1.,.14,.28),alarm);
  col=mix(col,vec3(.86,.855,.84),dark);
  col=mix(col,vec3(.83,.27,.10),dark*step(a.z,.28));
  col=mix(col,vec3(.79,.64,.35),dark*step(7.5,uP)*(1.-deep)*step(a.z,.75));
  col=mix(col,vec3(1.,.72,.55),deep);
  float size=1.1+a.z*a.z*a.z*3.2+alarm*2.2;
  vCol=vec4(col,s.z*step(dist,uOpen));
  gl_PointSize=size*uDpr;
  gl_Position=vec4(p/(uRes*.5),0.,1.);
}`;

const FS = `
precision mediump float;
varying vec4 vCol;
void main(){
  float d=length(gl_PointCoord-.5);
  gl_FragColor=vec4(vCol.rgb,smoothstep(.5,.32,d)*vCol.a);
}`;

let bg = null, fx = null;
function program(vs, fs, names) {
  const p = gl.createProgram();
  for (const [type, src] of [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]]) {
    const s = gl.createShader(type);
    gl.shaderSource(s, src); gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s));
    gl.attachShader(p, s);
  }
  gl.bindAttribLocation(p, 0, vs === BG_VS ? 'q' : 'a');
  gl.linkProgram(p);
  const u = {};
  names.forEach(n => u[n] = gl.getUniformLocation(p, n));
  return { p, u };
}
function initGL() {
  if (!gl) return;
  bg = program(BG_VS, BG_FS, ['uRes', 'uR1', 'uR2', 'uOpen', 'uGlow']);
  bg.buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, bg.buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  fx = program(VS, FS, ['uRes', 'uMouse', 'uTime', 'uP', 'uDpr', 'uOpen', 'uAp1', 'uAp2', 'uPush']);
  const data = new Float32Array(COUNT * 4);
  for (let i = 0; i < data.length; i++) data[i] = Math.random();
  fx.buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, fx.buf);
  gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);
  gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
}
function fallback() { bg = fx = null; canvas.style.display = 'none'; }
try { initGL(); if (!gl) fallback(); } catch (e) { console.warn(e); fallback(); }
canvas.addEventListener('webglcontextlost', e => { e.preventDefault(); bg = fx = null; });
canvas.addEventListener('webglcontextrestored', () => { try { initGL(); resize(true); } catch { fallback(); } });

/* ───────── notifications: swipe one and it bursts ───────── */
const pingsBox = $('#pings');
const spots = small
  ? [[16,13],[82,17],[90,34],[11,75],[84,79],[30,90],[63,10]]
  : [[12,22],[24,68],[18,45],[31,13],[78,17],[88,40],[72,74],[84,65],[10,82],[66,9],[37,87],[92,86],[6,56],[70,31]];
const LABELS = [gmT('New notification'), gmT('3 new messages'), gmT('@you was mentioned'), gmT('Sale ends today'), gmT('Someone liked your photo'), gmT('New episode available'), gmT('Reminder: call back'), gmT('Breaking news')];
let pingsOn = false;
const pings = spots.map(([x, y], i) => {
  const el = document.createElement('div');
  el.className = x > 55 ? 'ping l' : 'ping';
  el.style.cssText = `left:${x}%;top:${y}%;--s:${30 + (i * 17) % 28}px;--del:${((i * .73) % 2.6).toFixed(2)}s`;
  const lab = i % 2 === 0 ? LABELS[(i / 2 | 0) % LABELS.length] : '';
  el.innerHTML = `<div class="pop"><i>${1 + (i * 7) % 9}</i>${lab ? `<span class="lbl">${lab}</span>` : ''}</div>`;
  pingsBox.appendChild(el);
  const pop = el.firstChild, badge = pop.firstChild, tag = pop.querySelector('.lbl');
  const o = { el, pop, dead: false, n: 1 + (i * 7) % 9, depth: .4 + ((i * 5) % 10) / 10 };
  const burst = () => {
    if (o.dead || !pingsOn) return;
    o.dead = true;
    pop.style.pointerEvents = 'none';
    badge.style.visibility = 'hidden';
    if (tag) tag.style.visibility = 'hidden';
    for (let k = 0; k < 7; k++) {
      const s = document.createElement('span'); s.className = 'shard'; el.appendChild(s);
      const a = k / 7 * Math.PI * 2 + Math.random(), r = 36 + Math.random() * 30;
      s.animate([{ transform: 'none' }, { transform: `translate(${Math.cos(a) * r}px,${Math.sin(a) * r}px) scale(0)` }], { duration: 700, easing: OUT }).onfinish = () => s.remove();
    }
    setTimeout(() => {
      o.n = Math.min(99, o.n + 1 + (Math.random() * 4 | 0));
      badge.textContent = o.n; badge.style.visibility = ''; if (tag) tag.style.visibility = ''; pop.style.pointerEvents = ''; o.dead = false;
      if (pingsOn) pop.animate([{ transform: 'scale(0)' }, { transform: 'scale(1)' }], { duration: 600, easing: SPRING });
    }, 3500 + Math.random() * 3000);
  };
  pop.addEventListener('pointerenter', burst);
  pop.addEventListener('pointerdown', burst);
  return o;
});
function togglePings(on) {
  if (on === pingsOn) return;
  pingsOn = on;
  pingsBox.classList.toggle('off', !on);
  pings.forEach((o, i) => {
    const from = getComputedStyle(o.pop).transform;
    o.pop.getAnimations().forEach(a => a.cancel());
    if (on) o.el.style.visibility = 'visible';
    const an = o.pop.animate([{ transform: from }, { transform: `scale(${on ? 1 : 0})` }], { duration: on ? 700 : 300, delay: on ? i * 80 : i * 12, easing: on ? SPRING : 'ease-in', fill: 'both' });
    if (!on) an.onfinish = () => { if (!pingsOn) o.el.style.visibility = 'hidden'; };
  });
}

/* ───────── sizes (all layout reads happen here, not in the frame loop) ───────── */
const heroWrap = $('#heroWrap'), lens = $('#lens'), lensIn = $('#lensIn');
let hero = { x: 0, y: 0, w: 1, h: 1, R: 100 };
function measureHero() {
  const w = heroWrap.offsetWidth, h = heroWrap.offsetHeight;
  const R = Math.round(Math.min(view.w, view.h) * .35);
  hero = { x: (view.w - w) / 2, y: heroWrap.offsetTop, w, h, R };
  lens.style.width = lens.style.height = `${R * 2}px`;
  lensIn.style.width = `${w}px`;
}
function resize(force) {
  const w = innerWidth, h = innerHeight;
  const widthChanged = w !== view.w;
  view.w = w; view.h = h;
  if (force === true || widthChanged || fine) {   /* the phone address bar must not jerk the scroll */
    view.unit = h * 1.05;
    track.style.height = `${view.unit * LAST + h}px`;
  }
  view.max = Math.hypot(w, h) / 2 + 4;
  canvas.width = Math.round(w * dpr);
  canvas.height = Math.round(h * dpr);
  gl?.viewport(0, 0, canvas.width, canvas.height);
  actData.forEach(a => a.rects = null);
  lastP = -1;
  measureHero();
  fitBigTitles();
}
let resizeQueued = 0, resizePending = false;
addEventListener('resize', () => {
  cancelAnimationFrame(resizeQueued);
  resizeQueued = requestAnimationFrame(() => {
    resizePending = pickOpen;
    if (!resizePending) resize();
  });
});

/* ───────── smooth scroll with a gentle snap ───────── */
let snapTimer = 0, travelTimer = 0, touching = false, travelling = false;
if (window.Lenis) lenis = new window.Lenis({
  lerp: .09,
  wheelMultiplier: .9,
  // The scene pager owns touch input, including the release that starts its animation.
  virtualScroll: ({ event }) => !event.type.startsWith('touch') || !root.classList.contains('touch-paging') || pickOpen,
});
const easeOut = t => 1 - Math.pow(1 - t, 4);
const easeTravel = t => t < .5 ? 8 * t * t * t * t : 1 - Math.pow(-2 * t + 2, 4) / 2;
const viewportZoomed = () => (window.visualViewport?.scale ?? 1) > 1.01;
function endTravel() {
  clearTimeout(travelTimer);
  travelling = false;
}
const goTo = (y, duration, easing) => lenis ? lenis.scrollTo(y, { duration, easing, onComplete: endTravel }) : scrollTo({ top: y, behavior: 'smooth' });
function scheduleSnap() {
  clearTimeout(snapTimer);
  if (touching || travelling || pickOpen || viewportZoomed()) return;
  snapTimer = setTimeout(() => {
    if (touching || travelling || pickOpen || viewportZoomed()) return;
    const y = scrollY, target = Math.round(y / view.unit) * view.unit;
    if (Math.abs(target - y) > 3) goTo(target, .9, easeOut);
  }, 240);
}
addEventListener('scroll', scheduleSnap, { passive: true });
addEventListener('touchstart', () => {
  touching = true;
  clearTimeout(snapTimer);
  if (!root.classList.contains('touch-paging')) endTravel();
}, { passive: true });
function endTouch(event) {
  touching = event.touches.length > 0;
  scheduleSnap();
}
addEventListener('touchend', endTouch, { passive: true });
addEventListener('touchcancel', endTouch, { passive: true });
addEventListener('wheel', endTravel, { passive: true });
function travel(i, duration = 1.8, easing = easeTravel) {
  travelling = true;
  clearTimeout(snapTimer);
  clearTimeout(travelTimer);
  travelTimer = setTimeout(endTravel, (duration + .6) * 1000);
  goTo(i * view.unit, duration, easing);
}

if (navigator.maxTouchPoints && 'PointerEvent' in window && CSS.supports('touch-action', 'pan-x pinch-zoom')) {
  let swipe = null;
  let dragFrame = 0;
  let suppressClickUntil = 0;

  const scrollImmediately = y => lenis ? lenis.scrollTo(y, { immediate: true }) : scrollTo(0, y);

  function cancelSwipe() {
    const active = swipe;
    swipe = null;
    cancelAnimationFrame(dragFrame);
    dragFrame = 0;
    if (active && active.origin !== null) scrollImmediately(active.origin * view.unit);
  }

  function syncTouchPaging() {
    const zoomed = viewportZoomed();
    const wasPaging = root.classList.contains('touch-paging');
    root.classList.toggle('touch-paging', !zoomed);
    if (zoomed) cancelSwipe();
    else if (!wasPaging) scheduleSnap();
  }
  window.visualViewport?.addEventListener('resize', syncTouchPaging);
  syncTouchPaging();

  addEventListener('pointerdown', event => {
    if (event.isPrimary) suppressClickUntil = 0;
    if (event.pointerType !== 'touch' || pickOpen || !root.classList.contains('touch-paging')) return;
    if (!event.isPrimary) { cancelSwipe(); return; }
    swipe = {
      id: event.pointerId, x: event.clientX, y: event.clientY,
      origin: null, progress: 0, offset: 0, speed: 0, lastMove: event.timeStamp,
    };
  }, { passive: true });

  addEventListener('pointermove', event => {
    if (!swipe || event.pointerId !== swipe.id) return;
    const dy = swipe.y - event.clientY;
    const dx = event.clientX - swipe.x;
    if (swipe.origin === null) {
      if (Math.max(Math.abs(dx), Math.abs(dy)) < 10) return;
      if (Math.abs(dy) <= Math.abs(dx)) { cancelSwipe(); return; }

      endTravel();
      clearTimeout(snapTimer);
      if (lenis) { lenis.stop(); lenis.start(); }
      else scrollTo(0, scrollY);
      swipe.progress = clamp(scrollY / view.unit, 0, LAST);
      swipe.origin = Math.round(swipe.progress);
    }

    rtScrub = null;
    swipe.speed = (dy - swipe.offset) / Math.max(1, event.timeStamp - swipe.lastMove);
    swipe.offset = dy;
    swipe.lastMove = event.timeStamp;
    if (!dragFrame) dragFrame = requestAnimationFrame(() => {
      dragFrame = 0;
      if (!swipe) return;
      const progress = clamp(swipe.progress + swipe.offset / view.unit, Math.max(0, swipe.origin - 1), Math.min(LAST, swipe.origin + 1));
      scrollImmediately(progress * view.unit);
    });
  }, { passive: true });

  addEventListener('pointerup', event => {
    if (!swipe || event.pointerId !== swipe.id) return;
    const { origin, offset, speed, lastMove } = swipe;
    swipe = null;
    cancelAnimationFrame(dragFrame);
    dragFrame = 0;
    if (origin === null) return;

    suppressClickUntil = performance.now() + 400;
    const distance = Math.abs(offset);
    const flick = distance >= 28 && Math.abs(speed) >= .45 && Math.sign(speed) === Math.sign(offset) && event.timeStamp - lastMove < 120;
    const step = flick || distance >= Math.min(96, view.unit * .13) ? Math.sign(offset) : 0;
    const next = clamp(origin + step, 0, LAST);
    const remaining = Math.abs(next - scrollY / view.unit);
    travel(next, clamp(.22 + remaining * .3, .25, .48), easeOut);
  }, { passive: true });

  addEventListener('pointercancel', event => {
    if (event.pointerId === swipe?.id) cancelSwipe();
  }, { passive: true });
  addEventListener('click', event => {
    if (!event.detail || performance.now() >= suppressClickUntil) return;
    event.preventDefault();
    event.stopImmediatePropagation();
  }, { capture: true });
}
$('#goGet').addEventListener('click', e => { e.preventDefault(); travel(DEV); });
addEventListener('hashchange', () => {
  const index = acts.indexOf(sectionFromHash());
  if (index >= 0) travel(index);
});
$('#stage').addEventListener('focusin', e => {
  const act = e.target.closest('.act');
  if (act && e.target.matches(':focus-visible')) { const i = acts.indexOf(act); if (Math.abs(scrollY / view.unit - i) > .3) travel(i); }
});

/* ───────── what happens when a screen arrives ───────── */
const timers = [];
const later = (fn, ms) => timers.push(setTimeout(fn, ms));
function count(ms, step) {
  const t0 = performance.now();
  const run = now => { const k = clamp((now - t0) / ms); step(1 - Math.pow(1 - k, 4)); if (k < 1) requestAnimationFrame(run); };
  requestAnimationFrame(run);
}
const rise = (els, gap = 45, delay = 0) => els.forEach((el, i) => el.animate(
  [{ opacity: 0, transform: 'translateY(48%) rotate(6deg) scaleY(1.3)' }, { opacity: 1, transform: 'none' }],
  { duration: 1000, delay: delay + i * gap, easing: OUT, fill: 'backwards' }));
const slide = (els, gap = 70, delay = 150) => els.forEach((el, i) => el.animate(
  [{ opacity: 0, translate: '0 28px' }, { opacity: 1, translate: '0 0' }],
  { duration: 900, delay: delay + i * gap, easing: OUT, fill: 'backwards' }));

const PAIRS = [[gmT('Math'), gmT('Rain')], [gmT('Writing'), gmT('Brown noise')], [gmT('Code'), gmT('Binaural')], [gmT('Reading'), gmT('Silence')]]; 
const BLOCKS = [['yt', 'YouTube', gmT('Android app'), 0], ['yt', 'youtube.com', gmT('Chrome · Windows'), 1], ['ig', 'Instagram', gmT('Android app'), 0], ['tt', 'tiktok.com', gmT('Chrome · Android'), 1], ['ig', 'instagram.com', gmT('Brave · Android'), 1]]
  .map(([icon, ...details]) => [`/landing/img/${icon}.webp`, ...details]);
['yt', 'ig', 'tt'].forEach(n => { new Image().src = `/landing/img/${n}.webp`; });
const ico = $('#appIco'), bName = $('#bName'), bWhere = $('#bWhere');
let bi = 0, clockT0 = 0;
function showBlock(i, anim) {
  const [src, name, where, site] = BLOCKS[i];
  ico.src = src; bName.textContent = name; bWhere.textContent = where; bName.classList.toggle('site', !!site);
  if (!anim) return;
  ico.animate([{ opacity: 0, scale: .55, rotate: '-10deg' }, { opacity: 1, scale: 1, rotate: '0deg' }], { duration: 700, easing: SPRING });
  $$('.who span').forEach((s, k) => s.animate([{ opacity: 0, translate: '0 8px' }, { opacity: 1, translate: '0 0' }], { duration: 600, delay: 80 + k * 80, easing: OUT, fill: 'backwards' }));
}
function cycleBlock() { later(() => { bi = (bi + 1) % BLOCKS.length; showBlock(bi, true); cycleBlock(); }, 2400); }
function enter(i) {
  timers.splice(0).forEach(clearTimeout);
  const act = acts[i];
  const chars = actData[i].chars;
  if (chars.length) rise(chars);
  const num = $('[data-count]', act);
  if (num) { const s = num.firstChild, g = num.lastChild, to = +num.dataset.count; count(1400, k => s.textContent = g.textContent = Math.round(to * k)); }
  if (i > 0) slide($$('.lead,.protocols li,.feats li,.tags,.chips,.pcards,.panel,.go,.gv,.rt-devs', act));
  if (act.id === 'supportAct') coinEl.animate([{ opacity: 0, translate: '0 -34%', rotate: '-14deg', scale: .8 }, { opacity: 1, translate: '0 0', rotate: '0deg', scale: 1 }], { duration: 1500, delay: 150, easing: 'cubic-bezier(.3,1.5,.4,1)', fill: 'backwards' });
  if (act.id === 'rtAct') {
    rtH = 7.6; rtScrub = null; rtLock = -2;
    rtEl.animate([{ opacity: 0, scale: .84, rotate: '-30deg' }, { opacity: 1, scale: 1, rotate: '0deg' }], { duration: 1300, delay: 120, easing: OUT, fill: 'backwards' });
    rtBlks.forEach((b, k) => b.animate([{ strokeDasharray: '0 100' }, { strokeDasharray: `${ARC[k][0]} 100` }], { duration: 1000, delay: 500 + k * 220, easing: OUT, fill: 'backwards' }));
  }
  if (act.id === 'clockAct') clockT0 = performance.now() - 7000;
  if (act.id === 'protoAct') {
    const rows = $$('#protocols li'), gains = [5, 15, 25, 35];
    let total = 20;
    const set = v => { $('#meter').textContent = `${v}%`; $('#barFill').style.width = `${v}%`; };
    rows.forEach(r => r.classList.remove('on')); set(20);
    rows.forEach((r, k) => later(() => { r.classList.add('on'); total += gains[k]; set(total); }, 700 + k * 480));
  }
  if (act.id === 'blockAct') {
    bi = 0; showBlock(0, true); cycleBlock();
  }
  if (act.id === 'get') {
    placeAll(true);
    panels[shown].animate([{ transform: 'translate(0,10%) scale(.85) rotate(4deg)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 1100, delay: 200, easing: 'cubic-bezier(.2,1.15,.3,1)', fill: 'backwards' });
  }
  if (act.id === 'statAct') weekChart.enter();
  if (act.id === 'lvlAct') $('#trophy').animate([{ opacity: 0, scale: .6, rotate: '-9deg' }, { opacity: 1, scale: 1, rotate: '0deg' }], { duration: 1200, easing: OUT });
}

/* ───────── cursor, eye blink ───────── */
const cur = $('.cur'), curDot = $('.cur-dot');
let curScale = 1;
const pupils = $$('.pupil'), eyes = $$('.eye');
let sacX = 0, sacY = 0, nextSac = 0;
(function blink() {
  setTimeout(() => {
    if (current === 0) eyes.forEach(e => e.animate([{ transform: 'none' }, { transform: 'scaleY(.08)' }, { transform: 'none' }], { duration: 190, easing: 'ease-in-out' }));
    blink();
  }, 2400 + Math.random() * 3000);
})();

/* ───────── main loop: one number, p, drives everything ───────── */
const arc = $('#arc'), dot = $('#dot');
const mm = $('#mm'), ss = $('#ss'), task = $('#task'), sound = $('#sound'), trophy = $('#trophy');
let born = performance.now();
let current = -1, lastP = -1, prev = born, time = 0, shownClock = -1, pair = 0;
let coinRX = 0, coinRY = 0;
let frames = 0, spent = 0, eyeX = 0, eyeY = 0, r1 = 0, r2 = 0, darkWorld = false, proxAt = 0;

function layoutActs(p) {
  actData.forEach((d, i) => {
    const off = p - i;
    const a = 1 - smooth(.2, .56, Math.abs(off));
    const on = a > .002;
    if (!on) {
      if (d.on || lastP < 0) { d.el.style.visibility = i === 0 || i === LAST ? 'visible' : 'hidden'; d.el.style.opacity = 0; d.el.style.willChange = ''; d.el.classList.add('away'); }
      d.on = false; return;
    }
    // Reserve the chart's full height as soon as the section begins to fade in.
    if (d.el.id === 'statAct') weekChart ??= createWeekChart();
    d.on = true;
    const moving = a < .999 || Math.abs(off) > .002;
    d.el.style.visibility = 'visible';
    d.el.style.opacity = a.toFixed(3);
    d.el.style.willChange = moving ? 'transform, opacity' : '';
    d.el.style.transform = moving ? `scale(${(1 + off * (off > 0 ? .55 : .3)).toFixed(4)})` : '';
    const blur = clamp((1 - a) * 1.6);
    d.f.forEach(([s, g]) => { s.style.opacity = (1 - blur).toFixed(3); g.style.opacity = blur.toFixed(3); });
    d.el.classList.toggle('away', a < .6);
    d.rects = null;
  });
  r1 = Math.pow(smooth(FIRST_DARK - .72, FIRST_DARK - .14, p), 1.6) * view.max;
  r2 = Math.pow(smooth(FIRST_EMBER - .72, FIRST_EMBER - .14, p), 1.6) * view.max;
  const isDark = r1 > view.max * .75;
  if (isDark !== darkWorld) { darkWorld = isDark; root.classList.toggle('dark-world', isDark); }
  arc.style.strokeDashoffset = 106.8 * (1 - p / LAST);
  dot.setAttribute('r', (2 + 5 * p / LAST).toFixed(2));
  if (!bg) document.body.style.background = r2 > view.max * .5 ? '#4a1507' : r1 > view.max * .5 ? '#0a0a0a' : '#e8e8ee';
}

/* The particle world. */
let lastDraw;
function drawGL(p, opening, idle) {
  if (!(bg && fx)) return;
  const open = (opening < .5 ? 8 * opening ** 4 : 1 - Math.pow(-2 * opening + 2, 4) / 2) * view.max;
  const glow = Math.max(1 - Math.abs(p - FIRST_DARK), (1 - Math.abs(p - FIRST_DARK - 2)) * .8, 0);

  gl.disable(gl.BLEND);
  const flat = opening >= 1 && r2 <= 0 && glow <= 0 && (r1 <= 0 || r1 >= view.max);
  if (flat) {   /* a plain world needs no per-pixel shader: just clear */
    if (r1 > 0) gl.clearColor(.0392, .0392, .0392, 1); else gl.clearColor(.9098, .9098, .9333, 1);
    gl.clear(gl.COLOR_BUFFER_BIT);
  } else {
    gl.useProgram(bg.p);
    gl.bindBuffer(gl.ARRAY_BUFFER, bg.buf);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    gl.uniform2f(bg.u.uRes, canvas.width, canvas.height);
    gl.uniform1f(bg.u.uR1, r1 * dpr);
    gl.uniform1f(bg.u.uR2, r2 * dpr);
    gl.uniform1f(bg.u.uOpen, opening < 1 ? Math.max(open, 6) * dpr : 1e4);
    gl.uniform1f(bg.u.uGlow, glow * (1 + Math.sin(time * 1.6) * .12));
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }

  gl.enable(gl.BLEND);
  gl.useProgram(fx.p);
  gl.bindBuffer(gl.ARRAY_BUFFER, fx.buf);
  gl.vertexAttribPointer(0, 4, gl.FLOAT, false, 0, 0);
  const u = fx.u;
  gl.uniform2f(u.uRes, view.w, view.h);
  gl.uniform2f(u.uMouse, mouse.sx - view.w / 2, view.h / 2 - mouse.sy);
  gl.uniform1f(u.uPush, p < 2.5 && !idle ? 1 : 0);
  gl.uniform1f(u.uTime, time);
  gl.uniform1f(u.uP, Math.min(p, LAST - .0001));
  gl.uniform1f(u.uDpr, dpr);
  gl.uniform1f(u.uOpen, opening < 1 ? open : 1e4);
  gl.uniform1f(u.uAp1, r1);
  gl.uniform1f(u.uAp2, r2);
  gl.drawArrays(gl.POINTS, 0, drawCount);
}
// The sweep samples the last frozen frame after WebGL has presented it.
canvas.glassBeforePaint = () => { if (lastDraw) drawGL(...lastDraw); };

function frame(now) {
  requestAnimationFrame(frame);
  const raw = now - prev; prev = now;
  if (pickOpen) {
    born += raw;
    return;
  }
  if (resizePending) {
    resizePending = false;
    resize();
  }
  lenis?.raf(now);
  const dt = Math.min(raw / 1000, .05);
  time += dt;
  const p = clamp(scrollY / view.unit, 0, LAST);
  const idle = now - mouse.moved > (fine ? 3500 : 900);

  mouse.sx = damp(mouse.sx, mouse.x, 9, dt); mouse.sy = damp(mouse.sy, mouse.y, 9, dt);

  if (Math.abs(p - lastP) > .0004 || lastP < 0) { layoutActs(p); lastP = p; }
  const near = Math.round(p);
  if (near !== current && Math.abs(p - near) < .42) { current = near; enter(near); }

  /* hero lens and eye: transforms only */
  const opening = clamp((now - born - 150) / 1300);
  if (p < .7) {
    let lx = mouse.sx, ly = mouse.sy;
    if (idle) {
      lx = view.w / 2 + Math.sin(time * .7) * hero.w * .3;
      ly = hero.y + hero.h / 2 + Math.sin(time * 1.1) * hero.h * .22;
      mouse.sx = lx; mouse.sy = ly;
    }
    const grow = clamp((now - born - 900) / 1100);
    const s = Math.max(.01, 1 - Math.pow(1 - grow, 4)) * (1 + Math.sin(time * 1.4) * .02);
    const cx = lx - hero.x, cy = ly - hero.y, R = hero.R;
    lens.style.opacity = grow > 0 ? 1 : 0;
    lens.style.transform = `translate3d(${(cx - R).toFixed(1)}px,${(cy - R).toFixed(1)}px,0) scale(${s.toFixed(4)})`;
    lensIn.style.transform = `translate3d(${(R - cx / s).toFixed(1)}px,${(R - cy / s).toFixed(1)}px,0) scale(${(1 / s).toFixed(4)})`;
    const dx = lx - view.w / 2, dy = ly - (hero.y + hero.h * .28);
    const len = Math.hypot(dx, dy) || 1, reach = Math.min(1, len / 200);
    if (time > nextSac) { sacX = (Math.random() - .5) * .07; sacY = (Math.random() - .5) * .05; nextSac = time + .9 + Math.random() * 2.2; }
    eyeX = damp(eyeX, dx / len * reach * .13 + sacX, 9, dt); eyeY = damp(eyeY, dy / len * reach * .13 + sacY, 9, dt);
    const tr = `translate(${eyeX.toFixed(3)}em,${eyeY.toFixed(3)}em)`;
    pupils.forEach(el => el.style.transform = tr);
  }

  /* big words gain weight where you look (30 updates a second is enough) */
  const act = actData[current];
  if (act && act.chars.length && now - proxAt > 32 && Math.abs(p - current) < .02) {
    proxAt = now;
    if (!act.rects) act.rects = act.chars.map(c => { const r = c.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; });
    act.chars.forEach((c, i) => {
      const [x, y] = act.rects[i];
      const infl = fine && !idle
        ? clamp(1 - Math.hypot(mouse.sx - x, (mouse.sy - y) * .6) / (view.w * .16 + 80))
        : Math.pow(.5 + .5 * Math.sin(time * 2 - i * .55), 3);
      c._w = (c._w || 800) + (450 + 450 * infl - (c._w || 800)) * .3;
      const w = Math.round(c._w / 25) * 25;
      if (w !== c._set) { c._set = w; c.style.fontWeight = w; }
    });
  }

  /* stopwatch */
  if (acts[current] && acts[current].id === 'clockAct') {
    const sec = Math.floor((now - clockT0) / 1000);
    if (sec !== shownClock) {
      shownClock = sec;
      mm.textContent = String(sec / 60 | 0).padStart(2, '0');
      ss.textContent = String(sec % 60).padStart(2, '0');
      if (sec % 3 === 0) {
        pair = (pair + 1) % PAIRS.length;
        [task, sound].forEach((el, k) => {
          el.textContent = PAIRS[pair][k];
          el.animate([{ opacity: 0, translate: '0 10px' }, { opacity: 1, translate: '0 0' }], { duration: 600, delay: k * 90, easing: OUT, fill: 'backwards' });
        });
      }
    }
  }
  const aid = acts[current] && acts[current].id;
  if (aid === 'statAct') weekChart.update(now);
  if (aid === 'lvlAct' && fine) trophy.style.transform = `perspective(900px) rotateY(${((mouse.sx / view.w - .5) * 16).toFixed(2)}deg) rotateX(${((.5 - mouse.sy / view.h) * 12).toFixed(2)}deg)`;
  if (aid === 'get') {
    if (fine) devStage.style.transform = `perspective(1000px) rotateY(${((mouse.sx / view.w - .5) * 10).toFixed(2)}deg) rotateX(${((.5 - mouse.sy / view.h) * 8).toFixed(2)}deg)`;
  }

  if (aid === 'rtAct') rtStep(dt);
  if (aid === 'supportAct') {
    const live = fine && !idle;
    coinRY = damp(coinRY, live ? (mouse.sx / view.w - .5) * 40 : Math.sin(time * .9) * 16, 6, dt);
    coinRX = damp(coinRX, live ? (.5 - mouse.sy / view.h) * 26 : Math.cos(time * .7) * 8, 6, dt);
    coinTilt.style.transform = `rotateX(${coinRX.toFixed(2)}deg) rotateY(${coinRY.toFixed(2)}deg)`;
    coinPupil.style.translate = `${(coinRY * 1.1).toFixed(1)}% ${(-coinRX * 1.1).toFixed(1)}%`;
  }
  togglePings(p > .55 && p < 2.4);
  if (pingsOn) {
    const ox = mouse.sx / view.w - .5, oy = mouse.sy / view.h - .5;
    pings.forEach((o, i) => o.el.style.transform = `translate3d(${(-ox * 40 * o.depth + Math.sin(time * .8 + i) * 6).toFixed(1)}px,${(-oy * 40 * o.depth + Math.cos(time * .7 + i * 2) * 6).toFixed(1)}px,0)`);
  }

  if (fine) {
    const k = 1 - Math.exp(-16 * dt);
    const vx = mouse.x - mouse.rx, vy = mouse.y - mouse.ry;
    mouse.rx += vx * k; mouse.ry += vy * k;
    curScale = damp(curScale, mouse.hot ? 1.9 : 1, 12, dt);
    const stretch = Math.min(Math.hypot(vx, vy) / 180, .35);
    cur.style.transform = `translate3d(${mouse.rx.toFixed(1)}px,${mouse.ry.toFixed(1)}px,0) rotate(${Math.atan2(vy, vx).toFixed(3)}rad) scale(${(curScale * (1 + stretch)).toFixed(3)},${(curScale * (1 - stretch * .6)).toFixed(3)})`;
    curDot.style.transform = `translate3d(${mouse.x}px,${mouse.y}px,0)`;
  }

  lastDraw = [p, opening, idle];
  drawGL(p, opening, idle);

  /* quality follows the real frame time */
  if (raw < 250) { spent += raw; frames++; }
  if (frames === 60) {
    if (spent / frames > 22) {
      if (dpr > 1) { dpr = Math.max(1, dpr - .25); resize(); }
      else if (drawCount > 3500) drawCount = Math.round(drawCount * .75);
    }
    frames = 0; spent = 0;
  }
}

/* the intro starts when the display font is in, so the hero never plays in a fallback face */
const fontGate = Promise.race([document.fonts ? document.fonts.load('900 1em "Sofia Sans Extra Condensed"').catch(() => 0) : 0, new Promise(r => setTimeout(r, 1200))]);
fontGate.then(start);
function start() {
born = prev = performance.now();
resize(true);
const initialScreen = Math.max(0, acts.indexOf(sectionFromHash()));
if (lenis) {
  lenis.resize();
  lenis.scrollTo(initialScreen * view.unit, { immediate: true });
} else {
  scrollTo(0, initialScreen * view.unit);
}
document.fonts?.ready.then(() => { measureHero(); fitBigTitles(); actData.forEach(a => a.rects = null); });
$$('.mark .l').forEach((el, i) => el.animate([{ transform: 'translateY(18%)' }, { transform: 'none' }], { duration: 1500, delay: 600 + (i % 2) * 60, easing: OUT, fill: 'backwards' }));
$$('.hero-sub,.hero-cta,.cue').forEach((el, i) => el.animate([{ opacity: 0, translate: '0 20px' }, { opacity: 1, translate: '0 0' }], { duration: 900, delay: 1100 + i * 100, easing: OUT, fill: 'backwards' }));
requestAnimationFrame(frame);
}
})();
