// I banchi delle botteghe del Borgo (#414, VISIONE §2): Fabbro, Alchimista e Cantiere navale. Segnaposto procedurali a colori di palette,
// in un pezzo a parte caricato dopo l'avvio (game/porto.ts lo importa con import(): tetto del JS iniziale, TECH §5). Davanti verso −Z.
import * as THREE from 'three';
import { M, P, merged, painted } from '../render/island_parts.ts';

/** Banco del Fabbro (#414, davanti verso −Z): bancone scuro, incudine, forgia di pietra con la brace, cappa e camino, attrezzi appesi, tenda
 *  a strisce grigio scuro con la mantovana arancio. */
export function fabbroGeometry(): THREE.BufferGeometry {
  const p: THREE.BufferGeometry[] = [];
  p.push(painted(new THREE.BoxGeometry(1.6, 0.9, 0.8), P.legnoScuro, M(-0.4, 0.45, -0.2)), painted(new THREE.BoxGeometry(1.7, 0.08, 0.9), P.legno, M(-0.4, 0.94, -0.2)));
  // incudine sul ceppo, davanti a destra
  p.push(painted(new THREE.CylinderGeometry(0.28, 0.32, 0.55, 8), P.legno, M(0.85, 0.28, -0.55)), painted(new THREE.BoxGeometry(0.28, 0.22, 0.24), P.roccia, M(0.85, 0.66, -0.55)));
  p.push(painted(new THREE.BoxGeometry(0.62, 0.14, 0.3), P.pietraScura, M(0.85, 0.84, -0.55)), painted(new THREE.ConeGeometry(0.12, 0.3, 6), P.pietraScura, M(1.27, 0.84, -0.55, 0, 0, -Math.PI / 2)));
  // forgia: base di pietra, brace, cappa e camino
  p.push(painted(new THREE.BoxGeometry(1.0, 0.85, 0.9), P.pietra, M(0.75, 0.43, 0.5)), painted(new THREE.BoxGeometry(0.75, 0.06, 0.65), P.arancio, M(0.75, 0.88, 0.5)));
  for (const [x, z] of [[0.6, 0.4], [0.9, 0.6], [0.75, 0.5]] as const) p.push(painted(new THREE.BoxGeometry(0.16, 0.08, 0.16), P.rossoNeon, M(x, 0.93, z)));
  p.push(painted(new THREE.BoxGeometry(1.0, 0.45, 0.9), P.pietraScura, M(0.75, 1.75, 0.5)), painted(new THREE.BoxGeometry(0.38, 1.3, 0.38), P.pietraScura, M(0.75, 2.6, 0.5)));
  for (const x of [-1.15, 0.2]) p.push(painted(new THREE.BoxGeometry(0.12, 2.4, 0.12), P.legnoScuro, M(x, 1.2, -0.55)), painted(new THREE.BoxGeometry(0.12, 2.6, 0.12), P.legnoScuro, M(x, 1.3, 0.75)));
  for (let i = 0; i < 4; i++) p.push(painted(new THREE.BoxGeometry(0.36, 0.06, 1.6), i % 2 ? P.pietraScura : P.roccia, M(-0.98 + i * 0.36, 2.5, 0.1, -0.2, 0, 0)));
  p.push(painted(new THREE.BoxGeometry(1.5, 0.2, 0.05), P.arancio, M(-0.45, 2.3, -0.68))); // la mantovana arancio come la brace
  // martelli, tenaglie e una spada sul banco
  p.push(painted(new THREE.BoxGeometry(0.05, 0.4, 0.05), P.legno, M(-0.9, 1.5, -0.62)), painted(new THREE.BoxGeometry(0.2, 0.09, 0.09), P.roccia, M(-0.9, 1.72, -0.62)));
  p.push(painted(new THREE.BoxGeometry(0.05, 0.4, 0.05), P.legno, M(-0.55, 1.5, -0.62)), painted(new THREE.BoxGeometry(0.16, 0.08, 0.08), P.pietraScura, M(-0.55, 1.72, -0.62)));
  p.push(painted(new THREE.BoxGeometry(0.9, 0.04, 0.08), P.pietraChiara, M(-0.45, 1.0, -0.35, 0, 0.2, 0)), painted(new THREE.BoxGeometry(0.08, 0.05, 0.26), P.giallo, M(-0.05, 1.0, -0.27, 0, 0.2, 0)));
  return merged(p);
}
/** Banco dell'Alchimista (#414, davanti verso −Z): bancone con boccette colorate, scaffale dietro con i barattoli, calderone fumante, tenda
 *  viola e verde. */
