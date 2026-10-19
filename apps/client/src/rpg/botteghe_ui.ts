// Le botteghe del Borgo nei pannelli GDR (#414, VISIONE §2): il livello comprato in monete (MIGLIORA, azione `bottega`), la merce di sempre e
// la vetrina del giorno di Fabbro e Alchimista (azione `compra`), il Cantiere navale con la barca. I numeri: rpg/botteghe.json; la logica:
// @marea/sim/rpg/botteghe.ts (la stessa del server).
import { BOTTEGHE } from '@marea/content/rpg.ts';
import { ARCHIPELAGO, building } from '@marea/content';
import { available } from '@marea/sim/rpg/bag.ts';
import { finoAMezzanotte } from '@marea/sim/rpg/contrabbando.ts';
import { livelloBottega, merceBottega, prossimoLivello } from '@marea/sim/rpg/botteghe.ts';
import type { BottegaId } from '@marea/sim/rpg/botteghe.ts';
import { hasItem, itemDef } from '@marea/sim/rpg/items.ts';
import { el } from '../ui/style.ts';
import { button, iconOf, sec } from './items_ui.ts';
import type { View } from './items_ui.ts';
import { whereTo } from './forge.ts';

const ADESSO = (): number => Date.now();
const durata = (ms: number): string => { const m = Math.max(1, Math.round(ms / 60_000)); return m >= 60 ? `${Math.floor(m / 60)} h ${m % 60} min` : `${m} min`; };
/** Cosa dà un livello, in una riga. */
function cosaDa(id: BottegaId, livello: number): string {
  if (id === 'fabbro') return livello === 1 ? 'forgi legno, bronzo e ferro' : livello === 2 ? 'anche argento, oro e vetro' : 'anche ossa di mostro e meteorite';
  if (id === 'alchimista') return livello === 1 ? 'prepari le pozioni' : `livello ${livello} del tavolo`;
  if (id === 'baule') return `ci stanno ${[100, 250, 600][livello - 1] ?? '?'} kg`;
  const b = building('molo').levels[livello - 1]?.boatSpeed ?? 1, tempesta = ARCHIPELAGO.islands.find((i) => i.island === 'tempesta')?.tema?.sblocco;
  const apre = tempesta?.tipo === 'molo' && tempesta.livello === livello ? ' · apre la Tempesta' : '';
  return `barca +${Math.round((b - 1) * 100)} % di velocità${apre}`;
}

/** Il livello della bottega e il bottone per il prossimo (MIGLIORA, in monete; due tocchi non pagano due volte: `da`). */
export function renderLivello(v: View, out: HTMLElement, id: BottegaId): void {
  const def = BOTTEGHE[id], lv = livelloBottega(v.lot, id), next = prossimoLivello(id, lv);
  out.appendChild(sec(def.nome, lv ? `livello ${lv}` : 'non ancora'));
  const box = el('div', 'mz-rp-det'); box.dataset['bottega'] = id;
  if (lv) box.appendChild(el('p', '', `Adesso: ${cosaDa(id, lv)}.`));
  if (next) {
    box.appendChild(el('p', '', `Livello ${next.livello}: ${cosaDa(id, next.livello)}.`));
    const b = button(`bottega:${id}`, lv ? 'Migliora' : 'Comincia', `${next.monete} monete`, 'green', v.busy || v.lot.monete < next.monete,
      () => v.act({ t: 'bottega', bottega: id, da: lv }, () => `${def.nome}: livello ${next.livello}!`));
    b.dataset['act'] = 'bottega';
    box.appendChild(b);
    if (v.lot.monete < next.monete) box.appendChild(el('p', 'mz-rp-bad', `Ti mancano ${next.monete - v.lot.monete} monete`));
  } else box.appendChild(el('p', 'mz-rp-ok', 'Sei al massimo.'));
  out.appendChild(box);
}

/** La merce di oggi: quella di sempre e la vetrina del giorno (cambia a mezzanotte). */
export function renderMerce(v: View, out: HTMLElement, id: 'fabbro' | 'alchimista'): void {
  const now = v.ctx.api.serverNow?.() ?? ADESSO(), merce = merceBottega(id, now);
  out.appendChild(sec('In vendita', `${v.lot.monete} monete`));
  out.appendChild(el('p', 'mz-rp-note', `La vetrina del giorno cambia fra ${durata(finoAMezzanotte(now))}.`));
  for (const m of merce) {
    if (!hasItem(m.id)) continue;
    const it = itemDef(m.id), have = available(v.lot, v.hero, m.id);
    const head = el('div', 'mz-rp-row info'); head.dataset['shop'] = m.id;
    const t = el('span', 't'); t.append(el('span', 'n', m.delGiorno ? `${it.nome} · OGGI` : it.nome), el('span', 'q', `${m.prezzo} monete l'uno · hai ${have}`));
    head.append(iconOf(it, 24), t);
    if (m.delGiorno) head.dataset['oggi'] = '1';
    out.appendChild(head);
    const r = el('div', 'mz-row');
    for (const n of m.delGiorno ? [1] : [1, 5]) {
      const tot = m.prezzo * n;
      const b = button(`compra:${m.id}:${n}`, `Compra ${n}`, `${tot} monete`, n === 1 ? 'green' : 'ghost', v.busy || v.lot.monete < tot,
        () => v.act({ t: 'compra', item: m.id, n }, (l) => `Comprato: ${n} × ${it.nome} ${whereTo(v, l, m.id)}`));
      b.dataset['act'] = 'compra';
      r.appendChild(b);
    }
    out.appendChild(r);
  }
}

/** Il Cantiere navale: la barca (il livello del Molo di prima) e cosa dà il prossimo. */
export function renderCantiere(v: View, out: HTMLElement): void {
  out.appendChild(el('p', 'mz-rp-note', 'Mastro Chiodo rinforza scafi e allunga vele. Con la barca potenziata la tempesta non ti respinge più.'));
  renderLivello(v, out, 'cantiere');
}
