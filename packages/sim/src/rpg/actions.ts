// Azioni del personaggio sull'isola (POST /api/rpg → DO Lot). Pure: advance(nowMs) prima, poi controlli, EconomyError in italiano, version + 1.
import { PERKS, RECIPES, RPG, spellDef } from '@marea/content/rpg.ts';
import { building } from '@marea/content';
import { advance } from '../economy/advance.ts';
import { hashJson } from '../hash.ts';
import { guadagna, prezzoInMonete, spendi } from '../economy/monete.ts';
import { EconomyError } from '../economy/types.ts';
import type { LotState } from '../economy/types.ts';
import { addTo, available, bagWeight, buildingLevel, chestCap, equipError, fixEquip, removeFrom, stow, takeItems, withEquip } from './bag.ts';
import type { Bag } from './bag.ts';
import { caricoMaxOf, carriedOf, modsOf } from './derived.ts';
import { gainSkillXp, heroOf } from './hero.ts';
import { hasItem, itemDef } from './items.ts';
import { inVendita, offertaLosca, prezzoLosco } from './contrabbando.ts';
import { miglioraBottega, prezzoBottega } from './botteghe.ts';
import { erroreLoadout, pulisciLoadout } from './arena.ts';
import type { EquipSlot, HeroState, ItemDef, RpgAction } from './types.ts';

export { parseRpgAction } from './parse.ts';

const HOUR = 3_600_000;
const err = (code: ConstructorParameters<typeof EconomyError>[0], msg: string): EconomyError => new EconomyError(code, msg);

function needItem(id: string): ItemDef {
  if (!hasItem(id)) throw err('oggetto', 'Oggetto sconosciuto');
  return itemDef(id);
}
/** Dove si prende quello che serve (#414: gli edifici del giardino sono diventati botteghe del Borgo). */
const DOVE: Record<string, string> = { banco: 'il Fabbro del Borgo (livello 1)', alchimia: 'l’Alchimista del Borgo (livello 1)', forziere: 'il baule di casa (dal Fabbro del Borgo)' };
function needBuilding(lot: LotState, id: string): number {
  const lv = buildingLevel(lot, id);
  if (lv < 1) throw err('edificio', `Serve: ${DOVE[id] ?? building(id).nome}`);
  return lv;
}
/** Ripone tutto (zaino, poi Forziere) o lancia 'peso' senza toccare niente. */
function stowAll(lot: LotState, h: HeroState, id: string, n: number): { hero: HeroState; forziere: Bag } {
  const s = stow(lot, h, id, n);
  if (s.perso > 0) throw err('peso', chestCap(lot) > 0 ? 'Zaino e Forziere sono pieni' : 'Zaino troppo pesante: il baule di casa si compra dal Fabbro del Borgo');
  return { hero: s.hero, forziere: s.forziere };
}
/** Toglie i materiali da zaino e Forziere; lancia 'materiale' se ne manca anche uno solo. */
function takeAll(lot: LotState, h: HeroState, cost: Record<string, number>): { hero: HeroState; forziere: Bag } {
  for (const [id, n] of Object.entries(cost)) {
    const have = available(lot, h, id);
    if (have < n) throw err('materiale', `Mancano ${n - have} × ${hasItem(id) ? itemDef(id).nome : id}`);
  }
  let hero = h, forziere = lot.forziere ?? {};
  for (const [id, n] of Object.entries(cost)) ({ hero, forziere } = takeItems({ ...lot, forziere }, hero, id, n));
  return { hero, forziere };
}

function equip(h: HeroState, slot: EquipSlot, id: string | null): HeroState {
  if (id === null) return { ...h, equip: withEquip(h.equip, slot, null) };
  if (slot !== 'magia' && slot !== 'mano') needItem(id);
  const why = equipError(h, slot, id);
  if (why) throw err(why.startsWith('Non hai') ? 'oggetto' : 'equip', why);
  return { ...h, equip: withEquip(h.equip, slot, id) };
}

/** Quante delle `n` preparazioni riescono «doppie» (Capolavoro, Doppia dose): ogni prova è un tiro dal seme dello stato (versione e orologio del
 *  lotto, cosa si prepara), quindi lo stesso stato dà sempre lo stesso risultato. */
