/* Forint → Euro AR kamera
 * Rozpoznávanie cien beží lokálne v telefóne (Tesseract.js OCR),
 * rozpoznané forintové ceny sa prelepia eurovou cenou priamo v obraze.
 */

const FALLBACK_RATE = 400;        // 1 EUR = 400 HUF (záloha, keď nie je internet)
const RATE_MAX_AGE = 12 * 3600e3; // kurz obnovujeme max. každých 12 hodín
const OCR_INTERVAL = 900;         // ms medzi OCR cyklami
const OCR_WIDTH = 1000;           // šírka snímky posielanej do OCR
const MIN_CONFIDENCE = 55;        // minimálna istota OCR pre slovo
const MIN_HUF = 20;               // menšie čísla ignorujeme (čísla uličiek a pod.)
const MAX_HUF = 10_000_000;

const video = document.getElementById('video');
const overlay = document.getElementById('overlay');
const octx = overlay.getContext('2d');
const statusEl = document.getElementById('status');
const rateTextEl = document.getElementById('rateText');
const rateSourceEl = document.getElementById('rateSource');

let worker = null;
let stream = null;
let track = null;
let scanning = false;
let paused = false;
let ocrBusy = false;
let rate = FALLBACK_RATE;
let rateIsLive = false;
let lastDetections = [];
let lastDetectionTime = 0;

const grabCanvas = document.createElement('canvas');
const grabCtx = grabCanvas.getContext('2d', { willReadFrequently: true });

/* ---------------- Kurz EUR/HUF ---------------- */

function loadStoredRate() {
  try {
    const saved = JSON.parse(localStorage.getItem('hufRate') || 'null');
    if (saved && saved.rate > 1) {
      rate = saved.rate;
      rateIsLive = saved.source === 'online';
      updateRateUI(saved.source === 'manual' ? 'ručne nastavený' : 'uložený');
    }
  } catch (_) { /* ignoruj poškodené dáta */ }
}

function storeRate(source) {
  localStorage.setItem('hufRate', JSON.stringify({ rate, source, ts: Date.now() }));
}

async function fetchRate(force = false) {
  try {
    const saved = JSON.parse(localStorage.getItem('hufRate') || 'null');
    if (!force && saved && saved.source === 'manual') return;
    if (!force && saved && saved.source === 'online' && Date.now() - saved.ts < RATE_MAX_AGE) return;

    const res = await fetch('https://open.er-api.com/v6/latest/EUR', { cache: 'no-store' });
    const data = await res.json();
    const huf = data && data.rates && data.rates.HUF;
    if (huf > 1) {
      rate = huf;
      rateIsLive = true;
      storeRate('online');
      updateRateUI('online kurz');
    }
  } catch (_) {
    updateRateUI(rateIsLive ? 'uložený kurz' : 'záložný kurz (offline)');
  }
}

function updateRateUI(sourceLabel) {
  rateTextEl.textContent = `1 € = ${rate.toFixed(1)} Ft`;
  rateSourceEl.textContent = sourceLabel || '';
}

/* ---------------- Formátovanie ---------------- */

function formatEur(value) {
  const opts = value < 100
    ? { minimumFractionDigits: 2, maximumFractionDigits: 2 }
    : { minimumFractionDigits: 0, maximumFractionDigits: 0 };
  return value.toLocaleString('sk-SK', opts) + ' €';
}

/* ---------------- Kamera ---------------- */

async function startCamera() {
  stream = await navigator.mediaDevices.getUserMedia({
    video: {
      facingMode: { ideal: 'environment' },
      width: { ideal: 1920 },
      height: { ideal: 1080 },
    },
    audio: false,
  });
  video.srcObject = stream;
  track = stream.getVideoTracks()[0];
  await video.play();
  resizeOverlay();
}

function resizeOverlay() {
  overlay.width = overlay.clientWidth * devicePixelRatio;
  overlay.height = overlay.clientHeight * devicePixelRatio;
}
addEventListener('resize', resizeOverlay);

/* Prepočet súradníc videa (object-fit: cover) na súradnice obrazovky. */
function videoToScreen() {
  const vw = video.videoWidth, vh = video.videoHeight;
  const cw = overlay.width, ch = overlay.height;
  const scale = Math.max(cw / vw, ch / vh);
  return {
    scale,
    offX: (cw - vw * scale) / 2,
    offY: (ch - vh * scale) / 2,
  };
}

/* ---------------- OCR ---------------- */

async function initWorker() {
  worker = await Tesseract.createWorker('eng');
  await worker.setParameters({
    tessedit_char_whitelist: '0123456789FtHUf.,- ',
    preserve_interword_spaces: '1',
  });
}

