// Le botteghe del Borgo (#414, VISIONE §2): Fabbro, Alchimista, Cantiere navale e baule di casa vendono un livello alla volta in monete
// (il livello resta quello dell'edificio di prima); la barca potenziata apre la Tempesta; Fabbro e Alchimista hanno una vetrina del giorno.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { ARCHIPELAGO, building } from '@marea/content';
import { BOTTEGHE, RPG } from '@marea/content/rpg.ts';
import { newLot } from '../src/economy/actions.ts';
import { checkMonete } from '../src/economy/monete.ts';
import { giornoRoma } from '../src/economy/giorno.ts';
import { EconomyError } from '../src/economy/types.ts';
import { inStanza } from '../src/economy/cells.ts';
import { BOTTEGHE_IDS, livelloBottega, merceBottega, miglioraBottega, prezzoBottega, prossimoLivello, vetrinaBottega } from '../src/rpg/botteghe.ts';
import { applyRpgAction } from '../src/rpg/actions.ts';
import { chestCap } from '../src/rpg/bag.ts';
import { hasItem } from '../src/rpg/items.ts';
import { sbloccoTema, viaggiatore } from '../src/world/temi.ts';
import { conMonete } from './monete_util.ts';

const T0 = Date.UTC(2026, 9, 19, 12);
const isErr = (code: string) => (e: unknown) => e instanceof EconomyError && e.code === code && /\p{L}/u.test(e.message);

test('contenuti: ogni bottega ha i prezzi dei livelli del suo edificio, le vetrine pescano oggetti veri', () => {
  for (const id of BOTTEGHE_IDS) {
    const b = BOTTEGHE[id];
    assert.equal(b.livelli.length, building(b.edificio).levels.length, `${id}: un prezzo per livello`);
    assert.ok(b.livelli.every((n) => Number.isInteger(n) && n >= 0), id);
    for (let i = 1; i < b.livelli.length; i++) assert.ok(b.livelli[i]! > b.livelli[i - 1]!, `${id}: i livelli costano sempre di più`);
    if (b.vetrina) { assert.ok(b.vetrina.posti >= 1 && b.vetrina.posti <= b.vetrina.pool.length, id); assert.ok(b.vetrina.pool.every(hasItem), id); }
  }
  assert.equal(BOTTEGHE.cantiere.livelli[0], 0, 'la barca di serie è gratis');
});

test('miglioraBottega: un livello alla volta in monete; se l’edificio non c’è lo crea (il baule in casa); il massimo si ferma', () => {
  let lot = conMonete(newLot('ada', T0), 5000);
  assert.equal(livelloBottega(lot, 'fabbro'), 0);
  assert.throws(() => miglioraBottega(lot, 'fabbro', 1, T0), isErr('livello'), 'livello vecchio');
  const m0 = lot.monete;
  lot = miglioraBottega(lot, 'fabbro', 0, T0);
  assert.equal(livelloBottega(lot, 'fabbro'), 1);
  assert.equal(lot.monete, m0 - BOTTEGHE.fabbro.livelli[0]!);
  lot = miglioraBottega(miglioraBottega(lot, 'fabbro', 1, T0), 'fabbro', 2, T0);
  assert.equal(livelloBottega(lot, 'fabbro'), 3);
  assert.equal(prossimoLivello('fabbro', 3), null);
  assert.throws(() => miglioraBottega(lot, 'fabbro', 3, T0), isErr('livello'));
  // il baule: nasce in casa e il Forziere ha la sua capienza
  assert.equal(chestCap(lot), 0);
  lot = miglioraBottega(lot, 'baule', 0, T0);
  const baule = lot.buildings.find((b) => b.building === 'forziere')!;
  assert.ok(inStanza(baule.cell), 'il baule sta in casa: ' + JSON.stringify(baule.cell));
  assert.ok(chestCap(lot) > 0);
  assert.equal(checkMonete([lot]), null);
  // senza monete non cambia niente
  const povero = { ...lot, monete: 0 };
  assert.throws(() => miglioraBottega(povero, 'alchimista', 0, T0), isErr('risorse'));
});

test('Cantiere navale: la barca potenziata (livello 2) apre la Tempesta; la forgia usa il livello del Fabbro', () => {
  const tempesta = ARCHIPELAGO.islands.find((i) => i.island === 'tempesta')!.tema!.sblocco;
  let lot = conMonete(newLot('bea', T0), 5000);
  assert.equal(livelloBottega(lot, 'cantiere'), 1, 'la barca di serie');
  assert.equal(sbloccoTema(tempesta, viaggiatore(lot, null)).aperta, false);
  assert.match(sbloccoTema(tempesta, viaggiatore(lot, null)).motivo, /barca/i);
  lot = applyRpgAction(lot, { t: 'bottega', bottega: 'cantiere', da: 1 }, T0);
  assert.equal(livelloBottega(lot, 'cantiere'), 2);
  assert.equal(sbloccoTema(tempesta, viaggiatore(lot, null)).aperta, true);
  // forgia: senza Fabbro no, col Fabbro sì
  assert.throws(() => applyRpgAction(lot, { t: 'forgia', item: 'katana_legno' }, T0), (e: unknown) => isErr('edificio')(e) && /Fabbro/.test((e as Error).message));
  lot = applyRpgAction(lot, { t: 'bottega', bottega: 'fabbro', da: 0 }, T0);
  assert.doesNotThrow(() => applyRpgAction(lot, { t: 'forgia', item: 'katana_legno' }, T0));
});

test('vetrina del giorno: uguale per tutti, cambia coi giorni, si compra solo quello che c’è oggi; la merce di sempre c’è sempre', () => {
  const g = giornoRoma(T0), visti = new Set<string>();
  let cambia = 0;
  for (let d = 0; d < 30; d++) {
    const v = vetrinaBottega('alchimista', g + d);
    assert.deepEqual(v, vetrinaBottega('alchimista', g + d), 'deterministica');
    assert.equal(v.length, BOTTEGHE.alchimista.vetrina!.posti);
    if (JSON.stringify(v) !== JSON.stringify(vetrinaBottega('alchimista', g + d + 1))) cambia++;
    v.forEach((x) => visti.add(x));
  }
  assert.ok(cambia >= 15, `la vetrina cambia troppo poco: ${cambia} su 30`);
  assert.equal(visti.size, BOTTEGHE.alchimista.vetrina!.pool.length, 'in un mese passa tutto il pool');
  const merce = merceBottega('fabbro', T0);
  for (const [id, p] of Object.entries(RPG.bottega)) if (merce.some((m) => m.id === id)) assert.equal(prezzoBottega(T0, id)?.prezzo, p);
  const oggi = merce.find((m) => m.delGiorno)!;
  assert.ok(oggi && oggi.prezzo > 0);
  const fuori = BOTTEGHE.fabbro.vetrina!.pool.find((x) => !merce.some((m) => m.id === x));
  if (fuori) assert.equal(prezzoBottega(T0, fuori), null, 'quello che oggi non c’è non si compra');
  assert.deepEqual(merceBottega('cantiere', T0), []);
});