function doppie(lot: LotState, cosa: string, n: number, p: number): number {
  if (!(p > 0)) return 0;
  let k = 0;
  for (let i = 0; i < n; i++) {
    // FNV da solo cambia poco tra semi che differiscono per l'ultimo carattere: si rimescola (finale di murmur3) prima di fare il tiro
    let x = hashJson([lot.version, lot.nowMs, cosa, i]);
    x ^= x >>> 16; x = Math.imul(x, 0x85ebca6b); x ^= x >>> 13; x = Math.imul(x, 0xc2b2ae35); x ^= x >>> 16;
    if ((x >>> 0) / 4294967296 < p) k++;
  }
  return k;
}

function forgia(lot: LotState, h: HeroState, id: string, n: number): { hero: HeroState; forziere: Bag; lot: LotState } {
  const it = needItem(id);
  if (!it.forgia) throw err('oggetto', `${it.nome} non si può forgiare`);
  const lv = needBuilding(lot, 'banco');
  if (lv < it.forgia.banco) throw err('livello', `Serve il Fabbro di livello ${it.forgia.banco}`);
  const sconto = Math.max(-0.9, modsOf(h).materialiForgia ?? 0);
  let legno = 0;
  const cost: Record<string, number> = {};
  for (const [c, q] of Object.entries(it.forgia.costo)) {
    const tot = Math.max(1, Math.ceil(q * (1 + sconto))) * n;
    if (c === 'risorsa:legno') legno += tot; else cost[c] = (cost[c] ?? 0) + tot;
  }
  // il Legno non c'è più (#414): lo vende chi forgia, al cambio delle monete (almeno 1 moneta se ne serve)
  const moneteLegno = prezzoInMonete({ legno });
  const lot2 = spendi(lot, moneteLegno); // prima delle monete: se mancano non si tocca niente
  let { hero, forziere } = takeAll(lot, h, cost);
  const doppio = doppie(lot, id, n, modsOf(h).forgiaDoppia ?? 0); // Capolavoro
  ({ hero, forziere } = stowAll({ ...lot, forziere }, hero, id, (n + doppio) * (it.forgia.n ?? 1)));
  hero = gainSkillXp(hero, 'forgiatura', (RPG.xp.forgia ?? 15) * it.forgia.banco * n);
  return { hero, forziere, lot: lot2 };
}

function alchimia(lot: LotState, h: HeroState, ricetta: string, n: number): { hero: HeroState; forziere: Bag } {
  const r = RECIPES.find((x) => x.id === ricetta);
  if (!r) throw err('sconosciuto', 'Ricetta sconosciuta');
  needBuilding(lot, 'alchimia');
  if ((h.skill.alchimia?.lv ?? 0) < r.livello) throw err('livello_skill', `Serve Alchimia ${r.livello}`);
  const cost: Record<string, number> = {};
  for (const [id, q] of Object.entries(r.ingredienti)) cost[id] = q * n;
  let { hero, forziere } = takeAll(lot, h, cost);
  const doppio = doppie(lot, r.id, n, modsOf(h).doppiaDose ?? 0); // Doppia dose
  ({ hero, forziere } = stowAll({ ...lot, forziere }, hero, r.risultato, r.n * (n + doppio)));
  hero = gainSkillXp(hero, 'alchimia', ((RPG.xp.alchimia ?? 12) + r.livello * (RPG.xp.alchimiaPerLivello ?? 0)) * n);
  return { hero, forziere };
}