function grabFrame() {
  const vw = video.videoWidth, vh = video.videoHeight;
  if (!vw || !vh) return null;
  const scale = Math.min(1, OCR_WIDTH / vw);
  grabCanvas.width = Math.round(vw * scale);
  grabCanvas.height = Math.round(vh * scale);
  grabCtx.drawImage(video, 0, 0, grabCanvas.width, grabCanvas.height);
  return { scale };
}

function parseHuf(text) {
  const digits = text.replace(/[^\d]/g, '');
  if (digits.length < 2 || digits.length > 8) return null;
  const value = parseInt(digits, 10);
  if (!Number.isFinite(value) || value < MIN_HUF || value > MAX_HUF) return null;
  return value;
}

const NUMBER_RE = /^[\d.,\s-]+$/;
const FT_RE = /^(ft\.?|huf|ft-?tól)$/i;

/* Zo slov OCR poskladá cenové bloky: susedné číselné tokeny na jednom riadku
 * sa spoja ("1 299" → 1299) a prípadné "Ft"/"HUF" za nimi sa pridá do rámčeka. */
function extractPrices(words) {
  const prices = [];
  let current = null;

  const flush = () => {
    if (!current) return;
    const value = parseHuf(current.text);
    if (value !== null && (current.hasFt || current.text.replace(/\D/g, '').length >= 3)) {
      prices.push({ huf: value, bbox: current.bbox });
    }
    current = null;
  };

  for (const w of words) {
    const text = (w.text || '').trim();
    if (!text || w.confidence < MIN_CONFIDENCE) { flush(); continue; }

    const b = w.bbox;
    if (current) {
      const sameLine = Math.abs(b.y0 - current.bbox.y0) < (current.bbox.y1 - current.bbox.y0) * 0.7;
      const gap = b.x0 - current.bbox.x1;
      const nearby = sameLine && gap > -10 && gap < (current.bbox.y1 - current.bbox.y0) * 2;

      if (nearby && FT_RE.test(text)) {
        current.hasFt = true;
        current.bbox = mergeBbox(current.bbox, b);
        flush();
        continue;
      }
      if (nearby && NUMBER_RE.test(text)) {
        current.text += text;
        current.bbox = mergeBbox(current.bbox, b);
        continue;
      }
      flush();
    }

    if (NUMBER_RE.test(text)) {
      current = { text, bbox: { ...b }, hasFt: false };
    } else if (/^[\d.,\s-]+(ft\.?|huf)$/i.test(text)) {
      // číslo a Ft zlepené v jednom tokene, napr. "1299Ft"
      current = { text: text.replace(/(ft\.?|huf)$/i, ''), bbox: { ...b }, hasFt: true };
      flush();
    }
  }
  flush();
  return prices;
}

function mergeBbox(a, b) {
  return {
    x0: Math.min(a.x0, b.x0),
    y0: Math.min(a.y0, b.y0),
    x1: Math.max(a.x1, b.x1),
    y1: Math.max(a.y1, b.y1),
  };
}

async function ocrLoop() {
  if (!scanning || paused || ocrBusy) return;
  ocrBusy = true;
  try {
    const frame = grabFrame();
    if (frame) {
      const { data } = await worker.recognize(grabCanvas, {}, { blocks: true, text: true });
      let words = data.words || [];
      if (!words.length) {
        for (const block of data.blocks || []) {
          for (const par of block.paragraphs || []) {
            for (const line of par.lines || []) {
              for (const w of line.words || []) words.push(w);
            }
          }
        }
      }
      const prices = extractPrices(words);
      lastDetections = prices.map(p => ({
        ...p,
        eur: p.huf / rate,
        frameScale: frame.scale,
      }));
      lastDetectionTime = performance.now();
      statusEl.textContent = prices.length
        ? `Nájdené ceny: ${prices.length}`
        : 'Namier na cenovku…';
    }
  } catch (_) {
    /* jeden neúspešný OCR cyklus nevadí, pokračujeme */
  } finally {
    ocrBusy = false;
  }
}

/* ---------------- Kreslenie overlay ---------------- */

