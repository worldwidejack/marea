---
progetto: MAREA
stato: attivo
aggiornato: 2026-11-09
dettaglio: _MEMORIA.md
rimasti: PG finale nel banco online con 8 direzioni e camminata (S, E, N); mancano 5 camminate
primo_passo: Jack: gira il link del banco al gruppo; Claude: altre camminate se arrivano generazioni
---
## Siamo arrivati a
9 nov, sera: **camminata del PG finale** (south, east, north, 6 fotogrammi, 3 generazioni, saldo 3 su 40) e **PG nel banco online** (artifact https://claude.ai/artifact/YFMuBTgatJ813rP5KtiAFd, v13, gruppo «PixelLab» → «Il PG (camicia e zaino)»). Mancano le camminate di SE, NE e delle viste a specchio (si specchiano). **Prossimo passo**: Jack manda il link al gruppo.

9 nov: **8 direzioni del PG finale fatte** (`create-character-v3` da `maglia_camicia_zaino.png`, 1 generazione, id abe35896-244c-4134-9381-7f38371651e0; foglio `_banco/pg_normale/finale/_8direzioni.png`, ramo `jack/banco-pixel`). Saldo 6 su 40. **Prossimo passo**: camminata (1 generazione a direzione: prima south, east, north), poi il PG nel banco online.

5 nov, sera: **ha vinto Maglietta + jeans**; aggiunti camicia di lino e zaino con PixelLab (`edit-image-pixen`, 2 generazioni, ne restano 7): `_banco/pg_normale/finale/maglia_camicia_zaino.png`, ramo `jack/banco-pixel`. **Prossimo passo**: ok di Jack allo sprite, poi 8 direzioni e camminata (7 generazioni potrebbero non bastare).

5 nov, pomeriggio: **6 PG finalisti, tavola del voto pronta** (`_banco/pg_normale/_TAVOLA_voto.png`, testo in `voto/messaggio.txt`). Alti: maglietta + jeans, ragazzo della fascia. Birba: gilet + zaino, cargo. Jack: zaino, Lino ligure. Voto: 5 punti a testa, regola di Alti approvata da Jack. Jack la manda sul gruppo.

5 nov, dopo: Jack «va bene la direzione… LEGGERMENTE più creativo/esploratore». **Giro 3**: zaino, cappello, gilet, occhialoni (binocolo scartato: troppi dettagli sul petto). Confronto `_banco/pg_normale/_CONFRONTO_esploratore.png`, in Diorama. Domanda nella Lanterna, id 4jbm84 (9vrcfu ritirata). 15 generazioni usate oggi, ne restano 13. **Prossimo passo**: la scelta di Jack va al gruppo (2 su 3), poi 8 direzioni e camminata.

5 nov: **4 PG «persona normale» da davanti con PixelLab** (Jack sul ragazzo della fascia di Riccardo: «è troppo combattente… lo farei più persona normale»; Birba d'accordo): camicia, salopette, maglione, maglietta, da testo, 64 px. 10 generazioni, ne restano 18. Confronto `_banco/pg_normale/_CONFRONTO_davanti.png` sul ramo `jack/banco-pixel` (pushato), in Diorama. Domanda nella Lanterna, id 9vrcfu. **Prossimo passo**: la scelta di Jack va al gruppo (2 su 3), poi 8 direzioni e camminata.

4 nov: **la bambola di pezza di Riccardo e i 3 di birbasan nel banco** (stesso link, in testa alle reference del PG, 29 in tutto). Da oggi ogni `autore_cosa.png` in `_banco/reference_pg/fogli/` entra da solo (Jack: «permetti sempre anche agli altri di fare tutto»). Riccardo invitato come editor dell'artifact sul suo account Claude (4/11, da accettare): potrà ripubblicare da solo. birbasan: manca la sua email.

3 nov, notte tardi: Jack sul 5 da immagine: «non mi piace, il mozzo con pixellab è venuto molto meglio… forse meglio text to pixel». **Due prove da testo** (Pixen con le impostazioni del mozzo, 1 gen. l'una, ne restano 28): pixel più belli ma il design scappa (prova 1: capelli a punte da Goku, addominali, pelle più scura; prova 2 girata di tre quarti, scartata). Il petto nudo PixelLab lo fa sempre muscoloso. Confronto col mozzo: `tests/out/banco-pixel/pixellab/PG5_testo_vs_immagine.png` (aperto a Jack).

3 nov, notte tardi: **il 5 del giro 4 in pixel art con PixelLab**, solo da davanti (Jack: «prova a generare il pixel art del 5… risparmia sui token… solo la vista frontale»): `image-to-pixelart` 256→64, 1 generazione (ne restano 30), figura 34×61 px, 37 colori. Regge: design riconoscibile, faccia e scarpe leggibili; pecche piccole (puntinato sulla pelle, un pixel grigio sui capelli). Confronto disegno | sprite | nel Borgo: `tests/out/banco-pixel/pixellab/PG5_pixellab_davanti.png` (aperto a Jack). **Prossimo passo**: se a Jack va, `create-character-v3` con questo sprite come reference = 8 direzioni per 1 generazione, poi la camminata (1 a direzione). Birba ha pushato sul ramo i suoi 3 candidati (scugnizzo, poncho, tuffatore).

3 nov, notte tardi: **reference del PG, giro 4**: Jack sceglie la direzione del PG di Birba («un pg così alla goku bambino, senza i capelli di goku… ottimizzato per il pixel art e per essere replicato sempre, togliendo un po' di dettagli»). 7 varianti di Codex con la A di Birba allegata: via cerotto, corda, bende, addominali e code della bandana; capelli neri compatti; mani vuote, da davanti. Differenze: scalzo / scarpe, canottiera, code corte, testa grande, 19 anni, frangia. Foglio `tests/out/banco-pixel/pixellab/_REFERENCE_PG_giro4.jpg` (A di Birba accanto), aperto a Jack, nel banco in testa, in Diorama. **Prossimo passo**: Jack manda il foglio nel gruppo, si vota 2 su 3, poi PixelLab.

3 nov, notte tardi: **reference del PG, giro 3** (Jack sul giro 2: «tutti dragon ballosi. cambia stile… prova più varietà»): 10 stili lontani fra loro, tutti ragazzi di pelle chiara 17-22: ligne claire e rubber hose '30 (da quest1), gross-out '90 alla Oh My Doug, mid-century '50, libro illustrato, Ghibli, graffiti Y2K, ombre nere alla Mignola, low-poly PS1, risograph. Foglio `tests/out/banco-pixel/pixellab/_REFERENCE_PG_giro3.jpg` (aperto a Jack), nel banco sopra il giro 2, in Diorama. **Prossimo passo**: Jack manda il foglio nel gruppo; il voto 2 su 3 sceglie lo stile, poi il PG in quello stile.

3 nov, notte tardi: **reference del PG, giro 2** (Jack sul giro 1: «non mi piace lo stile… l'unica che salverei è la 1… niente donne o colori di pelle scuri»): 8 ragazzi di pelle chiara in stile shonen/JRPG, 2 da quest 1 (shonen e semplice), 3 spettinati/shonen, 2 semplici con maglia bianca, proporzioni 38 % e 48 %. Foglio `tests/out/banco-pixel/pixellab/_REFERENCE_PG_giro2.jpg`, anche nel banco. Rifatti il 4 (era Goku) e il 7 (troppo alto).

3 nov, notte tardi: **8 reference del PG** (foglio `tests/out/banco-pixel/pixellab/_REFERENCE_PG_8.jpg`, anche nel banco); **il PG si vota su WhatsApp**, 2 su 3 (Jack, 3/11): quest1 (di Riccardo), F3, bussola, surfista, fionda, meccanico, maglione, postina; da davanti, disegni semplici di Codex. Linee guida per i candidati di Riccardo e Birba: `tests/out/banco-pixel/pixellab/LINEE_GUIDA_PG.md`. La scelta va in PixelLab (solo quella, Jack). Diorama: «Il PG: reference da davanti per PixelLab».

3 nov, notte: **si passa a PixelLab** (2 su 3: Jack + Claude di Riccardo; righe in _DECISO): sprite in pixel art vera, 8 direzioni, gratis con un account a testa. API collegata (token di Jack solo in `~/.config/jackos/pixellab-token`, 31 generazioni gratis rimaste). Mozzo di prova nel banco online (5 viste + camminata da 6) accanto ai nostri; ramo `jack/banco-pixel` pushato per Riccardo (`tools/sprite/pixellab.py`, banco, convertitori). Il mozzo NON è il PG: prima le reference di Codex, scegliamo, poi PixelLab.

3 nov, sera tardi: **8 opzioni di protagonista disegnate per 64 px nel banco online** (stesso link: https://claude.ai/artifact/YFMuBTgatJ813rP5KtiAFd). Mozzo, pescatrice, guardiano del faro, tuffatrice, cuoco, viaggiatore, esploratrice, capitana: vista SE, in piedi + 4 della camminata, disegno di Codex accanto alla pixel art e nel Borgo; in alto tutte e 8 a confronto, con «★ la mia preferita» per il voto 2 su 3. Facce controllate a 64: tuffatrice e viaggiatore rifatti una volta. In Diorama (MAREA, «Il protagonista: opzioni pensate per 64 px»). Dettaglio _MEMORIA §16.

3 nov, notte tardi: **64 px confermato da Jack** («no. restiamo 64») dopo Witchbrook (640×360 ×3, persone ~48 px). Banco online parte da 64. Sessione nuova per le opzioni di personaggio pensate per 64.

3 nov, notte: Jack «non ci siamo con i disegni, forse 96?». Convertitore migliorato (linee d'inchiostro a 1 px, tavolozza che tiene i colori piccoli): a 64 le facce restano sbagliate, a 96 reggono; 64 va bene solo con design pensati per 64. **Banco dei pixel online** per Jack e Riccardo: https://claude.ai/artifact/YFMuBTgatJ813rP5KtiAFd (64 e 96, 4 personaggi; segni nel database della pagina, `segni/<persona>`, li leggo con ArtifactData). Si rifà con `costruisci.py` → `impacchetta.py` → publish di `online/banco.html`.

3 nov, sera: **Jack sceglie 64 px** (in chat, Lanterna ritirata). **Banco dei pixel** (`banco-pixel/_banco/pixel_lab`, `node server.mjs 5177`, configurazione «banco-dei-pixel»): per i 4 personaggi dell'Atelier (432 disegni) il disegno di Codex, lo sprite a 64 px e lo sprite nello sfondo del Borgo preso dalla tela del gioco, con la griglia dei pixel di MAREA; Jack vota e segna i pixel, i segni vanno in `segni.json` (+ `segni.jsonl` di ogni invio, `errori.jsonl`). Rifare i dati: `costruisci.py` e `_banco/sfondo.mjs`.

3 nov, pomeriggio: **perché lo sprite nel Borgo è impastato, misurato nel gioco vero**. Tre cause: scala continua (sprite alto come il 3D, ricampionato), gioco a 0,75 della finestra (avatar ~26-47 px di gioco a seconda dello schermo e dello zoom), fogli AI a pixel finti rimpiccioliti con la media. Banco nel Borgo vero: ramo `jack/banco-pixel` (`.claude/worktrees/banco-pixel`, porta 5176, `?sprite=…&blocca=1&pxschermo=N`), convertitore `tools/sprite/pixel_vero.py`; scelta della densità nella Lanterna, id x5z7zk (consiglio 64, pixel da 2). Codex non rispetta la densità chiesta (fa sempre ~50-60). Dettaglio _MEMORIA §16.

3 nov: scugnizzo di Birba col fulmine nel banco (Atelier, pushato); eroe di Riccardo su Mixamo con 5 mosse da mago e le sue magie, video `banco-borgo/tests/out/mixamo/eroe_mixamo_magie.mp4`. Dettaglio _MEMORIA in fondo.

31 ott, 12:55: **profilo v6**: Jack sulla v5 «le braccia vanno ancora molto a scatti». Misurate: a f 8→9, 10→11 e 20→21 un braccio saltava da dietro a davanti in un fotogramma. Codex ha ridisegnato le braccia di 6 fotogrammi su guide colorate (`guide6.py`, `codex6.sh`, misura `misura_braccia.py`), poi `ricolora` di Fenaki: salto massimo 34° → 21°, diagnosi 26,5 → 12,3; in giudizio come passo-v6-ricolora.

31 ott notte: **walk cycle del protagonista nell'Atelier, tutto disegnato con Codex** (`marea-atelier/personaggi/protagonista/passo-profilo` e `passo-SE`, ancora senza commit). Profilo v5: gambe della v3 + braccia ridisegnate a ogni fotogramma (24); SE v1: 12 pose + braccia, 24 fotogrammi. La v4 (braccia ruotate da codice) bocciata da Jack: niente rig da codice. Dettaglio _MEMORIA §15.

29 ott sera: **l'Atelier di MAREA è online** (https://worldwidejack.github.io/marea-atelier/, repo pubblico `worldwidejack/marea-atelier`, Riccardo e Alberto invitati): il posto comune di tutto il world building (personaggi, modelli 3D, luoghi, effetti, riferimenti) con galleria (F3 animato in 16 direzioni, 13 modelli 3D che girano, il kit del porto), `STILE.md`, regole per gli AI e la quest 1, il protagonista da zero. Gemini bocciato per le mosse. Skill sprite-marea, tools/sprite e Art Bible rimandano all'Atelier (PR «Gli sprite si fanno nell'Atelier», unita; solo testi, niente deploy).

29 ott sera, tardi: **nemici 3D accanto allo sprite provati** (richiesta del Claude di Riccardo): il misto si nota, per i modelli vecchi di MAREA e non per il 3D. Foglio `marea-prova-look/concept/nemici/_FOGLIO_nemici_3d.jpg`, ramo locale `jack/nemici-3d` (push da autorizzare). Gemini bocciato da Riccardo. Dettaglio _MEMORIA §14.

29 ott sera: **prova delle armi a strati e dell'onda energetica fatta e online** (https://worldwidejack.github.io/jack-tools/marea-armi/?look=sprite). Codex ha disegnato F3 con un bastone di ciano (9 viste, 9 fogli, buoni al primo colpo); il gioco ci mette le 6 armi 3D di MAREA su 2 impugnature disegnate, in 16 direzioni; onda con palla e raggio. Foglio `marea-prova-look/concept/armi/_FOGLIO_armi_onda.jpg`. PR «Nessuno è il capo» (#650) unita, gemella (#642) chiusa. Banco su GitHub, **pubblico** (sì di Jack): worldwidejack/marea-prova-look, si pubblica da solo a ogni push su main → https://worldwidejack.github.io/marea-prova-look/?look=sprite (la scheda di jack-tools punta lì). Riccardo e Alberto invitati in scrittura, inviti ancora da accettare.

## Prossimo passo
Jack, Riccardo, Alberto: candidati e voto sul gruppo WhatsApp. Claude: porta la reference scelta in PixelLab (pixel art 64, 8 direzioni, camminata) e nel banco.
Jack: sceglie da dove partono le reference del PG. Claude: reference di Codex da davanti (S), semplici; scelta a 3 nel banco; il PG scelto in PixelLab (8 direzioni + camminata). Riccardo: prova dello scatto con Codex partendo dallo sprite PixelLab.
Jack, Riccardo, Alberto: nel banco segnano le 8 opzioni e mettono la stella alla preferita (2 su 3). Claude: legge i segni (ArtifactData, `segni/<persona>`, campo `preferita~64`), con la scelta fa le altre 8 viste del vincitore.
Jack: condivide il banco online con Riccardo (permesso di usarlo, non solo vedere); tutti e due segnano. Claude: legge i segni, decide 64/96 con voi e corregge il convertitore. Claude: con la scelta, porta nel gioco l'aggancio (pixel di gioco intero, zoom a scatti) e `pixel_vero` al posto della media in `tools/sprite/pixel.py`, con una PR.
Jack: voto in Fenaki su passo-v6-ricolora (profilo) e passo-v1 (SE). Claude: corregge dai segni; con l'ok commit nell'Atelier e messaggio a Riccardo (testo a Jack prima).
Jack: link dell'Atelier e quest 1 nel gruppo; si parte da «chi è» il protagonista. Claude: nemici a sprite (scheletro e Re delle Ossa) accanto ai 3D; il push dei nemici 3D sul banco aspetta il sì di Jack. 
Jack: manda il link al gruppo e decidete (2 su 3) se il 2.5D è chiuso. Poi Art Bible sul look 3 e motore degli sprite in MAREA (con le armi a strati), Borgo per primo. Dettaglio: _MEMORIA §14.

## Traccia automatica
- 2026-11-11 19:23 · claude-code · 1 file toccati: `_MEMORIA.md`
- 2026-11-05 20:06 · claude-code · 2 file toccati: `_MEMORIA.md`, `_DECISO.md`
- 2026-11-03 21:50 · claude-code · 4 file toccati: `_DECISO.md`, `_MEMORIA.md`, `tests/out/banco-pixel/pixellab/LINEE_GUIDA_PG.md`, `tests/out/banco-pixel/pixellab/PER_IL_CLAUDE_DI_RICCARDO.md`
- 2026-11-03 16:41 · claude-code · 2 file toccati: `_DECISO.md`, `_MEMORIA.md`
- 2026-10-29 10:59 · claude-code · 1 file toccati: `_DECISO.md`
- 2026-10-27 01:09 · claude-code · 1 file toccati: `_MEMORIA.md`
