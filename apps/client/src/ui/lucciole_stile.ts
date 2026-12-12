import { LIBRO as L, FONT_LIBRO } from './libro_colori.ts';
import { PALETTE as P } from '../render/palette.ts';

export const STILE_LUCCIOLE = `
body.lucciole #ui > :not(#mzLucciole) { display:none !important }
#mzLucciole { position:absolute; inset:0; z-index:48; overflow:hidden; touch-action:none; font:700 17px/1.12 ${FONT_LIBRO}; color:${L.cartaChiara}; font-variant-numeric:lining-nums tabular-nums; -webkit-tap-highlight-color:transparent }
#mzLucciole [hidden] { display:none !important }
#mzLucciole canvas { position:absolute; inset:0; width:100%; height:100%; pointer-events:none }
#mzLucciole button { cursor:pointer; font:inherit; border:2px solid ${L.oroChiaro}; border-radius:14px; background:${L.acquaScura}; color:${L.cartaChiara}; min-height:46px; padding:6px 12px; box-shadow:0 0 0 2px ${L.inchiostro},inset 0 -4px ${P.abisso},0 3px 0 2px ${L.inchiostro}; }
#mzLucciole button:active { transform:translateY(2px) }
#mzLucciole .esci { position:absolute; top:max(14px,env(safe-area-inset-top)); right:14px; width:46px; line-height:1; font-size:26px; border-radius:50%; padding:0 0 4px; z-index:1 }
#mzLucciole .listello { position:absolute; left:50%; transform:translateX(-50%); top:max(14px,env(safe-area-inset-top)); text-align:center; width:min(64%,370px); }
#mzLucciole .orologio { display:flex; background:${L.acquaScura}; border-radius:14px; align-items:center; justify-content:space-between; border:2px solid ${L.oroChiaro}; box-shadow:0 0 0 2px ${L.inchiostro},0 3px ${L.inchiostro}; height:43px; padding:0 14px; }
#mzLucciole .orologio b { font-size:25px }
#mzLucciole .orologio span { color:${P.giallo}; font-size:20px }
#mzLucciole .strada { margin:9px auto; height:7px; background:${L.acquaScura}; border:2px solid ${L.inchiostro}; position:relative; border-radius:6px; }
#mzLucciole .strada i { display:block; height:100%; background:${L.oroChiaro}; border-radius:6px; }
#mzLucciole .strada b { position:absolute; top:-5px; width:4px; height:16px; background:${P.cianoNeon}; box-shadow:0 0 0 1px ${L.inchiostro} }
#mzLucciole .strada b+b { background:${P.rosaNeon} }
#mzLucciole .cartello, #mzLucciole .segnale { position:absolute; text-align:center; left:50%; transform:translateX(-50%); box-sizing:border-box; width:min(420px,91vw); }
#mzLucciole .cartello { bottom:max(5%,calc(12px + env(safe-area-inset-bottom))); background:${L.cartaChiara}; color:${L.inchiostro}; border:3px solid ${L.oro}; border-radius:20px; box-shadow:0 0 0 2px ${L.inchiostro},inset 0 0 0 3px ${L.carta},0 5px 0 2px ${L.inchiostro}; padding:18px 20px 21px; max-height:calc(100% - 102px); overflow:auto; touch-action:pan-y }
#mzLucciole .cartello h2 { font-size:clamp(28px,6.6vw,36px); letter-spacing:-.03em; margin:4px 0 8px; line-height:1; }
#mzLucciole .cartello p { font-weight:500; margin:6px 0 13px; line-height:1.24 }
#mzLucciole .cartello small { display:block; color:${L.acquaScura}; font-size:15px }
#mzLucciole .tempi:not(:empty) { margin-bottom:8px }
#mzLucciole .scie span { min-width:0; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; padding:2px }
#mzLucciole .cartello .riga { display:flex; justify-content:center; gap:11px; margin-top:14px }
#mzLucciole .riga button { flex:1 }
#mzLucciole .riga .vai { font-size:21px; background:${L.rosso}; box-shadow:0 0 0 2px ${L.inchiostro},inset 0 -4px ${L.rossoScuro},0 3px 0 2px ${L.inchiostro}; }
#mzLucciole .tempi div { display:flex; align-items:center; justify-content:space-between; padding:5px 7px; border-top:1px solid ${L.filo}; }
#mzLucciole .tempi .io { background:${L.cartaScura} }
#mzLucciole .tempi span { color:${L.acquaScura} }
#mzLucciole .cartello input { width:95%; padding:6px; margin-top:14px; user-select:text }
#mzLucciole .segnale { bottom:max(9%,calc(14px + env(safe-area-inset-bottom))); width:min(85%,384px); pointer-events:none; }
#mzLucciole .azione, #mzLucciole .esito, #mzLucciole .scie { text-shadow:0 3px ${L.inchiostro}; paint-order:stroke fill; -webkit-text-stroke:4px ${L.inchiostro} }
#mzLucciole .azione { font-size:26px }
#mzLucciole .esito { position:absolute; top:24%; width:100%; text-align:center; font-size:clamp(27px,6vw,40px); color:${P.giallo} }
#mzLucciole .scie { display:flex; justify-content:center; gap:12px; font-size:16px; color:${P.cianoNeon} }
#mzLucciole .scie span+span { color:${P.rosaNeon} }
#mzLucciole .battuta { background:${L.acquaScura}; height:21px; margin:16px auto 10px; border:2px solid ${L.cartaChiara}; border-radius:16px; box-shadow:0 0 0 2px ${L.inchiostro},0 3px 0 2px ${L.inchiostro}; position:relative }
#mzLucciole .battuta i { position:absolute; height:100%; background:${L.oro}; left:50%; transform:translateX(-50%) }
#mzLucciole .battuta i+i { background:${P.giallo}; height:calc(100% + 10px); top:-7px; border:2px solid ${L.inchiostro}; border-radius:5px }
#mzLucciole .battuta b { position:absolute; top:50%; transform:translate(-50%,-50%) rotate(45deg); background:${L.cartaChiara}; border:3px solid ${L.inchiostro}; box-shadow:0 0 0 2px ${P.acquaBassa}; width:18px; height:18px; }
#mzLucciole .ora .azione { color:${P.giallo} }
#mzLucciole .ora .battuta { border-color:${P.giallo} }
@media (max-height:570px) and (orientation:landscape) {
  #mzLucciole .cartello { left:auto; transform:none; right:12px; bottom:10px; width:44%; max-height:calc(100% - 83px); padding:10px 12px 14px; font-size:15px }
  #mzLucciole .cartello h2 { font-size:24px }
  #mzLucciole .segnale { bottom:4px; width:44% }
  #mzLucciole .azione { font-size:21px }
  #mzLucciole .esito { top:28%; font-size:23px }
}
`;
