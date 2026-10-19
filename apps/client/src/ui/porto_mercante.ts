// Mercante del Porto (#63), corpo del pannello: cappelli (prova sul tuo avatar, COMPRA, INDOSSA) e decorazioni (COMPRA → nel magazzino
// di casa, si posano con ARREDA, #414; con ?giardino=1 posate sull'isola, nella cella libera più vicina a casa) e colori esclusivi della barca (#107: prova sulla tua barca, COMPRA, poi SCAFO o
// VELA). Le esclusive del Mercante (avatar.json / decor.json `mercante: true`) in cima.
// Tutto deciso dal server: monete (#414), posseduti, celle. Fa parte del chunk dei pannelli del Porto (ui/porto_ui.ts).
import { AVATAR, DECOR } from '@marea/content';
import { DECOR_ID, barcaDi, casaDi, cellsOf, decorCellError, defaultTemplate, possiedeColore } from '@marea/sim';
import type { LotState } from '@marea/sim';
import type { Look } from '@marea/protocol';
import { ApiError, mancaText, moneteText } from '../net/api.ts';
import type { PortoCtx } from '../game/porto.ts';
import { el } from './style.ts';
import { resIcon } from './icons.ts';
import { FLAGS } from '../flags.ts';

export type Tab = 'cappelli' | 'decor' | 'barca';
export const TABS: readonly Tab[] = ['cappelli', 'decor', 'barca'];
export type Note = { id: string; text: string; bad: boolean } | null;
/** `provaBarca`: id del colore esclusivo che si sta provando sullo scafo (#107). */
export type MercanteState = { tab: Tab; prova: number | null; provaBarca: string | null; note: Note; busy: boolean };

const HATS = AVATAR.cappelli.map((h, i) => ({ ...h, i })).filter((h) => h.monete > 0).sort((a, b) => Number(!!b.mercante) - Number(!!a.mercante) || a.monete - b.monete);
const DECORS = [...DECOR].sort((a, b) => Number(!!b.mercante) - Number(!!a.mercante) || a.monete - b.monete);
const COLORI = AVATAR.barca.colori.filter((k) => k.mercante).sort((a, b) => a.monete - b.monete);

/** Cella libera per una decorazione: sabbia/erba del template, la più vicina allo spawn di casa ma non attaccata (lì si arriva). */
export function cellaLibera(lot: LotState): [number, number] | null {
  const t = defaultTemplate();
  if (!t) return null;
  const casa = cellsOf(t, 'P')[0] ?? [0, 0];
  const ok = [...cellsOf(t, 'g'), ...cellsOf(t, '.')].filter((c) => !decorCellError(lot, c, t) && Math.max(Math.abs(c[0] - casa[0]), Math.abs(c[1] - casa[1])) >= 2);
  ok.sort((a, b) => Math.hypot(a[0] - casa[0], a[1] - casa[1]) - Math.hypot(b[0] - casa[0], b[1] - casa[1]) || a[1] - b[1] || a[0] - b[0]);
  return ok[0] ?? null;
}

const errText = (e: unknown): string => {
  if (e instanceof ApiError && e.manca) return (e.manca.monete ?? 0) > 0 ? moneteText(e.manca.monete ?? 0) : `${e.message}: ${mancaText(e.manca)}`;
  return e instanceof ApiError ? e.message : 'Qualcosa non va, riprova';
};

