// Tre amici sul server locale. Il tempo è quello ricalcolato dal server, la scia è il log del giro migliore.
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { startWrangler } from '../lib/wrangler.mjs';
import { distanzaLuce, nuovoGiro, passoLucciole, percorsoLucciole, verificaLucciole } from '@marea/sim/lucciole.ts';
import { createApi } from '../../apps/client/src/net/api.ts';

export default async function (ctx) {
  const { assert } = ctx;
  const persist = fs.mkdtempSync(path.join(ctx.OUT, 'lucciole-'));
  const wr = (...args) => execFileSync(process.execPath, [path.join(ctx.ROOT, 'node_modules/wrangler/bin/wrangler.js'), ...args, '--local', '--persist-to', persist], {
    cwd: path.join(ctx.ROOT, 'apps/server'), env: { ...process.env, CI: '1', WRANGLER_SEND_METRICS: 'false' }, timeout: 60000,
  });
  let dev;
  try {
    wr('d1', 'migrations', 'apply', 'DB');
    wr('d1', 'execute', 'DB', '--command', "INSERT INTO persone (id, nome, token, slot) VALUES ('ada', 'Ada', 'tokA', 0), ('bea', 'Bea', 'tokB', 1), ('ciro', 'Ciro', 'tokC', 2)");
    dev = await startWrangler({ distDir: ctx.distDir, persistDir: persist });
    const [ada, bea, ciro] = ['tokA', 'tokB', 'tokC'].map((token) => createApi({ base: dev.url, token }));
    const { giorno, righe } = await ada.lucciole();
    assert.equal(righe.length, 0);
    const g = nuovoGiro(percorsoLucciole(giorno));
    while (g.metri < g.pista.lunghezza) passoLucciole(g, distanzaLuce(g) < 0.1);
    const lento = { giorno, tocchi: [] }, veloce = { giorno, tocchi: g.tocchi };
    const prima = await ada.lot();

    await ctx.test('solo con il proprio link, log valido e percorso di oggi', async () => {
      assert.equal((await fetch(dev.url + '/api/lucciole')).status, 401);
      for (const [corsa, status] of [[{ ...lento, giorno: giorno - 1 }, 409], [{ giorno, tocchi: [-1] }, 400], [{ giorno, tocchi: [1, 1] }, 400], [{ giorno, tocchi: '0' }, 400]]) {
        const esito = await ada.lucciole(corsa).then(() => 200, (e) => e.status);
        assert.equal(esito, status);
      }
      assert.equal((await bea.lucciole()).righe.length, 0);
    });

    await ctx.test('il server decide identità e tempo, a parità vince il primo', async () => {
      const a = await ada.lucciole({ ...lento, id: 'bea', tick: 1 });
      assert.equal(a.righe[0].id, 'ada');
      assert.equal(a.righe[0].tick, verificaLucciole(giorno, []));
      await ciro.lucciole(veloce);
      const b = await bea.lucciole(veloce);
      assert.equal(b.righe.map((v) => v.nome).join(), 'Ciro,Bea,Ada');
      assert.equal(b.righe[0].tick, g.tick);
      assert.equal(b.righe[0].tocchi.join(), g.tocchi.join());
    });

    await ctx.test('un solo miglior giro a testa, scie condivise, monete e storia invariate', async () => {
      await ada.lucciole(veloce);
      await ada.lucciole(lento);
      const b = await bea.lucciole();
      assert.equal(b.righe.map((v) => v.nome).join(), 'Ciro,Bea,Ada');
      assert.equal(b.righe[2].tick, g.tick);
      assert.equal(b.righe[2].tocchi.join(), g.tocchi.join());
      const dopo = await ada.lot();
      assert.equal(dopo.monete, prima.monete);
      assert.equal(JSON.stringify(dopo.storia), JSON.stringify(prima.storia));
    });
  } finally {
    await dev?.close();
    fs.rmSync(persist, { recursive: true, force: true });
  }
}
