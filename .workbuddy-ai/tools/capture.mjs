/**
 * Capturador de referencias con Chrome DevTools Protocol.
 *
 * El problema: `chrome --screenshot` usa tiempo virtual, y los preloaders de
 * Framer/Webflow esperan a que carguen videos y fuentes reales, así que se
 * quedan clavados en 100%. Este script conduce Chrome por CDP y espera
 * milisegundos de verdad antes de capturar.
 *
 * Uso:
 *   node .workbuddy-ai/tools/capture.mjs <url> <salida.png> [ancho] [alto] [esperaMs] [scrollY] [fullPage]
 *
 * Ejemplo:
 *   node .workbuddy-ai/tools/capture.mjs https://trona.webflow.io out.png 1440 1000 8000
 *   node .workbuddy-ai/tools/capture.mjs https://trona.webflow.io out.png 1440 1000 8000 0 full
 */
import { spawn } from 'node:child_process';
import { writeFileSync, mkdirSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const CHROME =
  process.env.CHROME_PATH || 'C:/Program Files/Google/Chrome/Application/chrome.exe';

/**
 * El perfil va al disco del proyecto, no a %TEMP%. En esta máquina C: está al
 * 100% y Chrome necesita decenas de MB por sesión; F: tiene espacio de sobra.
 */
const scratch = process.env.CAPTURE_TMP || join(process.cwd(), '.workbuddy-ai', 'tmp');
mkdirSync(scratch, { recursive: true });

const [, , url, out, wArg, hArg, waitArg, scrollArg, fullArg, hideArg, evalArg] = process.argv;

if (!url || !out) {
  console.error('Faltan argumentos. Uso: node capture.mjs <url> <salida.png> [w] [h] [esperaMs] [scrollY] [full]');
  process.exit(1);
}

const width = Number(wArg || 1440);
const height = Number(hArg || 1000);
const waitMs = Number(waitArg || 8000);
const scrollY = Number(scrollArg || 0);
const fullPage = fullArg === 'full';
/** Selector CSS de un preloader que se queda clavado en headless. */
const hideSelector = hideArg && hideArg !== '-' ? hideArg : null;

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
    '--disk-cache-size=10485760',
    '--disable-gpu',
    '--hide-scrollbars',
    '--no-sandbox',
    '--no-first-run',
    '--disable-extensions',
    '--autoplay-policy=no-user-gesture-required',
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
  // El perfil es fijo y se reutiliza: no se borra nada entre capturas.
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

  /* Headless reporta prefers-reduced-motion: reduce. Sin esto, cualquier
     página que respete el ajuste se captura siempre en su estado final. */
  await cdp.send('Emulation.setEmulatedMedia', {
    features: [{ name: 'prefers-reduced-motion', value: 'no-preference' }],
  });

  await cdp.send('Page.navigate', { url });

  // Tiempo real: aquí es donde los preloaders por fin terminan.
  await sleep(waitMs);

  if (hideSelector) {
    await cdp.send('Runtime.evaluate', {
      expression: `
        document.querySelectorAll(${JSON.stringify(hideSelector)}).forEach((el) => {
          el.style.setProperty('display', 'none', 'important');
          el.style.setProperty('opacity', '0', 'important');
          el.style.setProperty('pointer-events', 'none', 'important');
        });
        document.documentElement.style.setProperty('overflow', 'auto', 'important');
        document.body.style.setProperty('overflow', 'auto', 'important');
        document.body.style.setProperty('overflow-x', 'clip', 'important');
        true;
      `,
    });
    await sleep(1500);
  }

  if (scrollY > 0) {
    await cdp.send('Runtime.evaluate', {
      expression: `window.scrollTo(0, ${scrollY});`,
      awaitPromise: false,
    });
    await sleep(2500);
  }

  if (evalArg && evalArg !== '-') {
    const res = await cdp.send('Runtime.evaluate', {
      expression: evalArg,
      returnByValue: true,
      awaitPromise: false,
    });
    console.log('eval:', JSON.stringify(res.result && res.result.value));
  }

  const shot = await cdp.send('Page.captureScreenshot', {    format: 'png',
    captureBeyondViewport: fullPage,
    ...(fullPage ? { fromSurface: true } : {}),
  });

  writeFileSync(out, Buffer.from(shot.data, 'base64'));
  console.log(`ok ${out}`);
  cdp.close();
} catch (error) {
  console.error('fallo:', error.message);
  process.exitCode = 1;
} finally {
  // En Windows los archivos siguen bloqueados un instante después de kill().
  await sleep(700);
  cleanup();
}