export function alchimistaGeometry(): THREE.BufferGeometry {
  const p: THREE.BufferGeometry[] = [];
  p.push(painted(new THREE.BoxGeometry(2.2, 0.9, 0.75), P.legno, M(0, 0.45, -0.2)), painted(new THREE.BoxGeometry(2.3, 0.08, 0.85), P.legnoChiaro, M(0, 0.94, -0.2)));
  const boccette: [number, string][] = [[-0.85, P.acqua], [-0.6, P.rosaNeon], [-0.35, P.verdeNeon], [0.15, P.giallo], [0.4, P.violaNeon], [0.65, P.rosso]];
  for (const [x, c] of boccette) p.push(painted(new THREE.CylinderGeometry(0.08, 0.1, 0.22, 6), c, M(x, 1.09, -0.3)), painted(new THREE.BoxGeometry(0.06, 0.08, 0.06), P.legnoChiaro, M(x, 1.24, -0.3)));
  // scaffale dietro con i barattoli
  p.push(painted(new THREE.BoxGeometry(2.0, 1.8, 0.3), P.legnoScuro, M(0, 0.9, 0.7)));
  for (const y of [0.75, 1.25, 1.75]) {
    p.push(painted(new THREE.BoxGeometry(2.0, 0.05, 0.36), P.legno, M(0, y - 0.15, 0.52)));
    for (let i = 0; i < 6; i++) p.push(painted(new THREE.BoxGeometry(0.16, 0.22, 0.16), [P.erbaChiara, P.cianoNeon, P.arancio, P.rosaNeon, P.erba, P.sabbiaChiara][(i + Math.round(y * 4)) % 6]!, M(-0.8 + i * 0.32, y - 0.01, 0.5)));
  }
  // calderone sul fuoco, davanti a destra, con la schiuma verde
  p.push(painted(new THREE.CylinderGeometry(0.42, 0.34, 0.5, 8), P.neroCaldo, M(1.45, 0.35, -0.55)), painted(new THREE.CylinderGeometry(0.36, 0.36, 0.06, 8), P.verdeNeon, M(1.45, 0.6, -0.55)));
  for (const [x, z] of [[1.3, -0.5], [1.55, -0.62]] as const) p.push(painted(new THREE.IcosahedronGeometry(0.09, 0), P.erbaChiara, M(x, 0.7, z)));
  for (const a of [0, 2.1, 4.2]) p.push(painted(new THREE.BoxGeometry(0.08, 0.12, 0.3), P.arancio, M(1.45 + Math.cos(a) * 0.25, 0.06, -0.55 + Math.sin(a) * 0.25, 0, a, 0)));
  for (const [x, z] of [[-1.15, -0.55], [1.15, -0.55], [-1.15, 0.9], [1.15, 0.9]] as const) p.push(painted(new THREE.BoxGeometry(0.12, z < 0 ? 2.4 : 2.7, 0.12), P.legnoScuro, M(x, z < 0 ? 1.2 : 1.35, z)));
  for (let i = 0; i < 6; i++) p.push(painted(new THREE.BoxGeometry(0.44, 0.06, 1.75), i % 2 ? P.erbaScura : P.viola, M(-1.1 + i * 0.44, 2.55, 0.17, -0.2, 0, 0)));
  return merged(p);
}
/** Cantiere navale (#414, davanti verso −Z): lo scafo di una barca a rovescio sui cavalletti, assi impilate, una sega e un remo, una
 *  tettoia di legno su quattro pali. */
export function cantiereGeometry(): THREE.BufferGeometry {
  const p: THREE.BufferGeometry[] = [];
  // cavalletti e scafo rovesciato (chiglia in alto)
  for (const x of [-0.9, 0.9]) p.push(painted(new THREE.BoxGeometry(0.12, 0.7, 1.2), P.legnoScuro, M(x, 0.35, 0.2)), painted(new THREE.BoxGeometry(0.2, 0.08, 1.3), P.legno, M(x, 0.72, 0.2)));
  p.push(painted(new THREE.BoxGeometry(2.6, 0.35, 1.1), P.acquaProfonda, M(0, 0.95, 0.2)), painted(new THREE.BoxGeometry(2.3, 0.3, 0.8), P.legnoChiaro, M(0, 1.26, 0.2)));
  p.push(painted(new THREE.BoxGeometry(2.4, 0.12, 0.14), P.legnoScuro, M(0, 1.45, 0.2)), painted(new THREE.ConeGeometry(0.42, 0.7, 4), P.acquaProfonda, M(1.55, 1.05, 0.2, 0, 0, -Math.PI / 2)));
  p.push(painted(new THREE.BoxGeometry(2.62, 0.06, 1.12), P.sabbiaChiara, M(0, 0.79, 0.2)));
  // assi impilate e attrezzi
  for (let i = 0; i < 4; i++) p.push(painted(new THREE.BoxGeometry(1.8, 0.08, 0.3), i % 2 ? P.legno : P.legnoChiaro, M(-0.2 + (i % 2) * 0.1, 0.05 + i * 0.09, -0.75)));
  p.push(painted(new THREE.BoxGeometry(0.05, 1.5, 0.12), P.legnoChiaro, M(-1.45, 0.75, -0.4, 0, 0, 0.15)), painted(new THREE.BoxGeometry(0.06, 0.4, 0.22), P.legnoChiaro, M(-1.55, 1.45, -0.4, 0, 0, 0.15)));
  p.push(painted(new THREE.BoxGeometry(0.5, 0.03, 0.14), P.pietraChiara, M(0.6, 0.38, -0.78)), painted(new THREE.BoxGeometry(0.14, 0.08, 0.1), P.rosso, M(0.32, 0.4, -0.78)));
  // tettoia
  for (const [x, z] of [[-1.5, -0.6], [1.5, -0.6], [-1.5, 1.0], [1.5, 1.0]] as const) p.push(painted(new THREE.BoxGeometry(0.14, 2.6, 0.14), P.legnoScuro, M(x, 1.3, z)));
  p.push(painted(new THREE.BoxGeometry(3.3, 0.1, 2.0), P.legno, M(0, 2.65, 0.2, -0.12, 0, 0)), painted(new THREE.BoxGeometry(3.4, 0.16, 0.12), P.legnoScuro, M(0, 2.55, -0.72)));
  return merged(p);
}
