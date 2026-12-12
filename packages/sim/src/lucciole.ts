// Corsa delle lucciole. Un solo gesto per luce. Il server ricostruisce distanza, serie e tempo dai tick dei tocchi.
import C from '@marea/content/lucciole.json' with { type: 'json' };
import { DT } from './constants.ts';
import { createRng } from './rng.ts';

export const giornoLucciole = (ms: number): number => Math.floor(ms / 86_400_000);
export type Percorso = ReturnType<typeof percorsoLucciole>;
export type Giro = {
  pista: Percorso; metri: number; tick: number; spinta: number; scatto: number; serie: number;
  esiti: ('centro' | 'presa' | 'presto' | 'persa')[]; tocchi: number[];
};

export function percorsoLucciole(giorno: number) {
  const rng = createRng('lucciole:' + giorno);
  const pista = C.piste[giorno % C.piste.length]!;
  const inverso = Math.floor(giorno / C.piste.length) % 2 === 1;
  let lunghezza = 0;
  const via = inverso ? [...pista.via].reverse() : pista.via;
  const punti = via.map((p, i) => {
    const x = p[0]!, z = p[1]!, prima = via[i - 1] ?? p;
    const dx = x - prima[0]!, dz = z - prima[1]!;
    lunghezza += Math.sqrt(dx * dx + dz * dz);
    return { x, z, metri: lunghezza };
  });
  const passo = (lunghezza - 2 * C.margine) / (C.luci - 1);
  const luci = Array.from({ length: C.luci }, (_, i) => C.margine + passo * i + (2 * rng.next() - 1) * C.variazione);
  return { nome: pista.nome, inverso, punti, lunghezza, luci };
}

export function nuovoGiro(pista: Percorso): Giro {
  return { pista, metri: 0, tick: 0, spinta: 0, scatto: 0, serie: 0, esiti: [], tocchi: [] };
}

/** Positivo prima della prossima lucciola. Dopo l'ultima non si accettano più tocchi. */
export function distanzaLuce(g: Giro): number {
  return (g.pista.luci[g.esiti.length] ?? Infinity) - g.metri;
}

/** Il tocco si può anticipare solo durante l'avvicinamento. Un errore consuma quella luce. */
export function passoLucciole(g: Giro, tocco: boolean): void {
  if (g.metri >= g.pista.lunghezza) return;
  const d = distanzaLuce(g);
  if (d < -C.raggio) {
    g.esiti.push('persa'); g.serie = 0;
  } else if (tocco && d <= C.anticipo) {
    g.tocchi.push(g.tick);
    if (d > C.raggio) {
      g.esiti.push('presto'); g.serie = 0;
    } else {
      g.esiti.push(Math.abs(d) <= C.centro ? 'centro' : 'presa');
      g.serie++;
      g.scatto = C.durata;
      g.spinta = C.scatto * (1 - Math.abs(d) / C.raggio) + C.serie * Math.min(g.serie, C.serieMax);
    }
  }
  g.metri = Math.min(g.pista.lunghezza, g.metri + (C.corsa + (g.scatto > 0 ? g.spinta : 0)) * DT);
  if (g.scatto > 0) g.scatto--;
  g.tick++;
}

export function verificaLucciole(giorno: number, tocchi: unknown): number | null {
  if (!Number.isSafeInteger(giorno) || giorno < 0 || !Array.isArray(tocchi) || tocchi.length > C.luci) return null;
  if (!tocchi.every((t, i) => Number.isSafeInteger(t) && t >= 0 && (!i || t > tocchi[i - 1]))) return null;
  const g = nuovoGiro(percorsoLucciole(giorno));
  while (g.metri < g.pista.lunghezza) {
    const t = tocchi[g.tocchi.length];
    if (t < g.tick) return null;
    passoLucciole(g, t === g.tick);
  }
  return g.tocchi.length === tocchi.length ? g.tick : null;
}
