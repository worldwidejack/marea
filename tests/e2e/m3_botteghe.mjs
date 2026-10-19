// Le botteghe del Borgo (#414, VISIONE §2) sul server locale (wrangler dev, TEST_CLOCK:1). API: il Fabbro vende il livello 1 in monete (una
// volta: due tocchi non pagano due volte), la merce di sempre e quella del giorno (fuori vetrina rifiutata), il Cantiere navale potenzia la barca
// (livello 2) e la Tempesta si apre. Browser (PC e telefono 390×844): in piazza i banchi di Fabbro e Alchimista e il Cantiere vicino al molo,
// col loro cartello; A davanti al Fabbro apre il pannello con MIGLIORA e la vetrina del giorno, davanti al Cantiere quello della barca.
// Screenshot: i tre banchi, i pannelli.
import fs from 'node:fs';
import net from 'node:net';
import path from 'node:path';
import { spawn, execFileSync } from 'node:child_process';
import { pathToFileURL } from 'node:url';
export const timeout = 420000;

const freePort = () => new Promise((res) => { const s = net.createServer(); s.listen(0, '127.0.0.1', () => { const p = s.address().port; s.close(() => res(p)); }); });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

export default async function (ctx) {
  const { assert } = ctx;
  const SERVER = path.join(ctx.ROOT, 'apps/server');
  const persist = path.join(ctx.OUT, `m3botteghe-${process.pid}`);
  const env = { ...process.env, CI: '1', WRANGLER_SEND_METRICS: 'false' };
  const wr = (...a) => execFileSync('npx', ['--no-install', 'wrangler', ...a], { cwd: SERVER, env, stdio: ['ignore', 'pipe', 'pipe'], timeout: 60000 }).toString();
  const sim = async (f) => import(pathToFileURL(path.join(ctx.ROOT, 'packages/sim/src', f)).href);
  const { merceBottega } = await sim('rpg/botteghe.ts');
  const read = (f) => JSON.parse(fs.readFileSync(path.join(ctx.ROOT, 'packages/content/src', f), 'utf8'));
  const botteghe = read('rpg/botteghe.json'), gente = read('gente.json'), islands = read('islands.json'), arch = read('archipelago.json');
  const porto = arch.islands.find((i) => i.role === 'porto').at;
  const mondo = (c) => ({ x: (porto[0] + c[0] + 0.5) * 2, z: (porto[1] + c[1] + 0.5) * 2 });
  assert(islands.some((i) => i.id === 'porto'), 'manca il porto');

  let dev = null, log = '';
  const pages = [];
  try {
    fs.rmSync(persist, { recursive: true, force: true });
    wr('d1', 'migrations', 'apply', 'DB', '--local', '--persist-to', persist);
    wr('d1', 'execute', 'DB', '--local', '--persist-to', persist, '--command', "INSERT INTO persone (id, nome, token, slot) VALUES ('luca', 'Luca', 'tokL', 0);");
    const port = await freePort(), inspector = await freePort();
    dev = spawn('npx', ['--no-install', 'wrangler', 'dev', '--local', '--ip', '127.0.0.1', '--port', String(port), '--inspector-port', String(inspector),
      '--assets', ctx.distDir, '--persist-to', persist, '--var', 'TEST_CLOCK:1', '--show-interactive-dev-session=false'], { cwd: SERVER, env, detached: true, stdio: ['ignore', 'pipe', 'pipe'] });
    dev.stdout.on('data', (d) => (log += d)); dev.stderr.on('data', (d) => (log += d));
    const BASE = `http://127.0.0.1:${port}`;
    let up = false;
    for (let i = 0; i < 120 && !up; i++) { try { up = (await fetch(BASE + '/api/ping')).ok; } catch { /* non ancora */ } if (!up) await sleep(500); }
    if (!up) throw new Error('wrangler dev non risponde:\n' + log.split('\n').slice(-20).join('\n'));
    const hdr = { 'x-token': 'tokL', 'content-type': 'application/json' };
    const get = async (p) => { const r = await fetch(BASE + p, { headers: hdr }); return { status: r.status, body: await r.json() }; };
    const post = async (p, b) => { const r = await fetch(BASE + p, { method: 'POST', headers: hdr, body: JSON.stringify(b ?? {}) }); return { status: r.status, body: await r.json() }; };
    const rpg = (a) => post('/api/rpg', { azione: a });
    const lv = (l, ed) => l.buildings.find((b) => b.building === ed)?.level ?? 0;

    await ctx.test('API: Fabbro e Cantiere vendono i livelli in monete, uno alla volta; la merce del giorno sì, quella di ieri no; la barca potenziata apre la Tempesta', async () => {
      const l0 = (await get('/api/lot')).body;
      assert(lv(l0, 'banco') === 0 && lv(l0, 'molo') === 1, 'lotto nuovo: ' + JSON.stringify(l0.buildings));
      const povero = await rpg({ t: 'bottega', bottega: 'fabbro', da: 0 });
      assert(l0.monete >= botteghe.fabbro.livelli[0] ? povero.status === 200 : povero.status === 409, 'Fabbro L1 con le monete di partenza: ' + JSON.stringify(povero.body).slice(0, 200));
      assert((await post('/api/test/monete', { n: 2000 })).status === 200, 'monete di prova');
      if (povero.status !== 200) assert((await rpg({ t: 'bottega', bottega: 'fabbro', da: 0 })).status === 200, 'Fabbro L1');
      const doppio = await rpg({ t: 'bottega', bottega: 'fabbro', da: 0 });
      assert(doppio.status === 409 && doppio.body.code === 'livello', 'il secondo tocco non paga: ' + JSON.stringify(doppio.body));
      assert(lv((await get('/api/lot')).body, 'banco') === 1, 'Fabbro non al livello 1');
      assert((await rpg({ t: 'bottega', bottega: 'boh', da: 0 })).status === 400, 'bottega sconosciuta');
      // merce: quella di sempre e la vetrina di oggi si comprano, un oggetto del pool che oggi non c'è no
      const oggi = merceBottega('fabbro', Date.now()), delGiorno = oggi.find((m) => m.delGiorno);
      const m0 = (await get('/api/lot')).body.monete;
      const c = await rpg({ t: 'compra', item: delGiorno.id, n: 1 });
      assert(c.status === 200 && c.body.monete === m0 - delGiorno.prezzo, 'vetrina del giorno: ' + JSON.stringify(c.body).slice(0, 200));
      const fuori = botteghe.fabbro.vetrina.pool.find((x) => !oggi.some((m) => m.id === x));
      if (fuori) assert((await rpg({ t: 'compra', item: fuori, n: 1 })).status === 409, 'fuori vetrina');
      // Cantiere: barca al livello 2 → la Tempesta si apre (lo dice il server: il calice dei Templari si prende solo con la Tempesta aperta)
      assert((await post('/api/templari/reliquia', {})).status === 409, 'la Tempesta era già aperta');
      const b = await rpg({ t: 'bottega', bottega: 'cantiere', da: 1 });
      assert(b.status === 200 && lv(b.body, 'molo') === 2, 'barca potenziata: ' + JSON.stringify(b.body).slice(0, 200));
      assert((await post('/api/templari/reliquia', {})).status === 200, 'con la barca potenziata la Tempesta non respinge più');
    });

    const apri = async (viewport, nome) => {
      const pg = await ctx.B.openPage(ctx.browser, `${BASE}/?t=tokL&test=1`, { viewport });
      pages.push(pg); ctx._pages.push(pg);
      await ctx.waitReady(pg.page, 30000);
      await ctx.waitState(pg.page, (s) => s.lot && s.lot.ready && s.porto, 30000);
      const hook = (n, ...a) => pg.page.evaluate(([n, a]) => window.__game.test[n](...a), [n, a]);
      for (const [id, cartello] of [['fabbro', 'FABBRO'], ['alchimista', 'ALCHIMISTA'], ['cantiere', 'CANTIERE']]) {
        const f = mondo(gente.posti[id].fronte);
        await hook('teleport', f.x, f.z);
        await ctx.waitState(pg.page, (s, id) => s.porto.near === id, 8000, id);
        assert((await pg.page.locator('#mzPortoBtn').innerText()).includes(cartello), `bottone ${id}`);
        await pg.page.waitForTimeout(700);
        await ctx.shot(pg.page, `${nome}_${id}`);
      }
      return { pg, page: pg.page, hook };
    };

    await ctx.test('PC: i tre banchi in piazza e al molo, col bottone; A davanti al Fabbro apre MIGLIORA e la vetrina del giorno', async () => {
      const V = await apri(ctx.B.DESKTOP, 'pc');
      const f = mondo(gente.posti.fabbro.fronte);
      await V.hook('teleport', f.x, f.z);
      await ctx.waitState(V.page, (s) => s.porto.near === 'fabbro', 8000);
      await V.page.keyboard.press('KeyE');
      await ctx.waitState(V.page, (s) => s.eroe.loaded && s.eroe.open && s.eroe.view === 'banco', 15000);
      const t = await V.page.locator('#mzEroe').innerText();
      assert(/Fabbro/.test(t) && /Migliora/i.test(t) && /OGGI/.test(t) && /monete/.test(t), 'pannello del Fabbro: ' + t.slice(0, 400));
      await ctx.shot(V.page, 'pc_pannello_fabbro');
      await V.page.keyboard.press('Escape');
      const c = mondo(gente.posti.cantiere.fronte);
      await V.hook('teleport', c.x, c.z);
      await ctx.waitState(V.page, (s) => s.porto.near === 'cantiere', 8000);
      await V.page.keyboard.press('KeyE');
      await ctx.waitState(V.page, (s) => s.eroe.open && s.eroe.view === 'cantiere', 15000);
      const tc = await V.page.locator('#mzEroe').innerText();
      assert(/Cantiere navale/i.test(tc) && /Tempesta/i.test(tc), 'pannello del Cantiere: ' + tc.slice(0, 600));
      await ctx.shot(V.page, 'pc_pannello_cantiere');
      ctx.noErrors(V.pg, 'pc');
    });

    await ctx.test('telefono 390×844: i banchi col bottone, il pannello del Fabbro dentro lo schermo', async () => {
      const V = await apri(ctx.B.IPHONE, 'telefono');
      const f = mondo(gente.posti.fabbro.fronte);
      await V.hook('teleport', f.x, f.z);
      await ctx.waitState(V.page, (s) => s.porto.near === 'fabbro', 8000);
      await V.page.locator('#mzPortoBtn').click();
      await ctx.waitState(V.page, (s) => s.eroe.open && s.eroe.view === 'banco', 15000);
      const box = await V.page.locator('#mzEroe').boundingBox();
      assert(box && box.x >= 0 && box.x + box.width <= 391, 'pannello fuori dallo schermo: ' + JSON.stringify(box));
      await ctx.shot(V.page, 'telefono_pannello_fabbro');
      ctx.noErrors(V.pg, 'telefono');
    });
  } finally {
    for (const p of pages) await p.close().catch(() => {});
    if (dev) { try { process.kill(-dev.pid, 'SIGTERM'); } catch { /* già finito */ } await sleep(500); try { process.kill(-dev.pid, 'SIGKILL'); } catch { /* ok */ } }
    fs.rmSync(persist, { recursive: true, force: true });
  }
}
