// I corridori e le lucciole si proiettano sulla strada vera del Borgo. Anche dietro i festoni il ritmo si legge.
import { Vector3 } from 'three';
import type { Camera } from 'three';
import type { Giro, Percorso } from '@marea/sim/lucciole.ts';
import { distanzaLuce } from '@marea/sim/lucciole.ts';
import C from '@marea/content/lucciole.json' with { type: 'json' };
import type { Atlante } from '../sprite/atlante.ts';
import { disegnaViaggiatore } from '../sprite/viaggiatore.ts';
import { PALETTE as P } from '../render/palette.ts';

export function punto(p: Percorso, metri: number) {
  const fine = p.punti.findIndex((q, i) => i > 0 && q.metri >= metri);
  const i = fine < 0 ? p.punti.length - 1 : fine;
  const a = p.punti[i - 1]!, b = p.punti[i]!;
  const k = Math.min(1, Math.max(0, (metri - a.metri) / (b.metri - a.metri)));
  return { x: a.x + (b.x - a.x) * k, z: a.z + (b.z - a.z) * k };
}

function stella(g: CanvasRenderingContext2D, x: number, y: number, r: number, c: string) {
  g.fillStyle = c;
  const a = Math.round(x), b = Math.round(y);
  g.fillRect(a - r, b - 3 * r, 2 * r, 6 * r);
  g.fillRect(a - 3 * r, b - r, 6 * r, 2 * r);
}

function lucciola(g: CanvasRenderingContext2D, x: number, y: number, s: number, t: number) {
  g.save();
  g.translate(Math.round(x), Math.round(y)); g.scale(s, s);
  const box = (c: string, a: number, b: number, w: number, h: number) => { g.fillStyle = c; g.fillRect(a, b, w, h); };
  g.globalAlpha = 0.18; box(P.giallo, -7, -4, 14, 9); box(P.arancio, -5, -6, 10, 13);
  g.globalAlpha = 1;
  const alto = Math.sin(t * 19) > 0 ? 2 : 0;
  box(P.neroCaldo, -2, -4, 4, 7); box(P.neroCaldo, -3, -1, 6, 3);
  for (const x of [-6, 2]) {
    box(P.abisso, x - 1, -3 - alto, 6, 4);
    box(P.acquaBassa, x, -3 - alto, 4, 3);
    box(P.pietraChiara, x, -3 - alto, 3, 1);
  }
  box(P.giallo, -2, -1, 4, 3); box(P.sabbiaChiara, -1, -1, 2, 2); box(P.arancio, -1, 2, 2, 1);
  g.restore();
}

export function animazioneTitolo(cv: HTMLCanvasElement, a: Atlante): void {
  const g = cv.getContext('2d')!, fermo = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const frame = () => {
    if (!cv.isConnected) return;
    if (cv.offsetWidth && !document.hidden) {
      const t = performance.now() / 1000;
      g.clearRect(0, 0, cv.width, cv.height);
      g.fillStyle = P.abisso; g.fillRect(18, 93, 43, 5);
      disegnaViaggiatore(g, a, 39, 95, 1.6, 'SE', fermo ? 1 : 1 + Math.floor(t * 9) % 6);
      lucciola(g, 70 + 4 * Math.sin(t * 2), 34 + Math.sin(t * 3) * 7, 1, t);
      stella(g, 12, 45, 1, P.giallo); stella(g, 61, 13, 1, P.sabbiaChiara);
    }
    if (!fermo) window.setTimeout(frame, 100);
  };
  frame();
}

export type Ombra = { nome: string; giro: Giro; tocchi: number[] };
const VISTE = ['S', 'SSE', 'SE', 'ESE', 'E', 'ENE', 'NE', 'NNE', 'N'];

