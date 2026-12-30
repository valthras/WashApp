import { $, t, btn, toast } from './common.js';
import { icon } from './art.js';

let installEvent,
  registration,
  ready = false,
  applying = false;
export function status() {
  const info = ready
    ? t('Available offline', 'Funguje offline')
    : t('Offline copy unavailable', 'Offline kopie není dostupná');
  const tag = $('status');
  if (tag) {
    tag.innerHTML = icon(ready ? 'cloud' : 'alert') + '<span>' + info + '</span>';
    tag.setAttribute('aria-label', info);
    tag.classList.toggle('ready', ready);
  }
  if ($('offlineInfo')) {
    $('offlineInfo').textContent = info;
    $('install').innerHTML =
      matchMedia('(display-mode: standalone)').matches || navigator.standalone
        ? ''
        : installEvent
          ? btn('install', t('Install WashApp', 'Nainstalovat'), 'download', 'primary')
          : t(
              'iPhone: Safari → Share → Add to Home Screen. Android: Chrome → Add to Home screen → Install. Open the installed app once online.',
              'iPhone: Safari → Sdílet → Přidat na plochu. Android: Chrome → Přidat na plochu → Nainstalovat. Poprvé otevřete s připojením.',
            );
  }
  if (registration?.waiting) {
    $('notices').innerHTML =
      t('New version available. ', 'K dispozici je nová verze. ') +
      btn('apply', t('Update now', 'Aktualizovat'), '', 'soft');
  }
}
export async function install() {
  if (!installEvent) return;
  await installEvent.prompt();
  installEvent = null;
  status();
}
export async function update() {
  try {
    if (!registration || !navigator.onLine) throw Error();
    await registration.update();
    status();
    if (!registration.waiting)
      toast(
        registration.installing
          ? t('Downloading update…', 'Stahuji…')
          : t('Up to date', 'Máte aktuální verzi'),
      );
  } catch {
    toast(t('Could not check for updates.', 'Aktualizaci nelze ověřit.'));
  }
}
export function apply() {
  applying = true;
  registration?.waiting?.postMessage('activate');
}
export async function setup() {
  addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    installEvent = e;
    status();
  });
  addEventListener('appinstalled', () => {
    installEvent = null;
    status();
  });
  if (!('serviceWorker' in navigator)) return;
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (applying) location.reload();
  });
  try {
    registration = await navigator.serviceWorker.register('./sw.js', { updateViaCache: 'none' });
    const watch = () => {
      registration.installing?.addEventListener('statechange', () => setTimeout(status, 100));
    };
    registration.addEventListener('updatefound', watch);
    watch();
    status();
    document.addEventListener('visibilitychange', () => {
      if (!document.hidden && navigator.onLine) registration.update().catch(() => {});
    });
    await navigator.serviceWorker.ready;
    const keys = await caches.keys();
    const cache = keys.find(
      (k) =>
        k.startsWith('washapp:' + registration.scope + ':') && k !== 'washapp:' + registration.scope + ':v1',
    );
    ready =
      !!cache && !!(await caches.match(new URL('index.html', registration.scope), { cacheName: cache }));
    status();
  } catch {
    status();
  }
}
