// Génère le HTML statique des pages vitrine après « vite build » (cible Cloudflare).
// Le prérendu intégré de TanStack ne peut pas charger le build Cloudflare sous Node (import « cloudflare:workers ») :
// on lance donc le Worker construit dans workerd (wrangler dev, en local), on demande chaque page, puis on écrit
// le HTML dans .output/public. Cloudflare sert ensuite ces fichiers directement depuis le CDN, sans exécuter le Worker.
// Les pages sont écrites en « privacy.html » (et non « privacy/index.html ») : Cloudflare les sert alors directement à /privacy,
// sans redirection 307 vers /privacy/ (l'URL /support doit répondre 200, elle est déclarée au Chrome Web Store).
// Les routes absentes de cette liste (redirection /confidentialite, pages inconnues, inscription) restent gérées par le Worker.
import { spawn } from 'node:child_process';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';

const PAGES = ['/', '/nouveautes', '/privacy', '/support'];
const PORT = 8789;
const server = '.output/server';
const config = JSON.parse(await readFile(join(server, 'wrangler.json'), 'utf8'));
// Date de compatibilité fixe et ancienne : celle du build peut dépasser ce que le workerd installé accepte.
config.compatibility_date = '2025-09-01';
config.compatibility_flags = ['nodejs_compat'];
await writeFile(join(server, 'wrangler.prerender.json'), JSON.stringify(config, null, 2));

const child = spawn('npx', ['--yes', 'wrangler@4', 'dev', '--config', join(server, 'wrangler.prerender.json'), '--port', String(PORT), '--ip', '127.0.0.1'], {
  stdio: ['ignore', 'pipe', 'pipe'], detached: true, env: { ...process.env, WRANGLER_HIDE_BANNER: 'true', CI: '1' },
});
let log = '';
child.stdout.on('data', (d) => { log += d; });
child.stderr.on('data', (d) => { log += d; });
const stop = () => { try { process.kill(-child.pid); } catch {} };
process.on('exit', stop);

const base = `http://127.0.0.1:${PORT}`;
async function waitReady() {
  for (let i = 0; i < 90; i++) {
    try { const r = await fetch(`${base}/`, { redirect: 'manual' }); if (r.status === 200) return; } catch {}
    await new Promise((r) => setTimeout(r, 1000));
  }
  throw new Error(`Le Worker local n'a pas démarré :\n${log.slice(-1500)}`);
}

try {
  await waitReady();
  for (const path of PAGES) {
    const res = await fetch(`${base}${path}`, { redirect: 'manual' });
    const html = await res.text();
    if (res.status !== 200 || !(res.headers.get('content-type') ?? '').includes('text/html') || !html.includes('</html>')) {
      throw new Error(`Prérendu de ${path} refusé : statut ${res.status}`);
    }
    const file = join('.output/public', path === '/' ? 'index.html' : `${path.slice(1)}.html`);
    await mkdir(dirname(file), { recursive: true });
    await writeFile(file, html);
    console.log(`prérendu ${path} -> ${file} (${html.length} octets)`);
  }
} finally {
  stop();
}