/** Raccoglie la Serra: ingredienti a rotazione nel Forziere (se c'è), altrimenti nello zaino; quello che non ci sta resta nella Serra. */
function serra(lot: LotState, h: HeroState): { hero: HeroState; forziere: Bag; lot: LotState } {
  const b = lot.buildings.find((x) => x.building === 'serra');
  if (!b || b.level < 1) throw err('edificio', `Serve: ${building('serra').nome}`);
  const items = building('serra').producesItems ?? [];
  const k = Math.floor(b.buffer);
  if (k < 1 || !items.length) return { hero: h, forziere: lot.forziere ?? {}, lot };
  const cap = chestCap(lot);
  let hero = h, forziere = lot.forziere ?? {}, room = cap > 0 ? cap - bagWeight(forziere) : caricoMaxOf(h) - carriedOf(h), taken = 0;
  const off = Math.floor(lot.nowMs / HOUR) % items.length;
  for (; taken < k; taken++) {
    const id = items[(off + taken) % items.length]!;
    const p = hasItem(id) ? itemDef(id).peso : 0;
    if (p > room + 1e-9) break;
    room -= p;
    if (cap > 0) forziere = addTo(forziere, id, 1); else hero = { ...hero, inv: addTo(hero.inv, id, 1) };
  }
  if (taken === 0) throw err('peso', cap > 0 ? 'Il Forziere è pieno' : 'Zaino troppo pesante');
  return { hero, forziere, lot: { ...lot, buildings: lot.buildings.map((x) => (x.id === b.id ? { ...x, buffer: x.buffer - taken } : x)) } };
}