export function luciInPista(cv: HTMLCanvasElement, cam: Camera, quota: (x: number, z: number) => number, a: Atlante) {
  const g = cv.getContext('2d')!, v = new Vector3();
  const ridotto = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let w = 0, h = 0, k = 1;
  function proietta(p: Percorso, m: number, y = 0) {
    const q = punto(p, m);
    v.set(q.x, quota(q.x, q.z) + y, q.z).project(cam);
    return { x: (1 + v.x) * w / 2, y: (1 - v.y) * h / 2 };
  }
  function corridore(s: Giro, m: number, t: number, ombra: number, nome: string, fermo: boolean) {
    const p = s.pista;
    const qui = proietta(p, m), da = proietta(p, m - 0.48), a1 = proietta(p, m + 0.48);
    const ang = Math.atan2(a1.x - da.x, (a1.y - da.y) * 1.25);
    const fronte = fermo || m >= p.lunghezza;
    const vista = fronte ? 'SE' : VISTE[Math.round(Math.abs(ang) * 8 / Math.PI)]!;
    const indice = fronte ? 1 : 1 + Math.floor(m * 2.45) % 6;
    const spinta = s.scatto / C.durata, y = qui.y - (ridotto ? 0 : 17 * k * Math.sin(spinta * Math.PI));
    const colore = ombra === 1 ? P.cianoNeon : P.rosaNeon;
    const x = qui.x + (ombra ? (ombra === 1 ? -1 : 1) * 52 * k : 0);
    g.save();
    g.fillStyle = P.neroCaldo; g.globalAlpha = 0.55;
    g.beginPath(); g.ellipse(x, qui.y, 15 * k, 5 * k, 0, 0, 2 * Math.PI); g.fill();
    g.globalAlpha = ombra ? 0.58 : 1;
    if (ombra) {
      g.fillStyle = colore; g.fillRect(x - 14 * k, qui.y - 2, 28 * k, 3);
    } else if (spinta && !ridotto) {
      for (let i = 1; i < 15; i++) {
        const q = proietta(p, m - i * 0.18);
        g.globalAlpha = (1 - i / 16) * Math.min(1, spinta * 3);
        stella(g, q.x + 10 * Math.sin(i * 5 + t * 9), q.y - k * (10 + 12 * Math.cos(i * 3 + t * 5)), i % 4 ? 1 : 2, i % 3 ? P.giallo : P.sabbiaChiara);
      }
      g.globalAlpha = 1;
    }
    disegnaViaggiatore(g, a, x, y, (fronte ? 2.15 : 1.7) * k, vista, indice, !fronte && ang < 0);
    if (nome) {
      g.globalAlpha = 1; g.font = 'bold 14px MzAlegreya,serif'; g.textAlign = 'center';
      g.lineWidth = 4; g.lineJoin = 'round'; g.strokeStyle = P.neroCaldo; g.fillStyle = colore;
      g.strokeText(nome, x, y - 106 * k, 90); g.fillText(nome, x, y - 106 * k, 90);
    }
    g.restore();
  }
  return (s: Giro, ombre: Ombra[], t: number, pronto: boolean, lampo: number) => {
    w = cv.clientWidth; h = cv.clientHeight;
    const dpi = Math.min(devicePixelRatio, 2);
    if (cv.width !== Math.round(w * dpi) || cv.height !== Math.round(h * dpi)) {
      cv.width = Math.round(w * dpi); cv.height = Math.round(h * dpi);
      g.setTransform(dpi, 0, 0, dpi, 0, 0);
    }
    k = Math.min(1.45, Math.max(0.7, h / 780));
    g.clearRect(0, 0, w, h);
    const m = s.metri, p = s.pista, centro = proietta(p, m);
    for (let j = Math.floor(m / 0.75) + 1; j * 0.75 < Math.min(p.lunghezza, m + 17); j++) {
      const q = proietta(p, j * 0.75);
      g.globalAlpha = Math.min(1, (m + 17 - j * 0.75) / 8);
      g.fillStyle = P.ombraCalda; g.fillRect(q.x - 3, q.y - 2, 6, 6);
      g.fillStyle = j % 3 ? P.sabbiaChiara : P.giallo; g.fillRect(q.x - 2, q.y - 2, 4, 4);
    }
    g.globalAlpha = 1;
    for (const [i, d] of p.luci.entries()) {
      if (i < s.esiti.length || d > m + 18) continue;
      const q = proietta(p, d), y = q.y - 22 * k + 5 * Math.sin(t * 5);
      g.fillStyle = P.arancio; g.fillRect(q.x - 7, q.y - 2, 14, 4);
      lucciola(g, q.x, y, Math.ceil(2 * k), t);
      stella(g, q.x + 20 * Math.cos(t * 4), y - 20, 1, P.sabbiaChiara);
    }
    if (!pronto) {
      const d = Math.abs(distanzaLuce(s));
      if (d < 7) {
        const r = (27 + 14 * d) * k;
        for (let i = 0; i < 28; i++) {
          const u = Math.PI * i / 14, x = centro.x + r * Math.cos(u), y = centro.y + r * 0.64 * Math.sin(u);
          g.fillStyle = P.abisso; g.fillRect(x - 3, y - 3, 6, 6);
          g.fillStyle = d <= C.raggio ? P.giallo : P.acquaBassa; g.fillRect(x - 2, y - 2, 4, 4);
        }
      }
      for (const [i, o] of ombre.entries()) corridore(o.giro, o.giro.metri, t, i + 1, o.nome, false);
    }
    corridore(s, m, t, 0, '', pronto);
    if (lampo > 0 && !ridotto) {
      g.globalAlpha = lampo;
      for (let i = 0; i < 18; i++) {
        const u = i * Math.PI / 9, r = (1.3 - lampo) * (75 + (i % 3) * 26) * k;
        stella(g, centro.x + r * Math.cos(u), centro.y - 36 * k + r * Math.sin(u), i % 3 ? 1 : 2, i % 2 ? P.giallo : P.sabbiaChiara);
      }
      g.globalAlpha = 1;
    }
  };
}
