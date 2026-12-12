# Corsa delle lucciole

Dal [titolo](https://marea.stanza-idee.workers.dev/?lucciole=oggi) premi **Parti**. Il personaggio segue il percorso. Tocca lo schermo o premi Spazio quando il rombo attraversa il giallo. Più vai vicino al centro, più guadagni terreno. Se tocchi in anticipo perdi la luce e interrompi la serie.

**Sfida amici** copia un link con il giorno e gli istanti dei tocchi di quel giro. Chi lo apre oggi corre contro la tua scia, anche se hai già chiuso il gioco. Il percorso cambia a mezzanotte UTC. Un vecchio link apre la nuova pista e avvisa che la scia è scaduta.

- Da ospite conservi il record sul dispositivo. Puoi inviare il giro anche senza account.
- Con il tuo account entri nella classifica del giorno. Il server ricostruisce la corsa dai tocchi e tiene il tempo migliore di ciascuno. A parità prevale chi l'ha fatto prima.
- In pista appaiono al massimo due scie diverse, dando precedenza al link, poi ai rivali in classifica, infine al tuo record. Uscendo torni al titolo. Gioca riprende la storia.

## Quanto vale uno scatto

| Parametri in `packages/content/src/lucciole.json` | Valore |
|---|---|
| Velocità a piedi | 5 m/s |
| Scatto | fino a +5 m/s per 39 tick a 60 Hz. Il bonus scende linearmente a zero ai bordi |
| Serie | +0,4 m/s per luce consecutiva, fino a 5 |
| Finestra di presa | ±1,65 m. Centro perfetto entro ±0,55 m |
| Anticipo | da 3,8 m il primo tocco consuma la luce |
| Distribuzione | 12 luci a intervalli regolari, margine 7,5 m alle estremità e variazione giornaliera di ±1,3 m |

## Inventare il prossimo percorso

1. Aggiungi un elemento a `piste` nel JSON. Scegli un nome e una sequenza di punti `[x,z]` lungo le strade. Parti da `[265,299]` al molo e termina lì. Spezza le curve vicino a lampioni, fontane e facciate. Il gioco unisce i punti con segmenti e inverte la direzione al secondo passaggio nella rotazione.
2. Nella tua copia locale, per provarlo subito metti temporaneamente il percorso al posto di tutti gli altri. Con `npm run dev` apri `/?lucciole=oggi&net=0`. Controlla in verticale che la strada sia libera e che la prossima luce si veda anche in curva. Inverti i punti per provare il ritorno.
3. Ripristina la lista completa con la nuova pista in fondo. Lancia `node --test packages/sim/test/lucciole.test.ts` e `node tests/run.mjs m4_lucciole m4_lucciole_server`. Cambiare la rotazione può invalidare le scie del giorno in corso.
