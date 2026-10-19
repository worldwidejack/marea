// Le botteghe del Borgo (#414, VISIONE §2): Fabbro, Alchimista, Cantiere navale e il baule di casa al posto degli edifici del giardino.
// Il livello resta quello dell'edificio di prima nel lotto (banco, alchimia, molo, forziere: così forgia, ricette, barca e Forziere non
// cambiano); qui si compra un livello alla volta, in monete e subito. Fabbro e Alchimista vendono la merce di sempre (rpg/balance.json
// `bottega`: materiali dal Fabbro, ingredienti dall'Alchimista) più una vetrina del giorno, uguale per tutti, che cambia a mezzanotte di Roma.
// Puro e deterministico: client e server calcolano la stessa vetrina.
import { ISLANDS, building } from '@marea/content';
import { BOTTEGHE, RPG } from '@marea/content/rpg.ts';
import type { BottegaId } from '@marea/content/rpg.ts';
import { advance } from '../economy/advance.ts';
import { inStanza } from '../economy/cells.ts';
import { giornoRoma } from '../economy/giorno.ts';
import { spendi } from '../economy/monete.ts';
import { createRng } from '../rng.ts';
import { EconomyError } from '../economy/types.ts';
import type { LotState, PlacedBuilding } from '../economy/types.ts';
import { buildingLevel } from './bag.ts';
import { valoreDi } from './contrabbando.ts';
import { hasItem, itemDef } from './items.ts';

export type { BottegaId };
export const BOTTEGHE_IDS: readonly BottegaId[] = ['fabbro', 'alchimista', 'cantiere', 'baule'];

/** Il livello del lotto con questa bottega (= livello dell'edificio di prima che la rappresenta; 0 = mai comprato). */
export const livelloBottega = (lot: LotState, id: BottegaId): number => buildingLevel(lot, BOTTEGHE[id].edificio);
/** Il prossimo livello e quanto costa, o null se sei già al massimo. */
export function prossimoLivello(id: BottegaId, livello: number): { livello: number; monete: number } | null {
  const b = BOTTEGHE[id], max = Math.min(b.livelli.length, building(b.edificio).levels.length);
  return livello < max ? { livello: livello + 1, monete: b.livelli[livello] ?? 0 } : null;
}

/** La cella del template `lotto` per un edificio nuovo di una bottega: lo slot del suo tipo (il baule: quello in casa). */
function cellaPer(edificio: string): [number, number] {
  const slots = (ISLANDS.find((i) => i.id === 'lotto')?.slots ?? []).filter((s) => s.kind === edificio);
  const s = slots.find((x) => inStanza(x.at)) ?? slots[0];
  return s ? [s.at[0], s.at[1]] : [0, 0];
}

/** Compra il livello dopo di una bottega: `da` = il livello che il giocatore vede (doppio tocco o altro dispositivo: niente si paga due volte). */
export function miglioraBottega(lot0: LotState, id: BottegaId, da: number, nowMs: number): LotState {
  const def = BOTTEGHE[id];
  if (!def) throw new EconomyError('sconosciuto', 'Bottega sconosciuta');
  let lot = advance(lot0, nowMs);
  const lv = livelloBottega(lot, id);
  if (da !== lv) throw new EconomyError('livello', 'È già cambiato: guarda com’è adesso');
  const next = prossimoLivello(id, lv);
  if (!next) throw new EconomyError('livello', `${def.nome}: sei già al massimo`);
  lot = spendi(lot, next.monete);
  const b = lot.buildings.find((x) => x.building === def.edificio);
  const buildings: PlacedBuilding[] = b
    ? lot.buildings.map((x) => (x === b ? { ...x, level: next.livello } : x))
    : [...lot.buildings, { id: `${def.edificio}-bottega`, building: def.edificio, level: next.livello, cell: cellaPer(def.edificio), buffer: 0, lastMs: nowMs }];
  // un cantiere di prima sullo stesso edificio (dal giardino) non serve più: il livello l'hai comprato
  const construction = lot.construction && lot.construction.building === def.edificio ? null : lot.construction;
  return { ...lot, version: lot.version + 1, buildings, construction };
}

/** La vetrina del giorno di una bottega (giorno di Roma): `posti` oggetti del pool, quelli col punteggio del giorno più basso. */
export function vetrinaBottega(id: BottegaId, giorno: number): string[] {
  const v = BOTTEGHE[id]?.vetrina;
  if (!v) return [];
  return v.pool
    .map((it) => ({ it, p: createRng(`bottega:${id}:${giorno}:${it}`).next() }))
    .sort((a, b) => a.p - b.p || (a.it < b.it ? -1 : a.it > b.it ? 1 : 0))
    .slice(0, v.posti)
    .map((x) => x.it);
}

export type Merce = { id: string; prezzo: number; delGiorno: boolean };
/** Cosa vende oggi una bottega: la merce di sempre (balance `bottega`: materiali dal Fabbro, ingredienti dall'Alchimista) e la vetrina del giorno. */
export function merceBottega(id: BottegaId, nowMs: number): Merce[] {
  const kind = id === 'fabbro' ? 'materiale' : id === 'alchimista' ? 'ingrediente' : null;
  if (!kind) return [];
  const fissi = Object.entries(RPG.bottega).filter(([it]) => hasItem(it) && itemDef(it).kind === kind).map(([it, prezzo]) => ({ id: it, prezzo, delGiorno: false }));
  const giorno = vetrinaBottega(id, giornoRoma(nowMs)).filter((it) => hasItem(it) && !fissi.some((f) => f.id === it))
    .map((it) => ({ id: it, prezzo: Math.max(1, Math.ceil(valoreDi(it) * BOTTEGHE.ricarico)), delGiorno: true }));
  return [...fissi, ...giorno];
}
/** Chi vende oggi `item` e a quanto (null = oggi nessuna bottega). */
export function prezzoBottega(nowMs: number, item: string): { bottega: BottegaId; prezzo: number } | null {
  for (const b of ['fabbro', 'alchimista'] as const) {
    const m = merceBottega(b, nowMs).find((x) => x.id === item);
    if (m) return { bottega: b, prezzo: m.prezzo };
  }
  return null;
}
