// Le decorazioni in casa (#414: il giardino è spento): si comprano dal Mercante e vanno nel magazzino di casa come `decor:<id>`, si posano
// con ARREDA come un mobile a terra; quelle che erano posate in giardino passano nel magazzino una volta sola. E il cambio alle monete
// si dice nel rientro una volta sola.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { DECOR } from '@marea/content';
import { newLot, placeDecor } from '../src/economy/actions.ts';
import { DECOR_ID, casaDi, compraDecorazione, decorazioniInCasa, mobile, posaMobile, ritiraMobile } from '../src/economy/casa.ts';
import { lotTemplate } from '../src/economy/cells.ts';
import { checkMonete } from '../src/economy/monete.ts';
import { convertiMonete } from '../src/economy/cambio.ts';
import { rientra } from '../src/economy/rientro.ts';
import { EconomyError } from '../src/economy/types.ts';
import type { LotState } from '../src/economy/types.ts';
import { conMonete } from './monete_util.ts';

const T = lotTemplate()!;
const isErr = (code: string) => (e: unknown) => e instanceof EconomyError && e.code === code && /\p{L}/u.test(e.message);
const lanterna = DECOR.find((d) => d.id === 'lanterna')!;

test('una decorazione è un arredo a terra di una cella (decor:<id>), col nome e il prezzo del catalogo', () => {
  const m = mobile(DECOR_ID + 'lanterna');
  assert.ok(m && m.posto === 'terra' && m.nome === lanterna.nome && m.monete === lanterna.monete && m.categoria === 'decorazioni');
  assert.equal(mobile(DECOR_ID + 'nave_spaziale'), null);
});

test('compraDecorazione: monete spese, nel magazzino di casa; poi si posa con ARREDA e si ritira', () => {
  let lot: LotState = conMonete(newLot('ada', 0, T), lanterna.monete);
  assert.throws(() => compraDecorazione(lot, 'nave_spaziale', 0), isErr('sconosciuto'));
  lot = compraDecorazione(lot, 'lanterna', 0);
  assert.equal(casaDi(lot).magazzino?.[DECOR_ID + 'lanterna'], 1);
  assert.equal(lot.monete, newLot('ada', 0, T).monete);
  assert.equal(checkMonete([lot]), null);
  assert.throws(() => compraDecorazione({ ...lot, monete: 0 }, 'lanterna', 0), isErr('risorse'));
  lot = posaMobile(lot, DECOR_ID + 'lanterna', { cell: [12, 28] }, 0, 0);
  assert.equal(casaDi(lot).arredi?.[0]?.mobile, DECOR_ID + 'lanterna');
  assert.equal(casaDi(lot).magazzino?.[DECOR_ID + 'lanterna'] ?? 0, 0);
  lot = ritiraMobile(lot, casaDi(lot).arredi![0]!.id, 0);
  assert.equal(casaDi(lot).magazzino?.[DECOR_ID + 'lanterna'], 1);
});

test('decorazioniInCasa: quelle posate in giardino passano nel magazzino di casa, una volta sola', () => {
  let lot: LotState = conMonete(newLot('bea', 0, T), 500);
  lot = placeDecor(lot, 'lanterna', [11, 16], 0, 0, lanterna.monete, T);
  lot = placeDecor(lot, 'lanterna', [13, 16], 1, 0, lanterna.monete, T);
  lot = placeDecor(lot, 'barile', [11, 14], 0, 0, 15, T);
  const dopo = decorazioniInCasa(lot);
  assert.deepEqual(dopo.decor, []);
  assert.deepEqual(casaDi(dopo).magazzino, { [DECOR_ID + 'lanterna']: 2, [DECOR_ID + 'barile']: 1 });
  assert.equal(casaDi(dopo).decorDalGiardino, true);
  assert.equal(decorazioniInCasa(dopo), dopo, 'una volta sola');
  // con la flag già messa, una decorazione posata dopo in giardino (le prove con ?giardino=1) resta lì
  const ancora = placeDecor(dopo, 'barile', [11, 14], 0, 0, 15, T);
  assert.equal(decorazioniInCasa(ancora), ancora);
});

test('rientro: il cambio alle monete si dice una volta, anche se mancavi da poco', () => {
  const { monete: _m, ...vecchio } = newLot('cia', 1_000);
  const lot = convertiMonete({ ...vecchio, visto: 1_000 });
  const r1 = rientra(lot, 2_000);
  assert.equal(r1.riepilogo?.cambio, lot.monete, 'la prima volta c’è, anche dopo un secondo');
  assert.equal(r1.lot.cambio?.detto, true);
  const r2 = rientra(r1.lot, 3_000);
  assert.equal(r2.riepilogo, null, 'la seconda no');
  assert.equal(rientra(newLot('dan', 0), 10).riepilogo, null, 'un lotto nuovo non ha cambio');
});