/** Il corpo del pannello. `redraw` ridisegna (dopo ogni azione). */
export function mercanteBody(ctx: PortoCtx, st: MercanteState, redraw: () => void): HTMLElement {
  const lot = ctx.getLot(), monete = lot?.monete ?? null, online = !!ctx.api?.enabled && !!lot;
  const owned = (id: string) => (lot?.posseduti ?? []).includes(id);
  const body = el('div'); body.dataset['panel'] = 'mercante';
  const tabs = el('div', 'mz-pt-tabs');
  for (const [id, nome] of [['cappelli', 'CAPPELLI'], ['decor', 'DECORAZIONI'], ['barca', 'BARCA']] as const) {
    const b = el('button', 'mz-pt-tab', nome); b.type = 'button'; b.dataset['tab'] = id; b.setAttribute('aria-pressed', String(st.tab === id));
    b.addEventListener('click', () => { st.tab = id; st.note = null; redraw(); });
    tabs.appendChild(b);
  }
  body.appendChild(tabs);
  if (!online) body.appendChild(el('div', 'mz-pt-miss', 'Per comprare serve il tuo link personale: chiedilo a Jack'));

  const price = (n: number) => { const s = el('span', 'pr' + (monete !== null && monete < n ? ' no' : '')); s.append(resIcon('monete', 16), String(n)); return s; };
  const act = (text: string, nav: string, cls: string, disabled: boolean, fn: () => void) => {
    const b = el('button', 'mz-pt-act ' + cls, text); b.type = 'button'; b.dataset['act'] = nav; b.disabled = disabled || st.busy;
    b.addEventListener('click', () => { if (!b.disabled && !st.busy) fn(); });
    return b;
  };
  const noteFor = (id: string): HTMLElement | null => (st.note && st.note.id === id ? el('div', 'mz-pt-miss' + (st.note.bad ? '' : ' ok'), st.note.text) : null);
  const busyRun = async (id: string, fn: () => Promise<string>) => {
    st.busy = true; st.note = null; redraw();
    try { st.note = { id, text: await fn(), bad: false }; } catch (e) { st.note = { id, text: errText(e), bad: true }; }
    st.busy = false; redraw();
  };

  if (st.tab === 'cappelli') {
    for (const h of HATS) {
      const mine = owned(h.id), worn = ctx.me?.look.cappello === h.i;
      const row = el('div', 'mz-pt-row' + (st.prova === h.i ? ' sel' : '')); row.dataset['item'] = h.id;
      const nm = el('button', 'nm'); nm.type = 'button'; nm.dataset['act'] = 'prova'; nm.title = 'Provalo sul tuo avatar';
      nm.append(el('b', '', h.nome), el('small', h.mercante ? 'tag' : 'tag dim', h.mercante ? 'ESCLUSIVA' : mine ? 'già tuo' : 'si trova anche nell’editor'));
      nm.addEventListener('click', () => { st.prova = st.prova === h.i ? null : h.i; ctx.setLook({ ...(ctx.me?.look ?? DEFAULT), cappello: st.prova ?? (ctx.me?.look.cappello ?? 0) }); redraw(); });
      row.append(nm, price(h.monete));
      if (mine) row.appendChild(act(worn ? 'ADDOSSO' : 'INDOSSA', 'indossa', 'green', worn || !online, () => void busyRun(h.id, async () => {
        const l: Look = { ...(ctx.me?.look ?? DEFAULT), cappello: h.i };
        await ctx.api!.look(l);
        if (ctx.me) ctx.me.look = l;
        st.prova = null; ctx.setLook(l);
        return `${h.nome}: ti sta benissimo`;
      })));
      else row.appendChild(act('COMPRA', 'compra', '', !online, () => {
        if (monete !== null && monete < h.monete) { st.note = { id: h.id, text: moneteText(h.monete - monete), bad: true }; redraw(); return; }
        void busyRun(h.id, async () => { const l = await ctx.api!.buyHat(h.id); ctx.setLot(l); return `${h.nome}: è tuo! Premi INDOSSA`; });
      }));
      body.appendChild(row);
      const n = noteFor(h.id); if (n) body.appendChild(n);
    }
  } else if (st.tab === 'barca') {
    const mia = barcaDi(ctx.me?.look);
    const usa = (k: (typeof COLORI)[number], dove: 'scafo' | 'vela') => void busyRun(k.id, async () => {
      const b = await ctx.api!.barca({ ...mia, [dove]: k.id });
      if (ctx.me) ctx.me.look = { ...ctx.me.look, barca: b };
      st.provaBarca = null; ctx.world.setBarca(b);
      return `${k.nome}: ${dove === 'scafo' ? 'scafo ridipinto' : 'vela nuova'}`;
    });
    for (const k of COLORI) {
      const mine = possiedeColore(lot, k.id);
      const row = el('div', 'mz-pt-row' + (st.provaBarca === k.id ? ' sel' : '')); row.dataset['item'] = k.id;
      const nm = el('button', 'nm'); nm.type = 'button'; nm.dataset['act'] = 'prova'; nm.title = 'Provalo sulla tua barca';
      const chip = el('span', 'mz-pt-chip'); chip.style.background = k.hex;
      const b = el('b'); b.append(chip, k.nome);
      nm.append(b, el('small', mine ? 'tag dim' : 'tag', mine ? 'tuo: per scafo e vela' : 'ESCLUSIVA · scafo o vela'));
      nm.addEventListener('click', () => { st.provaBarca = st.provaBarca === k.id ? null : k.id; ctx.world.setBarca(st.provaBarca ? { ...mia, scafo: k.id } : mia); redraw(); });
      row.appendChild(nm);
      if (mine) {
        row.append(act('SCAFO', 'scafo', 'green mini', !online || mia.scafo === k.id, () => usa(k, 'scafo')), act('VELA', 'vela', 'green mini', !online || mia.vela === k.id, () => usa(k, 'vela')));
      } else {
        row.append(price(k.monete), act('COMPRA', 'compra', '', !online, () => {
          if (monete !== null && monete < k.monete) { st.note = { id: k.id, text: moneteText(k.monete - monete), bad: true }; redraw(); return; }
          void busyRun(k.id, async () => { const l = await ctx.api!.buyColore(k.id); ctx.setLot(l); return `${k.nome}: è tuo! Premi SCAFO o VELA`; });
        }));
      }
      body.appendChild(row);
      const n = noteFor(k.id); if (n) body.appendChild(n);
    }
  } else {
    for (const d of DECORS) {
      // senza giardino (#414) le decorazioni stanno in casa: nel magazzino o posate con ARREDA
      const quante = FLAGS.giardino ? lot?.decor.filter((x) => x.decor === d.id).length ?? 0 : (casaDi(lot).magazzino?.[DECOR_ID + d.id] ?? 0) + (casaDi(lot).arredi ?? []).filter((a) => a.mobile === DECOR_ID + d.id).length;
      const row = el('div', 'mz-pt-row'); row.dataset['item'] = d.id;
      const nm = el('div', 'nm');
      nm.append(el('b', '', d.nome), el('small', d.mercante ? 'tag' : 'tag dim', [d.mercante ? 'ESCLUSIVA' : '', quante ? `ne hai ${quante}` : ''].filter(Boolean).join(' · ') || (FLAGS.giardino ? 'per la tua isola' : 'per la tua casa')));
      row.append(nm, price(d.monete), act('COMPRA', 'compra', '', !online, () => {
        if (monete !== null && monete < d.monete) { st.note = { id: d.id, text: moneteText(d.monete - monete), bad: true }; redraw(); return; }
        void busyRun(d.id, async () => {
          if (!FLAGS.giardino) { const l = await ctx.api!.casa('decor', { id: d.id }); ctx.setLot(l); return `${d.nome}: è nel magazzino di casa. La posi con ARREDA`; }
          const cur = ctx.getLot(); const cell = cur ? cellaLibera(cur) : null;
          if (!cell) throw new ApiError(409, 'Sulla tua isola non c’è più posto per le decorazioni');
          const l = await ctx.api!.decor(d.id, cell, 0); ctx.setLot(l);
          return `${d.nome}: consegnata vicino a casa. Toccala sull’isola per spostarla`;
        });
      }));
      body.appendChild(row);
      const n = noteFor(d.id); if (n) body.appendChild(n);
    }
  }
  return body;
}
const DEFAULT: Look = { pelle: 2, capelli: 0, coloreCapelli: 0, vestito: 0, cappello: 1 };
