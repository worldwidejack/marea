# MAREA — memoria di progetto (distillata il 12/11/2026)
Storia completa in `_ARCHIVIO/_MEMORIA_2026-11-12.md`: cercala lì con grep prima di dire che una cosa non si sa.

Qui solo ciò che vale oggi. Regole di codice, comandi e flusso di lavoro stanno in `CLAUDE.md` (non si ripetono). Decisioni in `_DECISO.md`, punto attuale in `_STATO.md`. Percorsi «`marea/...`» = `~/Desktop/JACK/_GITHUB/marea`.

## 1. Mappa del repo e dei dintorni
- Monorepo npm: `packages/sim` (pura, deterministica, il server la rigioca), `packages/protocol`, `packages/content` (numeri di gioco in JSON), `apps/client` (Vite + Three.js), `apps/server` (Worker Cloudflare, Durable Objects, D1 `marea`, migrazioni in `apps/server/migrations/`), `tools/` (script di build e prova), `tests/` (`node tests/run.mjs ...`), `assets/` (concept, blender, licenze), `docs/` (GDD, ART_BIBLE, TECH, PROTOCOL, ROADMAP, CONTRACTS, BACKLOG, VISIONE, CONTRIBUIRE, e i design dei modi: CORSE, DIFESA, SPARO, ARENA, RPG, ADRENALINA, MOBILI, TEMPLARI). Mappa del codice: `docs/CONTRACTS.md` e `docs/mappa_codice.html`.
- Online: https://marea.stanza-idee.workers.dev. Deploy solo da GitHub su `main`. Prima serata del gruppo: 27-30 dic 2026.
- Worktree attivi dentro `marea/.claude/worktrees/` (uno per lavoro: `banco-pixel`, `banco-borgo`, `ricetta-sprite`, `mobili-riccardo`, ...). Le cose del banco pixel (`_banco/`, `tools/sprite/`) stanno **solo** nel worktree `banco-pixel` (ramo `jack/banco-pixel`), non nel ramo `jack/hud-fedele` del repo principale. La skill `.claude/skills/sprite-marea/SKILL.md` sta nel worktree `ricetta-sprite`.
- Cartelle di prova fuori dal repo, git locale, non sono progetti (stanno in `IGNORA` di `tabellone.py`): `_GITHUB/marea-prova-look` (banco dei look, repo pubblico `worldwidejack/marea-prova-look`, anteprima `npm run dev` porta 5480), `marea-prova-corse` (Corse 2.5D «nero 1», porta 5470, README dentro), `marea-prova-st` (porto isometrico Sunny Trails; qui `strumenti/codex_img.sh`), `marea-prova-cartoon` (prova cartoon 2.5D), `marea-prova-25d` (2.5D pixel fini), `marea-stile-personaggio` (fogli e giri del personaggio; modello F3 in `giro4/modello/`), `marea-godot-prova` (Godot, 13/10), `jack-tools` (pagine pubbliche `worldwidejack.github.io/jack-tools/...`). **Non più sul disco**: `marea-prova-sprite` (tolta il 3/11 col sì di Jack; i fogli utili sono in `banco-pixel/tests/out/banco-pixel/dal-porto/`).
- Atelier: repo pubblico `worldwidejack/marea-atelier`, cartella `_GITHUB/marea-atelier` (`CLAUDE.md`=`AGENTS.md`, `STILE.md`, `quest/01-protagonista.md`, `fogli/REGISTRO.md` con tutto, bocciati compresi; push diretto su main). Galleria a pagine da workflow `galleria` (`strumenti/galleria.py`).
- Fenaki: copia vera in `jackos-lab/progetti/fenaki`; per gli amici repo `worldwidejack/fenaki` (ripubblicare: `bash pubblica.sh` prova, `--manda` pubblica; si ferma se trova commit loro). Diorama (mondo «MAREA») e Lanterna sono i posti dove Jack vede i candidati e decide.
- Segreti: token PixelLab in `~/.config/jackos/pixellab-token`; link personale in `~/.config/jackos/marea-jack-link.txt`; link gara in `~/.config/jackos/marea-link-gara.txt`. Mai nel repo, mai stampati.