function draw() {
  octx.clearRect(0, 0, overlay.width, overlay.height);

  if (scanning && !paused && lastDetections.length &&
      performance.now() - lastDetectionTime < 4000) {
    const { scale, offX, offY } = videoToScreen();

    for (const d of lastDetections) {
      const s = scale / d.frameScale;
      const x = d.bbox.x0 * s + offX;
      const y = d.bbox.y0 * s + offY;
      const w = (d.bbox.x1 - d.bbox.x0) * s;
      const h = (d.bbox.y1 - d.bbox.y0) * s;

      const pad = h * 0.25;
      const bx = x - pad, by = y - pad, bw = w + pad * 2, bh = h + pad * 2;

      octx.fillStyle = 'rgba(22, 163, 74, 0.92)';
      roundRect(octx, bx, by, bw, bh, Math.min(12 * devicePixelRatio, bh / 3));
      octx.fill();

      const label = formatEur(d.eur);
      let fontSize = bh * 0.55;
      octx.font = `700 ${fontSize}px -apple-system, Roboto, sans-serif`;
      const tw = octx.measureText(label).width;
      if (tw > bw * 0.92) {
        fontSize *= (bw * 0.92) / tw;
        octx.font = `700 ${fontSize}px -apple-system, Roboto, sans-serif`;
      }
      octx.fillStyle = '#fff';
      octx.textAlign = 'center';
      octx.textBaseline = 'middle';
      octx.fillText(label, bx + bw / 2, by + bh / 2 + fontSize * 0.05);

      octx.font = `500 ${Math.max(9 * devicePixelRatio, fontSize * 0.32)}px -apple-system, Roboto, sans-serif`;
      octx.fillStyle = 'rgba(255,255,255,0.85)';
      octx.fillText(`${d.huf.toLocaleString('sk-SK')} Ft`, bx + bw / 2, by - fontSize * 0.35);
    }
  }
  requestAnimationFrame(draw);
}

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

/* ---------------- Ovládanie ---------------- */

document.getElementById('startBtn').addEventListener('click', async () => {
  const btn = document.getElementById('startBtn');
  btn.disabled = true;
  btn.textContent = 'Spúšťam…';
  try {
    await startCamera();
    document.getElementById('startScreen').remove();
    if (!worker) {
      statusEl.textContent = 'Načítavam rozpoznávanie textu…';
      await initWorker();
    }
    scanning = true;
    statusEl.textContent = 'Namier na cenovku…';
    setInterval(ocrLoop, OCR_INTERVAL);
    requestAnimationFrame(draw);
  } catch (err) {
    btn.disabled = false;
    btn.textContent = 'Spustiť kameru';
    alert('Kameru sa nepodarilo spustiť. Skontroluj povolenia pre kameru v nastaveniach prehliadača.\n\n' + err.message);
  }
});

document.getElementById('scanBtn').addEventListener('click', (e) => {
  paused = !paused;
  e.currentTarget.textContent = paused ? '▶' : '⏸';
  e.currentTarget.classList.toggle('paused', paused);
  statusEl.textContent = paused ? 'Pozastavené' : 'Namier na cenovku…';
  if (paused) { lastDetections = []; }
});

document.getElementById('snapBtn').addEventListener('click', async () => {
  statusEl.textContent = 'Rozpoznávam…';
  await ocrLoop();
});

document.getElementById('torchBtn').addEventListener('click', async () => {
  if (!track) return;
  const caps = track.getCapabilities ? track.getCapabilities() : {};
  if (!caps.torch) {
    statusEl.textContent = 'Baterka nie je na tomto zariadení dostupná';
    return;
  }
  const settings = track.getSettings();
  try {
    await track.applyConstraints({ advanced: [{ torch: !settings.torch }] });
  } catch (_) { /* niektoré prehliadače torch nepodporujú */ }
});

/* --- dialóg kurzu --- */
const rateDialog = document.getElementById('rateDialog');
const rateInput = document.getElementById('rateInput');

document.getElementById('rateEditBtn').addEventListener('click', () => {
  rateInput.value = rate.toFixed(1);
  rateDialog.classList.remove('hidden');
});

document.getElementById('rateSaveBtn').addEventListener('click', () => {
  const v = parseFloat(rateInput.value.replace(',', '.'));
  if (v > 1) {
    rate = v;
    rateIsLive = false;
    storeRate('manual');
    updateRateUI('ručne nastavený');
  }
  rateDialog.classList.add('hidden');
});

document.getElementById('rateAutoBtn').addEventListener('click', async () => {
  rateDialog.classList.add('hidden');
  rateTextEl.textContent = 'Kurz: sťahujem…';
  localStorage.removeItem('hufRate');
  await fetchRate(true);
});

rateDialog.addEventListener('click', (e) => {
  if (e.target === rateDialog) rateDialog.classList.add('hidden');
});

/* ---------------- Štart ---------------- */

updateRateUI('záložný kurz');
loadStoredRate();
fetchRate();

if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('sw.js').catch(() => {});
}
