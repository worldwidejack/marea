import { test } from 'node:test';
import assert from 'node:assert/strict';
import C from '@marea/content/lucciole.json' with { type: 'json' };
import { distanzaLuce, giornoLucciole, nuovoGiro, passoLucciole, percorsoLucciole, verificaLucciole } from '../src/lucciole.ts';

test('La corsa cambia a mezzanotte UTC. Le tre strade si percorrono anche al contrario', () => {
  assert.equal(giornoLucciole(86_399_999), 0);
  assert.equal(giornoLucciole(86_400_000), 1);
  for (let i = 0; i < C.piste.length; i++) {
    const p = percorsoLucciole(i), b = percorsoLucciole(i + C.piste.length);
    assert.deepEqual(p.punti.map(({ x, z }) => [x, z]), b.punti.map(({ x, z }) => [x, z]).reverse());
    assert.notDeepEqual(p.luci, b.luci);
    assert.deepEqual(percorsoLucciole(i), p);
    assert.deepEqual(p.punti[0], { ...p.punti.at(-1), metri: 0 });
  }
});
test('Un tap al centro batte i tocchi a raffica. Il server riproduce il giro al tick', () => {
  for (let i = 0; i < 100; i++) {
    const p = percorsoLucciole(i), g = nuovoGiro(p), spam = nuovoGiro(p);
    while (g.metri < p.lunghezza) passoLucciole(g, distanzaLuce(g) < 0.05);
    while (spam.metri < p.lunghezza) passoLucciole(spam, true);
    assert.equal(g.serie, C.luci);
    assert.ok(g.esiti.every((e) => e === 'centro'));
    assert.equal(spam.serie, 0);
    assert.ok(g.tick < spam.tick);
    assert.equal(verificaLucciole(i, []), spam.tick);
    assert.equal(verificaLucciole(i, g.tocchi), g.tick);
    assert.equal(verificaLucciole(i, spam.tocchi), spam.tick);
  }
});
test('Il server scarta tocchi prima del via, doppi, fuori finestra o oltre il traguardo', () => {
  for (const log of [null, {}, [Number.NaN], [-1], [1.5], [0], [88, 88], [90, 88], [4000], Array(13).fill(1)]) {
    assert.equal(verificaLucciole(0, log), null);
  }
});