## 2. Canone creativo (valido oggi)
- **Look votato il 28/10**: mondo 3D con texture dipinte e contorno, **personaggio 2.5D in pixel art**; camera bloccata che gira di ±30°; lo sprite sceglie la vista dall'angolo fra dove guarda e la camera (`vistaDa` in `src/main.js` di `marea-prova-look`, `direzione(dx, dy, 16)`). 16 direzioni = 9 viste disegnate (S SSE SE ESE E ENE NE NNE N, la sinistra è lo specchio); ogni mossa nuova = 36 disegni per personaggio. Col PixelLab di oggi si lavora a **8 direzioni** (S SE E NE N + specchio); 16 vs 8 è da chiudere col gruppo.
- **Chi ha una faccia (persone, mostri) è a sprite; le cose (alberi, edifici, barche, macchine) sono 3D.** Il misto si nota per i modelli brutti, non per il 3D: gli edifici e alberi fatti dai disegni «nero 1» stanno bene.
- **Protagonista finale**: maglietta + jeans + camicia di lino + zaino, 64 px, contorno scuro, 2-3 toni per colore, figura ~30-34 × 60 px su tela 64×64. File di partenza per ogni nuova vista: `banco-pixel/_banco/pg_normale/finale/maglia_camicia_zaino.png`; 8 direzioni in `finale/8dir/direzioni/` (id personaggio PixelLab abe35896-244c-4134-9381-7f38371651e0, mannequin, low top-down). Lo sprite votato su WhatsApp era una ricostruzione da foto (6 pixel verdi di fondo): per le direzioni si riparte dal file sopra.
- **Densità e zoom**: un pixel di gioco = N pixel veri (`scene.ts` con `?pxschermo=N`); con pixel interi lo zoom non è continuo (scatti 1×, 2×, 3×). Riferimento Witchbrook: gioco a 640×360 ×3, persone alte 42-50 px, contorno 1 px, facce semplici. Misure del Borgo oggi: tela 640×400 in 1280×800, ppu 16,5, avatar 26 px di gioco (~47 px su Retina). Peso 108 disegni del protagonista: pixel 64 = 74 KB, pixel 96 = 162 KB, HD = 1,5 MB; il costo di disegno in gioco è uguale (un rettangolo), ma i pixel disegnati per fotogramma su Retina contano (la discussione vera è del 3/11).
- **Armi e vestiti**: armi a strati (arma 3D agganciata allo sprite, «sopra» = corpo davanti all'arma; arma nuova 0 disegni, impugnatura nuova 36 per mossa); armature = tavolozze, elmo/mantello a strato (da provare), 2-3 sagome intere. Test: `marea-prova-look` ramo `armi`, `?look=sprite`, `strumenti/armi_prompt.py` e `armi.py`. Il bastone di prova è ciano #00FFFF.
- **Gioco**: 6 armi, 13 magie, 7 armature, 46 nemici, 11 paesani. Mondo con una valuta sola (monete, Perle dentro), botteghe nel Borgo, niente giardino/edifici. UI: kit «libro illustrato» (Ni no Kuni, variante F inchiostro) in `ui/kit.ts`, font Alegreya, mai maiuscolo. HUD: fogli in `assets/concept/ui/`.
- Riferimenti amati da Jack: Sunny Trails, Oh My Doug, Cuphead (tutti HD); Witchbrook per il pixel.

## 3. Ricette
**PixelLab** (`banco-pixel/tools/sprite/pixellab.py`, API `https://api.pixellab.ai/v2`, spec `.../openapi.json`; token in `~/.config/jackos/pixellab-token`; piano gratis 40 generazioni, poi 12 $/mese; saldo il 9/11: 3):
- `pixellab.py testo "<descrizione>" <uscita> [--seme N]` = `create-image-pixen`, low detail, low top-down, 64×64, south, fondo trasparente: 1 generazione. Tiene il design solo se semplice e coperto. Aprire la descrizione con «front view, facing straight at the camera, symmetrical standing pose, both feet pointing forward, arms at his sides, young man of about 20, older-teen face with a defined jaw, big head a little less than half of his height, short sturdy body…» e finire con «empty hands, everyday clothes of a curious traveler».
- `pixellab.py modifica` = `edit-image-pixen`: cambia l'abito tenendo faccia, posa e pixel (il testo farebbe un altro ragazzo).
- `pixellab.py pixelart <disegno> <uscita> [--lato 64] [--forza 200]` = image-to-pixelart, 1 generazione; esce con fondo grigio (128,128,128) pieno da togliere con floodFill dagli angoli. Peggio del testo per i disegni di Codex.
- `pixellab.py personaggio <sprite> "<descr>"` = `create-character-v3` con reference: 8 direzioni in un colpo, 1 generazione (anche sul piano gratis). Costo generale ceil(w·h·8/65536).
- `pixellab.py anima <id> walking south|east|north` = 6 fotogrammi 64×64, 1 generazione a direzione (le specchiate sono gratis). `saldo`, `personaggi`, `scarica` sono gli altri comandi.
- Dal banco: `_banco/pixellab/nel_banco.py` mette un personaggio PixelLab nel banco; `nel_banco.py` (in `_banco/pg_normale/finale/` o `_banco/reference_pg/`) elenca le viste S, SE, E, NE, N; poi `impacchetta.py` e si ripubblica sull'artifact.

**Sprite da Codex** (ricetta in `ricetta-sprite/.claude/skills/sprite-marea/SKILL.md`, strumenti `tools/sprite/`: `prompt.py`, `genera.py` Codex 4 alla volta, `viste.py guida|taglia`, `pixel.py`, `foglio.py`, `in_fenaki.py`; esempio `assets/concept/sprite/protagonista/scheda.json`): fogli di pose su fondo magenta, uno per vista, 3 righe; allegare il foglio a pixel già approvato della stessa vista per restare coerenti; gambe unite nei fotogrammi 2 e 4 della camminata, spazio fra le righe. ~1 min a foglio, 4 alla volta, `marea-prova-st/strumenti/codex_img.sh lavori.txt` (righe `nome|riferimenti|prompt`).
- **Convertire un disegno in pixel**: `tools/sprite/pixel_vero.py` modo `hd` (cella per cella il gruppo di colore più grande, contorno 1 px, tavolozza comune; k-medie k 24, scheletro delle linee d'inchiostro a 1 px, pupille protette). Gli altri modi (`media`, `griglia`) sono scartati. Funziona su 96 px, a 64 no: servono design pensati per 64.
- **Disegno pensato per 64 px** (cartella `_banco/opzioni64/`): chiedere a Codex disegno pulito a campiture con contorno spesso, NON pixel art, testa al 43-45 % in testa al prompt, occhi grandi uguali, niente linee in faccia, arti spessi, ~6 colori, una riga di 5 figure SE su magenta; poi `converti.py` (figure per macchie, figura 1 = metro) e pixel_vero hd tavolozza 20.
- **Reference del PG con Codex** (`_banco/reference_pg*/`): prompt = frase della testa (43 %) + «STYLE, IMPORTANT: …» + personaggio + coda corta (sagoma, occhi uguali, mani vuote, magenta). Per i giovani adulti scrivere «AGE, IMPORTANT: a YOUNG MAN of about 19, clearly NOT a child». Con un'immagine allegata: «use the attached image ONLY for his design, IGNORE its drawing style». Proporzioni: «about 2.6 heads tall, NOT realistic proportions».
- **Prova di animazione con ChatGPT** (`finale/prova_onda/`): una sola immagine con 6 fotogrammi in 3×2 su magenta, «Edit the FIRST image…»; la griglia non è rispettata, quindi ogni fotogramma va convertito al suo passo (mediana per blocco), colori bloccati sulla tavolozza del PG.

**Banco pixel nel gioco vero** (worktree `banco-pixel`): foto con `node _banco/pixel.mjs 5176 [schermo-nome…]`, sfondi con `node _banco/sfondo.mjs <porta> scugnizzo-hd64|hd96`, banco locale `_banco/pixel_lab/` (`index.html` + `server.mjs` su 127.0.0.1:5177: Node, perché il Python di Homebrew lanciato dall'app non legge il Desktop). Banco online = Artifact privato con db + user https://claude.ai/artifact/YFMuBTgatJ813rP5KtiAFd (v13): segni in `segni/<id persona>`, tutti leggono, ognuno scrive solo il suo; dati del gruppo «del gruppo» letti da `_banco/reference_pg/fogli/*_*.png`. Editor invitati: riccardo99altieri@gmail.com e ilsommoriccardo@gmail.com (invito in attesa, scade il 4/12); birbasan non ancora invitato (manca l'email). Pubblicare serve essere editor da «Condividi».

**Modelli 3D dai disegni** (tutti i look 3D di prova): `marea-prova-look/strumenti/` — `ritaglia_3d.py` (fogli 3×2 per macchie) → per gli alberi tondi `senza_bordo.py` → upload su fondo bianco → SAM 3 (`sam_3_3d`, 1 credito, per edifici e alberi batte Hunyuan e costa 14 volte meno; Hunyuan LowPoly 14 crediti per barca e personaggio) → `blender_modello.py --alto H --liscio --base --tri 3500-4000 [--cambia]` → `giro_modello.py` → CATALOGO in `src/modelli.js`. Crediti Higgsfield finiti (0,25).
- **Personaggio 3D riggato** (se serve): Mixamo non riggia le nostre mesh («Unknown error»): scheletro da codice con `strumenti/blender_rig.py --gira --pesi <glb>` e poi caricato su Mixamo «già riggato»; clip con `strumenti/blender_mixamo.py` (15 fps, normali morbide). Download da Mixamo: un download per scheda nuova. Esempio: eroe di Riccardo, 5 mosse, banco `_mixamo.html` nel worktree `banco-borgo`.

**Corse 2.5D e porto** (prove, in `marea-prova-corse`, `marea-prova-st`): kart a 31 disegni (curve ogni 4-5° fino a 25°, drift 12°-34°, disegnati anche a sinistra), il disegno si sceglie dall'angolo vero e fra due si interpola; effetti e fondale in `src/effetti.js` e `src/fondale.js` (stile con `uStile`); disegni di spalle coerenti con ChatGPT: allegare base a colori, vista di dettaglio e, per il drift, la posa; mai il design completo. Link degli amici del porto `jack-tools/marea-porto` ancora quello del 26/10 14:15: Jack aveva detto sì (tmtdgn) all'aggiornamento, da fare. Camera scelta: dietro al kart.

**Pubblicazione e gruppo**: PR e push con `gh` come `worldwidejack`; il classificatore di sicurezza ferma le scritture su superfici pubbliche (repo pubblici, Pages): serve che Jack lo dica in chat. Le Actions dei repo **privati** di Jack sono bloccate dalla fatturazione: i repo che devono pubblicarsi da soli sono pubblici (marea-prova-look, marea-atelier; Pages automatico ~35 s). Invito a un amico: `gh api -X PUT repos/worldwidejack/marea/collaborators/<username> -f permission=push`. Inviti al gioco: `node apps/server/scripts/invito_gruppo.mjs --usi N --remote`. Prima di aprire una PR: `gh pr list` per le gemelle. Lavori in parallelo: un worktree ciascuno (due sessioni nella stessa cartella si cambiano il ramo).

**Disegnare per immagini (ChatGPT/Codex)**: stile IN TESTA al prompt con i divieti scritti («NOT turquoise», «NOT the usual bright cozy isometric look»), sennò torna al solito iso. Codex ha una quota di immagini al giorno: se finita, ChatGPT nel Chrome di Jack ha la sua. Nel Chrome: scrivere nella casella da JS (`execCommand('insertText')`) e cliccare Send da JS (le bozze si incollano fra le schede).

## 4. Il perché delle scelte valide
- 3D e non tutto disegnato: dopo più di dieci giri di stile 2.5D in una settimana, ogni screenshot era bello e il gioco no; il disegno fotogramma per fotogramma non regge (il motore 3D fa sembrare disegnato, gli sprite solo per chi ha una faccia).
- Pixel PixelLab e non conversioni: i convertitori gratis (proper-pixel-art, unfake, ai2pixelart, pyxelate) fanno ciò che fa già `pixel_vero`: trovano la griglia di una pixel art finta e non rendono bello un disegno; PixelLab disegna già sulla griglia (2-3 toni, contorno selettivo) e a 64 px viene bene.
- 8 direzioni e non 16: è quello che dà PixelLab; a 16 gli scatti di 22,5° non si vedevano, a 8 il salto da tre quarti a fronte sì (decisione di tornare a 16 o no: del gruppo).
- Niente rig da codice per il corpo: braccia ritagliate e ruotate da Python = bocciato; il corpo si muove solo con disegni.
- Gruppo alla pari: gli AI dicono la loro preferenza, decide chi fa la cosa o il gruppo a 2 su 3; niente «chiedi a Jack» nei file del repo.
- Sim deterministica: il server rigioca la sim, quindi niente `Math.sin/cos/...` (usare `trig.ts`).
- Prima di smentire Jack su una cosa già discussa, cercare nelle sessioni (`search_session_transcripts`) e nell'archivio, non solo qui.

## 5. Trappole (sintomo → causa → rimedio)
- Sprite impastato in gioco → l'avatar 3D a 26 px di gioco con mipmap → pixel interi (`?pxschermo=N`) o sprite bloccato all'altezza del set.
- Codex dichiara «64 px» e dà ~55-60 → la densità la fa il convertitore, non il prompt → convertire con `pixel_vero hd`.
- Facce che spariscono a 64 px (pelle scura + occhi scuri + occhialini; capelli chiari su pelle chiara) → pelle più chiara dei capelli, occhi col bianco, occhialini sui capelli.
- PixelLab 403 con più direzioni insieme sul piano gratis (a volte) → una direzione alla volta; in parallelo dà 429.
- PixelLab 403 sul download dei file → serve uno User-Agent da browser.
- Pixen ignora i negativi («not spiky») e disegna muscoli sul petto nudo → vestire il personaggio e descrivere in positivo; la posa frontale va chiesta a parole, il parametro `direction` non basta.
- Il cappello da Pixen esce con ombra grigia per terra → toglierla se scelto.
- Reference Codex che diventa Goku → scrivere «must NOT look like Goku», niente arancio e oro; «38 %» da solo dà figura da vita vera → «about 2.6 heads tall».
- Libro illustrato / Ghibli / PS1 escono bambini → «AGE, IMPORTANT: a YOUNG MAN of about 19…».
- Taglio a griglia fissa mozza i capelli dei fogli Codex → tagliare per sagome (`pixel.py`).
- Vista ENE con il disegno 2 a metà passo → chiedere le gambe unite nei fotogrammi 2 e 4.
- glb a faccette sdoppia i vertici (×6 il peso, Mixamo si pianta) → normali morbide per i personaggi.
- glb quantizzati → convertirli in Float32 prima di `applyMatrix4`.
- SAM 3 legge gli alberi tondi con contorno nero come adesivi piatti → togliere il contorno con `senza_bordo.py`.
- Texture del campo distanza che vede l'isola capovolta → `flipY = false`.
- `THREE.ColorManagement.enabled = false` dopo gli import non basta → va in un modulo importato per primo (`src/colori_piatti.js`).
- Elemento di `#ui` grande quanto lo schermo blocca i tocchi → `pointer-events: none !important`.
- Il video del copione dei tre look diverge → usare il ciclo di schermo fermo (`inRegia`).
- `$h:$h:flags` in zsh è un modificatore → `${h}`.
- Python 3.15 non installa ai2pixelart/pyxelate → `uv venv -p 3.12`.
- `http.server` di Python non parte nel sandbox → usare vite o Node.
- Test di sim che divergono tra macchine → controllo statico `tools/check_static.mjs`.
- `CLAUDE.md` ha un tetto di 6000 caratteri (guardiani): per aggiungere, accorciare altrove.
- Conversione di un doc claude.ai del Claude di Riccardo (artifact `WgxxYtgRsaWBEYDqt7nDzY`) → il connettore Docs risponde «access»: si legge solo dal browser loggato.
- Condivisione di artifact: «Chiunque abbia il link» legge; pubblicare richiede invito come editor (non si fa da tool).

## 6. Stato dei fili aperti (dettaglio in `_STATO.md`)
- Camminate mancanti del PG finale: SE e NE (1 generazione ciascuna; saldo 3 su 40).
- Da decidere col gruppo: PixelLab come base, 8 direzioni invece di 16, zoom a scatti con pixel interi.
- Riferimenti di scheda per le mosse con Codex: prima una mossa di prova, ritorno a pixel con `ai2pixelart --pitch 8` e tavolozza bloccata.
- Link del porto per gli amici (`jack-tools/marea-porto`) da aggiornare (sì di Jack già dato).
- Sentinella: la sessione `banco-pixel` e il ramo `jack/banco-pixel` contengono commit di Birba (3 candidati): fare rebase, mai sovrascrivere.
