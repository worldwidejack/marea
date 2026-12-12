// Una prova dal titolo, sulla strada del Porto. Si sposta solo la camera, la storia e la posizione in rete restano ferme.
import type { ClassificaLucciole } from '@marea/protocol';
import C from '@marea/content/lucciole.json' with { type: 'json' };
import { distanzaLuce, giornoLucciole, nuovoGiro, passoLucciole, percorsoLucciole, verificaLucciole } from '@marea/sim/lucciole.ts';
import { TICK_HZ } from '@marea/sim/constants.ts';
import { musica, sbloccaAudio, suona } from '../audio/ponte.ts';
import type { Home } from '../avvio/home.ts';
import type { Api } from '../net/api.ts';
import type { Aspetto } from '../render/aspetto.ts';
import type { Renderer } from '../render/scene.ts';
import type { GameWorld } from './world.ts';
import type { Porto } from './porto.ts';
import { SFIDA } from '../flags.ts';
import { caricaAtlante } from '../sprite/atlante.ts';
import { registerStateProvider, registerTestHook } from '../test/testapi.ts';
import { el } from '../ui/style.ts';
import { animazioneTitolo, luciInPista, punto } from '../ui/lucciole_vista.ts';
import type { Ombra } from '../ui/lucciole_vista.ts';
import { STILE_LUCCIOLE } from '../ui/lucciole_stile.ts';

export type Corsa = { attiva(): boolean; frame(ora: number, dt: number, t: number): void };
type Opzioni = { root: HTMLElement; world: GameWorld; renderer: Renderer; vis(): Aspetto | null; api: Api | null; me: string; home: Home; porto: Porto };
type Riga = ClassificaLucciole['righe'][number];
const tempo = (tick: number) => (tick / TICK_HZ).toFixed(2).replace('.', ',') + ' s';
const via = (giorno: number, tocchi: number[]) => [giorno, ...tocchi].join('.');
const qui = () => giornoLucciole(Date.now());

function leggi(giorno: number, dati: string, nome: string): Riga | null {
  if (!/^\d+(\.\d+)*$/.test(dati) || dati.length > 100) return null;
  const [del, ...tocchi] = dati.split('.').map(Number);
  const tick = del === giorno ? verificaLucciole(giorno, tocchi) : null;
  return tick === null ? null : { nome, id: '', tick, tocchi };
}

