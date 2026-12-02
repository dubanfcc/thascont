/**
 * Auditoría medible de una landing construida en dist/.
 *
 * Reutiliza el enfoque de capture.mjs (CDP + tiempo real) pero en lugar de una
 * sola captura recorre la página entera para encender los .reveal, y devuelve
 * un informe JSON con lo que se puede discutir con números: alto real,
 * jerarquía tipográfica, desbordes, peso transferido, imágenes sobredimensionadas
 * y comportamiento sin JavaScript.
 *
 * Uso: node .workbuddy-ai/tools/audit.mjs <url> <carpetaSalida> [ancho] [alto]
 */
import { spawn } from 'node:child_process';
import { writeFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const CHROME =
  process.env.CHROME_PATH || 'C:/Program Files/Google/Chrome/Application/chrome.exe';

const [, , url, outDir = '.workbuddy-ai/tmp/audit', wArg = '1440', hArg = '900'] = process.argv;
const width = Number(wArg);
const height = Number(hArg);
const label = `${width}x${height}`;

const scratch = process.env.CAPTURE_TMP || join(process.cwd(), '.workbuddy-ai', 'tmp');
mkdirSync(scratch, { recursive: true });
mkdirSync(outDir, { recursive: true });

const port = 9400 + Math.floor(Math.random() * 500);
const profile = join(scratch, 'chrome-profile');
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const chrome = spawn(
  CHROME,
  [
    '--headless=new',
    `--remote-debugging-port=${port}`,
    `--user-data-dir=${profile}`,
    `--disk-cache-dir=${join(profile, 'cache')}`,
    '--disable-gpu',
    '--hide-scrollbars',
    '--no-sandbox',
    '--no-first-run',
    '--disable-extensions',
    '--mute-audio',
    `--window-size=${width},${height}`,
    'about:blank',
  ],
  { stdio: 'ignore' }
);

const cleanup = () => {
  try {
    chrome.kill();
  } catch {}
};

async function waitForDevtools() {
  for (let i = 0; i < 60; i++) {
    try {
      const res = await fetch(`http://127.0.0.1:${port}/json/version`);
      if (res.ok) return;
    } catch {}
    await sleep(200);
  }
  throw new Error('Chrome no abrió el puerto de depuración');
}

async function pageTarget() {
  const res = await fetch(`http://127.0.0.1:${port}/json/list`);
  const targets = await res.json();
  const page = targets.find((t) => t.type === 'page');
  if (!page) throw new Error('No hay pestaña disponible');
  return page.webSocketDebuggerUrl;
}

function connect(wsUrl) {
  return new Promise((resolve, reject) => {
    const ws = new WebSocket(wsUrl);
    const pending = new Map();
    let id = 0;
    ws.addEventListener('open', () => {
      resolve({
        send(method, params = {}) {
          return new Promise((res, rej) => {
            const msgId = ++id;
            pending.set(msgId, { res, rej });
            ws.send(JSON.stringify({ id: msgId, method, params }));
          });
        },
        close: () => ws.close(),
      });
    });
    ws.addEventListener('message', (event) => {
      const msg = JSON.parse(event.data);
      if (msg.id && pending.has(msg.id)) {
        const { res, rej } = pending.get(msg.id);
        pending.delete(msg.id);
        if (msg.error) rej(new Error(JSON.stringify(msg.error)));
        else res(msg.result);
      }
    });
    ws.addEventListener('error', reject);
  });
}

const MEASURE = `(() => {
  const px = (v) => Math.round(parseFloat(v) * 10) / 10;
  const cs = (el, prop) => getComputedStyle(el).getPropertyValue(prop);
  const doc = document.documentElement;

  const sections = [...document.querySelectorAll('main section, body > footer, body > aside')].map((el) => {
    const r = el.getBoundingClientRect();
    return {
      tag: el.tagName.toLowerCase(),
      id: el.id || null,
      cls: el.className && typeof el.className === 'string' ? el.className.split(' ')[0] : '',
      top: Math.round(r.top + scrollY),
      height: Math.round(r.height),
      bg: cs(el, 'background-color'),
      h2: el.querySelector('h2') ? px(cs(el.querySelector('h2'), 'font-size')) : null,
    };
  });

  const headings = [...document.querySelectorAll('h1,h2,h3')].map((el) => ({
    tag: el.tagName.toLowerCase(),
    text: el.textContent.trim().replace(/\\s+/g, ' ').slice(0, 70),
    size: px(cs(el, 'font-size')),
    lh: px(cs(el, 'line-height')),
    ls: cs(el, 'letter-spacing'),
    weight: cs(el, 'font-weight'),
    wdth: (cs(el, 'font-variation-settings') || '').slice(0, 60),
    color: cs(el, 'color'),
  }));

  const reveals = [...document.querySelectorAll('.reveal')];
  const revealHidden = reveals.filter((el) => parseFloat(getComputedStyle(el).opacity) < 0.99).length;

  const imgs = [...document.querySelectorAll('img')].map((img) => {
    const r = img.getBoundingClientRect();
    const url = img.currentSrc || img.src;
    const entry = performance.getEntriesByType('resource').find((e) => url && e.name === url);
    return {
      src: url.split('/').slice(-1)[0],
      shownW: Math.round(r.width),
      shownH: Math.round(r.height),
      natW: img.naturalWidth,
      natH: img.naturalHeight,
      kb: entry ? Math.round(entry.transferSize / 1024) : null,
      alt: img.hasAttribute('alt') ? (img.alt ? 'ok' : 'vacio') : 'FALTA',
      loading: img.loading,
      ratio: img.naturalWidth && r.width ? Math.round((img.naturalWidth / r.width) * 100) / 100 : null,
    };
  });

  const resources = performance.getEntriesByType('resource');
  const bytes = resources.reduce((a, e) => a + (e.transferSize || 0), 0);
  const byType = {};
  for (const r of resources) {
    const ext = (r.name.split('?')[0].split('.').pop() || '').toLowerCase().slice(0, 5);
    byType[ext] = (byType[ext] || 0) + (r.transferSize || 0);
  }

  const text = document.body.innerText.replace(/\\s+/g, ' ').trim();
  const words = text ? text.split(' ').length : 0;

  const overflow = [...document.querySelectorAll('body *')]
    .filter((el) => {
      const r = el.getBoundingClientRect();
      return r.width > 0 && (r.right > doc.clientWidth + 1 || r.left < -1);
    })
    .slice(0, 12)
    .map((el) => ({
      tag: el.tagName.toLowerCase(),
      cls: typeof el.className === 'string' ? el.className.split(' ').slice(0, 2).join('.') : '',
      right: Math.round(el.getBoundingClientRect().right),
    }));

  const smallText = [...document.querySelectorAll('p, li, span, a, dt, dd, summary')]
    .filter((el) => {
      const s = parseFloat(cs(el, 'font-size'));
      return s < 12 && el.textContent.trim().length > 3 && el.offsetParent !== null;
    })
    .slice(0, 12)
    .map((el) => ({
      size: px(cs(el, 'font-size')),
      text: el.textContent.trim().replace(/\\s+/g, ' ').slice(0, 40),
    }));

  const smallTargets = [...document.querySelectorAll('a, button, summary')]
    .filter((el) => {
      const r = el.getBoundingClientRect();
      return r.width > 0 && r.height > 0 && r.height < 32;
    })
    .slice(0, 12)
    .map((el) => ({
      h: Math.round(el.getBoundingClientRect().height),
      w: Math.round(el.getBoundingClientRect().width),
      text: el.textContent.trim().replace(/\\s+/g, ' ').slice(0, 32),
    }));

  const cookie = document.querySelector('[data-cookie-bar]');
  const legalRow = document.querySelector('footer .tf__bottom');
  let cookieOverlap = null;
  if (cookie && !cookie.hidden && legalRow) {
    const a = cookie.getBoundingClientRect();
    const b = legalRow.getBoundingClientRect();
    cookieOverlap = {
      cookieTop: Math.round(a.top),
      legalTop: Math.round(b.top),
      legalBottom: Math.round(b.bottom),
      overlaps: a.top < b.bottom && a.bottom > b.top,
    };
  }

  return {
    viewport: { w: innerWidth, h: innerHeight },
    scrollHeight: Math.round(doc.scrollHeight),
    screens: Math.round((doc.scrollHeight / innerHeight) * 10) / 10,
    horizontalOverflow: doc.scrollWidth > doc.clientWidth,
    scrollWidth: doc.scrollWidth,
    clientWidth: doc.clientWidth,
    sections,
    headings,
    h1Count: document.querySelectorAll('h1').length,
    reveals: { total: reveals.length, stillHidden: revealHidden },
    imgs,
    transferKB: Math.round(bytes / 1024),
    byTypeKB: Object.fromEntries(Object.entries(byType).map(([k, v]) => [k, Math.round(v / 1024)])),
    words,
    overflow,
    smallText,
    smallTargets,
    cookieOverlap,
    fontFamily: cs(document.body, 'font-family'),
  };
})()`;

try {
  await waitForDevtools();
  const cdp = await connect(await pageTarget());
  await cdp.send('Page.enable');
  await cdp.send('Runtime.enable');
  await cdp.send('Emulation.setDeviceMetricsOverride', {
    width,
    height,
    deviceScaleFactor: 1,
    mobile: width < 600,
  });
  await cdp.send('Emulation.setEmulatedMedia', {
    features: [{ name: 'prefers-reduced-motion', value: 'no-preference' }],
  });

  await cdp.send('Page.navigate', { url });
  await sleep(3500);

  // Recorrer la página en pantallas para que el IntersectionObserver encienda
  // todos los .reveal. Sin esto se mide una página a medio pintar.
  const total = await cdp
    .send('Runtime.evaluate', { expression: 'document.documentElement.scrollHeight', returnByValue: true })
    .then((r) => r.result.value);
  for (let y = 0; y < total; y += Math.round(height * 0.8)) {
    await cdp.send('Runtime.evaluate', { expression: `window.scrollTo(0, ${y})` });
    await sleep(320);
  }
  await cdp.send('Runtime.evaluate', { expression: 'window.scrollTo(0, 0)' });
  await sleep(1200);

  const measured = await cdp.send('Runtime.evaluate', {
    expression: MEASURE,
    returnByValue: true,
    awaitPromise: false,
  });

  const report = measured.result.value;
  report.label = label;
  writeFileSync(join(outDir, `medicion-${label}.json`), JSON.stringify(report, null, 2));

  // Captura del primer pantallazo, para revisar la portada a tamaño real.
  const shot = await cdp.send('Page.captureScreenshot', { format: 'png' });
  writeFileSync(join(outDir, `portada-${label}.png`), Buffer.from(shot.data, 'base64'));

  // Captura con JavaScript desactivado: comprueba que sin JS no queda en blanco.
  await cdp.send('Emulation.setScriptExecutionDisabled', { value: true });
  await cdp.send('Page.navigate', { url });
  await sleep(2500);
  const noJs = await cdp.send('Page.captureScreenshot', { format: 'png' });
  writeFileSync(join(outDir, `sin-js-${label}.png`), Buffer.from(noJs.data, 'base64'));
  const noJsVisible = await cdp
    .send('Runtime.evaluate', {
      expression: `(() => {
        const els = [...document.querySelectorAll('.reveal')];
        const visible = els.filter((e) => getComputedStyle(e).opacity !== '0').length;
        return { total: els.length, visible, textLength: document.body.innerText.trim().length };
      })()`,
      returnByValue: true,
    })
    .then((r) => r.result.value);

  report.noJs = noJsVisible;
  writeFileSync(join(outDir, `medicion-${label}.json`), JSON.stringify(report, null, 2));

  console.log(JSON.stringify({ label, scrollHeight: report.scrollHeight, screens: report.screens, transferKB: report.transferKB, noJs: report.noJs }));
  cdp.close();
} catch (error) {
  console.error('fallo:', error.message);
  process.exitCode = 1;
} finally {
  await sleep(700);
  cleanup();
}