export function applyRpgAction(lot0: LotState, a: RpgAction, nowMs: number): LotState {
  let lot = advance(lot0, nowMs);
  let h = heroOf(lot);
  let forziere = lot.forziere;
  switch (a.t) {
    case 'attributo':
      if (h.scelte < 1) throw err('livello', 'Nessun livello da assegnare');
      h = { ...h, scelte: h.scelte - 1, punti: { ...h.punti, [a.attr]: (h.punti[a.attr] ?? 0) + 1 } };
      break;
    case 'perk': {
      const p = PERKS.find((x) => x.id === a.perk);
      if (!p) throw err('sconosciuto', 'Perk sconosciuto');
      if (h.perk.includes(p.id)) throw err('unico', `Hai già: ${p.nome}`);
      if (h.perkPunti < 1) throw err('perk', 'Nessun punto perk: sali di livello');
      if ((h.skill[p.skill]?.lv ?? 0) < p.livello) throw err('livello_skill', `Serve l'abilità a ${p.livello}`);
      if (p.richiede && !h.perk.includes(p.richiede)) throw err('perk', `Serve prima: ${PERKS.find((x) => x.id === p.richiede)?.nome ?? p.richiede}`);
      h = { ...h, perkPunti: h.perkPunti - 1, perk: [...h.perk, p.id] };
      break;
    }
    case 'equip': h = equip(h, a.slot, a.item); break;
    case 'leggi': {
      const it = needItem(a.item);
      if (it.kind !== 'libro' || !it.insegna) throw err('oggetto', `${it.nome} non è un libro`);
      if ((h.inv[it.id] ?? 0) < 1) throw err('oggetto', `Non hai: ${it.nome}`);
      const s = spellDef(it.insegna);
      if (h.magie.includes(s.id)) throw err('unico', `Conosci già: ${s.nome}`);
      h = { ...h, inv: removeFrom(h.inv, it.id, 1), magie: [...h.magie, s.id], equip: h.equip.magia ? h.equip : { ...h.equip, magia: s.id } };
      break;
    }
    case 'forgia': ({ hero: h, forziere, lot } = forgia(lot, h, a.item, a.n ?? 1)); break;
    case 'alchimia': ({ hero: h, forziere } = alchimia(lot, h, a.ricetta, a.n ?? 1)); break;
    case 'compra': {
      // dal Fabbro (materiali) o dall'Alchimista (ingredienti) del Borgo (#414): la merce di sempre e la vetrina di oggi, aperti a tutti
      const p = hasItem(a.item) ? prezzoBottega(nowMs, a.item) : null;
      if (!p) throw err('oggetto', 'Oggi le botteghe non lo vendono');
      const pagato = spendi(lot, p.prezzo * a.n);
      ({ hero: h, forziere } = stowAll(lot, h, a.item, a.n));
      lot = pagato;
      break;
    }
    case 'deposita': {
      const it = needItem(a.item);
      const cap = chestCap(lot);
      if (cap <= 0) throw err('edificio', `Serve: ${DOVE['forziere']}`);
      if ((h.inv[it.id] ?? 0) < a.n) throw err('oggetto', `Non hai abbastanza: ${it.nome}`);
      const eq = Object.entries(h.equip).filter(([s, id]) => s !== 'magia' && id === it.id).length;
      if ((h.inv[it.id] ?? 0) - a.n < eq) throw err('equip', `Togli prima ${it.nome} dall'equipaggiamento`);
      const f = lot.forziere ?? {};
      if (bagWeight(f) + it.peso * a.n > cap + 1e-9) throw err('peso', 'Il Forziere è pieno: miglioralo per farci stare di più');
      h = { ...h, inv: removeFrom(h.inv, it.id, a.n) };
      forziere = addTo(f, it.id, a.n);
      break;
    }
    case 'preleva': {
      const it = needItem(a.item);
      if (chestCap(lot) <= 0) throw err('edificio', `Serve: ${DOVE['forziere']}`);
      const f = lot.forziere ?? {};
      if ((f[it.id] ?? 0) < a.n) throw err('oggetto', `Nel Forziere non c'è abbastanza: ${it.nome}`);
      if (carriedOf(h) + it.peso * a.n > caricoMaxOf(h) + 1e-9) throw err('peso', 'Zaino troppo pesante');
      h = { ...h, inv: addTo(h.inv, it.id, a.n) };
      forziere = removeFrom(f, it.id, a.n);
      break;
    }
    case 'butta': {
      // gli slot che restano senza l'oggetto si svuotano (fixEquip in fondo): la UI chiede conferma prima
      const it = needItem(a.item);
      if ((h.inv[it.id] ?? 0) < a.n) throw err('oggetto', `Non hai abbastanza: ${it.nome}`);
      h = { ...h, inv: removeFrom(h.inv, it.id, a.n) };
      break;
    }
    case 'serra': ({ hero: h, forziere, lot } = serra(lot, h)); break;
    case 'arena': {
      // il set del duello (docs/ARENA.md §2): solo quello che hai, nello zaino o nel Forziere; non tocca l'equipaggiamento dei dungeon
      const why = erroreLoadout(h, a.loadout, (id) => available(lot, h, id));
      if (why) throw err('equip', why);
      h = { ...h, arena: pulisciLoadout(h, a.loadout, (id) => available(lot, h, id)) };
      break;
    }
    case 'contrabbando': {
      // al Porto: si compra nello zaino, si vende dallo zaino (quello che hai addosso no)
      const it = needItem(a.item);
      if (a.op === 'compra') {
        if (!inVendita(nowMs, it.id)) throw err('oggetto', 'Oggi non lo vende');
        const pagato = spendi(lot, prezzoLosco(it.id) * a.n);
        if (carriedOf(h) + it.peso * a.n > caricoMaxOf(h) + 1e-9) throw err('peso', 'Zaino troppo pesante');
        h = { ...h, inv: addTo(h.inv, it.id, a.n) };
        lot = pagato;
      } else {
        if ((h.inv[it.id] ?? 0) < a.n) throw err('oggetto', `Non hai abbastanza: ${it.nome}`);
        const eq = Object.entries(h.equip).filter(([s, id]) => s !== 'magia' && id === it.id).length;
        if ((h.inv[it.id] ?? 0) - a.n < eq) throw err('equip', `Togli prima ${it.nome} dall'equipaggiamento`);
        const paga = offertaLosca(it.id, a.n);
        if (paga < 1) throw err('oggetto', 'Non vale niente: non lo prende');
        h = { ...h, inv: removeFrom(h.inv, it.id, a.n) };
        lot = guadagna(lot, paga);
      }
      break;
    }
    // le botteghe del Borgo (#414): un livello in più, in monete (il lotto cambia da sé: niente zaino)
    case 'bottega': return miglioraBottega(lot0, a.bottega, a.da, nowMs);
    default: throw err('sconosciuto', 'Azione sconosciuta');
  }
  const out: LotState = { ...lot, version: lot.version + 1, hero: fixEquip(h) };
  if (forziere !== undefined) out.forziere = forziere;
  return out;
}