export async function preparaCorsa(o: Opzioni): Promise<Corsa | undefined> {
  const { root, world, renderer, home, api, me } = o, cam = renderer.diorama;
  const atlante = await caricaAtlante('borgo');
  if (!home.aperta()) return;
  const banner = root.querySelector<HTMLButtonElement>('[data-home=lucciole]')!;
  animazioneTitolo(banner.querySelector('canvas')!, atlante);
  const stile = el('style', '', STILE_LUCCIOLE); document.head.append(stile);
  const box = el('div'); box.id = 'mzLucciole'; box.hidden = true;
  const cv = el('canvas'), esci = el('button', 'esci', '×');
  esci.setAttribute('aria-label', 'Torna al titolo');
  const top = el('div', 'listello'), orologio = el('div', 'orologio'), timer = el('b'), prese = el('span');
  const strada = el('div', 'strada'), io = el('i'), scie = el('div', 'scie');
  orologio.append(timer, prese); strada.append(io); top.append(orologio, strada, scie);
  const carta = el('div', 'cartello'), dove = el('small'), titolo = el('h2'), testo = el('p'), tempi = el('div', 'tempi');
  const info = el('small'), riga = el('div', 'riga'), avvia = el('button', 'vai'), copia = el('button', '', 'Sfida amici');
  const url = el('input'); url.readOnly = true; url.setAttribute('aria-label', 'Link alla scia');
  riga.append(avvia, copia); carta.append(dove, titolo, testo, tempi, info, riga, url);
  const segnale = el('div', 'segnale'), azione = el('div', 'azione'), esito = el('div', 'esito'), battuta = el('div', 'battuta');
  const bersaglio = el('i'), centro = el('i'), cursore = el('b');
  const scala = C.anticipo * 1.6;
  bersaglio.style.width = 100 * C.raggio / scala + '%'; centro.style.width = 100 * C.centro / scala + '%';
  battuta.append(bersaglio, centro, cursore); segnale.append(azione, battuta);
  box.append(cv, top, esito, segnale, carta, esci);
  root.append(box);
  const disegna = luciInPista(cv, renderer.camera, world.groundY, atlante);
  const chiave = 'marea:lucciole:' + (me || 'ospite');
  let giorno = qui(), gara = nuovoGiro(percorsoLucciole(giorno)), fase: 'titolo' | 'pronto' | 'corsa' | 'fine' = 'titolo';
  let locale: Riga | null = null, link: Riga | null = null, online: Riga[] = [], ombre: Ombra[] = [];
  let ultimo = 0, acc = 0, lampo = 0, messaggio = 0, tocco = false, sessione = 0, stopTest = false;
  let aspetto: Aspetto | null = null;
  const attiva = () => fase !== 'titolo';
  const video = root.querySelector('video');
  let precedente = world.camFissa;

  function classifica() {
    tempi.replaceChildren();
    const righe = [...online];
    if (!righe.some((r) => r.id === me) && locale && !api) righe.push(locale);
    righe.sort((a, b) => a.tick - b.tick);
    for (const [i, r] of righe.entries()) {
      if (i >= 3 && r.id !== me) continue;
      const tua = r.id === me || r === locale;
      const voce = el('div', tua ? 'io' : '');
      voce.append(el('b', '', (i + 1) + '. ' + (tua ? 'Tu' : r.nome)), el('span', '', tempo(r.tick)));
      tempi.append(voce);
    }
    if (fase === 'pronto') {
      if (link) info.textContent = 'Scia da battere · ' + tempo(link.tick);
      else if (SFIDA && SFIDA !== 'oggi') info.textContent = 'Scia non disponibile. Prova il giro di oggi.';
      else if (righe.length) info.textContent = 'I migliori tempi di oggi';
    }
  }

  async function sincronizza(salva: boolean) {
    if (!api) return;
    const id = ++sessione;
    try {
      const lista = await api.lucciole(salva ? { giorno, tocchi: gara.tocchi } : undefined);
      if (id !== sessione) return;
      if (lista.giorno !== giorno) { info.textContent = 'Controlla la data del dispositivo per la classifica di oggi.'; return; }
      online = lista.righe;
      info.textContent = salva ? 'Classifica di oggi' : 'Apri la pista per primo';
      classifica();
    } catch {
      if (id === sessione) info.textContent = giorno !== qui() ? 'È cambiato il giorno. Riapri la corsa.' : 'Classifica non raggiungibile. Puoi correre lo stesso.';
    }
  }

  function mostraScheda(fine: boolean) {
    carta.hidden = false; segnale.hidden = true; esito.textContent = ''; scie.replaceChildren();
    dove.textContent = gara.pista.nome + (gara.pista.inverso ? ' · al contrario' : ' · dal molo');
    titolo.textContent = fine ? tempo(gara.tick) : 'Corsa delle lucciole';
    avvia.textContent = fine ? 'Riprova' : 'Parti';
    testo.textContent = fine
      ? 'Lucciole ' + raccolte() + '/' + C.luci + ' · Centri perfetti ' + gara.esiti.filter((e) => e === 'centro').length
      : 'Corri in automatico. Tocca quando il rombo entra nel giallo per scattare. Su PC usa Spazio.';
    info.textContent = api ? 'Carico la classifica…' : 'Il tuo record resta su questo dispositivo';
    url.hidden = true; copia.hidden = !fine; copia.textContent = 'Sfida amici';
    if (fine) {
      const migliorato = !locale || gara.tick < locale.tick;
      if (migliorato) {
        locale = { id: me, nome: 'Tu', tick: gara.tick, tocchi: gara.tocchi };
        try { localStorage.setItem(chiave, via(giorno, gara.tocchi)); } catch { info.textContent = 'Record solo per questa sessione'; }
      }
      const contro = ombre[0];
      if (contro) {
        const rivale = verificaLucciole(giorno, contro.tocchi)!;
        const distacco = tempo(Math.abs(gara.tick - rivale));
        if (contro.tocchi === link?.tocchi) dove.textContent = gara.tick === rivale ? 'Pari al centesimo!' : gara.tick < rivale ? 'Hai vinto per ' + distacco + '!' : 'Ti mancano ' + distacco + ' per il pari';
        else if (contro.nome === 'Il tuo record') dove.textContent = gara.tick === rivale ? 'Record eguagliato' : gara.tick < rivale ? 'Migliorato di ' + distacco : 'A ' + distacco + ' dal tuo record';
        else dove.textContent = gara.tick === rivale ? 'Pari con ' + contro.nome : distacco + (gara.tick < rivale ? ' davanti a ' : ' dietro a ') + contro.nome;
      } else if (migliorato) dove.textContent = 'Nuovo record personale';
    }
    classifica(); void sincronizza(fine);
  }

  function apri() {
    if (attiva()) return;
    giorno = qui(); online = []; ombre = []; lampo = 0;
    gara = nuovoGiro(percorsoLucciole(giorno)); fase = 'pronto'; precedente = world.camFissa;
    link = leggi(giorno, SFIDA, 'Rivale');
    try { locale = leggi(giorno, localStorage.getItem(chiave) ?? '', 'Il tuo record'); } catch { locale = null; }
    video?.pause(); document.body.classList.add('lucciole'); box.hidden = false;
    world.frozen = true; world.avatar.visible = false;
    cam.blocca?.({ yaw: Math.PI / 6, pitch: 44 * Math.PI / 180, dist: 19, fov: 34 });
    world.camFissa = () => punto(gara.pista, gara.metri + (fase === 'corsa' ? 0.9 : 0));
    centra();
    mostraScheda(false);
  }
  function centra() {
    const p = punto(gara.pista, 0); cam.follow(p.x, 0.5, p.z); cam.snap?.();
  }
  function chiudi() {
    if (!attiva()) return;
    fase = 'titolo'; sessione++; box.hidden = true; document.body.classList.remove('lucciole');
    world.avatar.visible = true; world.camFissa = precedente;
    cam.blocca?.(null); cam.follow(world.avatar.state.x, 0.5, world.avatar.state.z); cam.snap?.();
    aspetto?.forzaFase(null); aspetto?.forzaMeteo(null); aspetto = null;
    musica.set('auto'); void video?.play().catch(() => {});
    root.querySelector<HTMLButtonElement>('[data-home=gioca]')?.focus({ preventScroll: true });
  }
  function parti() {
    if (fase !== 'pronto' && fase !== 'fine') return;
    if (giorno !== qui()) { chiudi(); apri(); return; }
    gara = nuovoGiro(gara.pista); centra();
    carta.hidden = true; segnale.hidden = false;
    scie.replaceChildren(); strada.replaceChildren(io);
    ombre = [];
    const mio = online.find((r) => r.id === me);
    const record = mio && (!locale || mio.tick < locale.tick) ? mio : locale;
    for (const r of [link, ...online.filter((x) => x.id !== me), record]) {
      if (!r || ombre.length >= 2 || ombre.some((v) => v.tocchi.join() === r.tocchi.join())) continue;
      const nome = r === record ? 'Il tuo record' : r.nome;
      ombre.push({ nome, giro: nuovoGiro(gara.pista), tocchi: r.tocchi });
      strada.append(el('b')); scie.append(el('span', '', nome + ' · ' + tempo(r.tick)));
    }
    fase = 'corsa'; stopTest = false; tocco = false; acc = lampo = messaggio = 0; ultimo = performance.now();
    sbloccaAudio(); musica.set('gara'); suona('via');
  }
  function raccolte() { return gara.esiti.filter((e) => e === 'centro' || e === 'presa').length; }
  function passo() {
    for (const o of ombre) passoLucciole(o.giro, o.tocchi[o.giro.tocchi.length] === o.giro.tick);
    const n = gara.esiti.length;
    passoLucciole(gara, tocco); tocco = false;
    if (gara.esiti.length > n) {
      const e = gara.esiti[n]!;
      esito.textContent = ({ centro: 'Perfetto!', presa: 'Scatto!', presto: 'Troppo presto', persa: 'Mancata' })[e] + (gara.serie > 1 ? ' ×' + gara.serie : '');
      messaggio = 0.62;
      if (gara.serie) { lampo = 1; suona(e === 'centro' ? 'moneta' : 'raccolto', gara.serie / C.luci); }
      else suona('plop');
    }
    if (gara.metri >= gara.pista.lunghezza) {
      fase = 'fine'; musica.set('auto'); suona('arrivo'); mostraScheda(true);
    }
  }
  function frame(ora: number, dt: number, t: number) {
    if (!aspetto && o.vis()) {
      aspetto = o.vis(); aspetto?.forzaFase(0.671); aspetto?.forzaMeteo('sereno');
    }
    if (fase === 'corsa' && !stopTest && !document.hidden) {
      acc += Math.min(0.25, Math.max(0, (ora - ultimo) / 1000)) * TICK_HZ;
      while (acc >= 1 && fase === 'corsa') { acc--; passo(); }
      lampo = Math.max(0, lampo - dt * 2.4); messaggio -= dt;
      if (messaggio <= 0) esito.textContent = '';
    }
    ultimo = ora;
    const d = distanzaLuce(gara), adesso = Math.abs(d) <= C.raggio;
    azione.textContent = adesso ? 'Tocca!' : isFinite(d) ? 'Punta al centro' : 'Al molo!';
    segnale.classList.toggle('ora', adesso);
    cursore.hidden = !isFinite(d); cursore.style.left = Math.min(100, 50 + 50 * d / scala) + '%';
    timer.textContent = tempo(gara.tick); prese.textContent = '✦ ' + raccolte() + ' / ' + C.luci;
    io.style.width = 100 * gara.metri / gara.pista.lunghezza + '%';
    ombre.forEach((v, i) => { (strada.children[i + 1] as HTMLElement).style.left = 100 * v.giro.metri / gara.pista.lunghezza + '%'; });
    const qui = punto(gara.pista, gara.metri);
    world.update(1, dt, t); o.porto.update(dt, qui); aspetto?.update(Date.now(), t, qui);
    renderer.render(1, t); disegna(gara, ombre, t, fase !== 'corsa', lampo);
  }

  box.onpointerdown = (e) => {
    e.stopPropagation();
    if (fase === 'corsa' && e.target !== esci && e.button === 0) { e.preventDefault(); tocco = true; }
  };
  esci.onclick = chiudi; avvia.onclick = parti;
  copia.onclick = async () => {
    const testo = location.origin + '/?lucciole=' + via(giorno, gara.tocchi);
    try { await navigator.clipboard.writeText(testo); copia.textContent = 'Link copiato'; }
    catch { url.value = testo; url.hidden = false; url.select(); }
  };
  home.sfida(apri, (e) => {
    if (!attiva()) return false;
    if (e.type === 'keydown' && !e.repeat) {
      if (e.key === 'Escape') chiudi();
      else if (e.code === 'Space' || e.key === 'Enter') {
        if (fase !== 'corsa' && e.target instanceof HTMLButtonElement && box.contains(e.target)) return true;
        e.preventDefault(); if (fase === 'corsa') tocco = true; else parti();
      }
    }
    return true;
  });
  registerStateProvider('lucciole', () => ({ fase, giorno, tick: gara.tick, raccolte: raccolte(), esiti: gara.esiti, tocchi: gara.tocchi, ombre: ombre.length, righe: online.length }));
  registerTestHook('luccioleFinoA', (n) => {
    if (fase !== 'corsa') return;
    stopTest = true;
    while (fase === 'corsa' && gara.tick < Number(n)) { tocco = distanzaLuce(gara) <= 0.05; passo(); }
    const p = punto(gara.pista, gara.metri + 0.9); cam.follow(p.x, 0.5, p.z); cam.snap?.();
  });
  void home.chiusa.then(() => { box.remove(); stile.remove(); });
  return { attiva, frame };
}
