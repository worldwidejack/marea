// Lo stesso atlante del mondo, sul ritratto e nelle corse del Borgo. Punto di ancoraggio ai piedi.
import { caricaAtlante } from './atlante.ts';
import type { Atlante } from './atlante.ts';

export function disegnaViaggiatore(g: CanvasRenderingContext2D, a: Atlante, x: number, y: number, scala: number, vista: string, n: number, specchio = false): void {
  const [u, v, w, h, ax, ay] = a.d[`${vista}_camminata_${n}`]!;
  g.save();
  g.imageSmoothingEnabled = false;
  g.translate(Math.round(x), Math.round(y));
  if (specchio) g.scale(-1, 1);
  g.drawImage(a.tex.image as HTMLImageElement, u, v, w, h, Math.round(-ax * scala), Math.round(-ay * scala), Math.round(w * scala), Math.round(h * scala));
  g.restore();
}

export async function volto(): Promise<string> {
  const cv = document.createElement('canvas');
  cv.width = cv.height = 36;
  disegnaViaggiatore(cv.getContext('2d')!, await caricaAtlante('borgo'), 18, 60, 1, 'S', 1);
  return cv.toDataURL();
}
