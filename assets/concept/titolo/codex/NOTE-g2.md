# G2 — mockup schermata iniziale MAREA

Generati con lo strumento integrato image_gen, senza API esterne, script di generazione o altri agenti. Entrambi PNG verticali 1024×1536. Riferimenti del mondo e della UI allegati a ogni chiamata: `assets/concept/ui/hud2_3_mario.jpg` e `tests/out/shots/boot_iphone_spawn.png`. Nelle correzioni del tramonto era allegata anche la versione da correggere. Le immagini sono state guardate a ogni tentativo, verificando testi, lettering, scena e differenza fra i due stili.

## 3 — Si salpa al tramonto

File: `assets/concept/titolo/titolo_3_tramonto.png`

Scena: avatar biondo in maglia azzurra sulla barca a vela, scia bianca, faro e castello sulle isole all'orizzonte.
Lettering: MAREA angolare e scolpito, riflessi caldi a pixel, contorno blu scuro, gabbiano sulla A finale; Gioca grande e leggibile.
Colori: mare turchese e blu, cielo a fasce viola/rosa/arancio/giallo, bottone rosso con bordo crema.

Tentativi: **3 totali** (prima generazione + 2 rifacimenti, limite raggiunto).
Prima versione scartata per avatar troppo tozzo; seconda corretta nell'avatar ma con cielo ancora troppo sfumato. Terza selezionata per fasce del cielo molto più nette.
Cosa non convince: rimangono lievi variazioni tonali dentro alcune fasce del cielo, quindi il vincolo di tinta completamente piatta non è rispettato al 100%. L'avatar è più snello ma non misura rigorosamente sei teste; le isole sono più dettagliate di semplici sagome. Il logo occupa molto spazio e dà un tono avventuroso marcato.

### Prompt iniziale in inglese

```text
Use case: ui-mockup.
Create a finished game title screen mockup at EXACTLY 1024x1536 pixels, portrait 2:3, full bleed, no phone frame or hands.
Input images: reference image 1 is the approved MAREA world and cheerful UI color family. Reference image 2 is the actual game's low-poly pixel-rendered harbor world ONLY; ignore all its brown UI. These are references, not edit targets. Make an entirely NEW composition: setting sail at sunset.
Scene: an inviting ocean journey in the SAME clean low-poly 3D pixel-art game as the references. In the foreground, prominently show the small wooden sailing boat and the blond avatar wearing a cyan-blue shirt, seen from a three-quarter elevated diagonal viewpoint. The character has slim PS1-style six-head proportions and blocky low-poly geometry. Boat travels toward the distant archipelago and leaves a graphic white pixel-foam wake trailing toward the lower foreground. Wooden plank hull, modest cream triangular sail, faceted flat-shaded surfaces. Keep avatar clearly visible beside sail. Horizon across the middle distance with two distinct small island silhouettes: lighthouse on one, castle on another. Turquoise ocean in foreground, violet/coral sunset reflections in rigid stepped pixel shapes. Beautiful orange-pink-purple sunset sky made of broad FLAT COLOR BANDS with pixel-stepped boundaries; NO smooth gradients. World occupies the whole frame, atmospheric but crisply pixelated and geometrically simple, not realistic or painterly.
Logo: large custom-drawn word "MAREA", exactly M-A-R-E-A, dominant in the upper sky. Design original strong angular maritime display lettering with tapered chiseled letter stems, sharp carved corners and tiny wave/pixel cuts, wide readable spacing, deep navy outline and short block extrusion. Warm cream, amber and coral sunset reflection facets across the letter faces, in flat hard-edged bands. A tiny pixel seagull perches on the final A. Clearly custom lettering, NEVER rounded inflated bubble/app font, never Titan One, Fredoka, Nunito or anything resembling them. No famous game lettering or recognizable brand identity.
UI: ONE large red/coral button with dark navy outline and cream inset rim, centered near the bottom, displaying exactly "Gioca" in crisp legible compact hand-drawn angular lettering. Make this touch target visually comfortable and leave a safe lower margin. ONE small cream gear with dark outline in the upper-right corner. No other UI. Use the cheerful red/yellow/blue family of the first reference with strong dark contours.
The ONLY text in the entire image is "MAREA" and "Gioca". No subtitles, labels, island names, HUD, joystick, counters, versions, copyrights, watermark or invented text.
Avoid realistic water, blurry antialiasing, smooth vector cartoon, Roblox, Fall Guys, rounded toy figures, PBR, glossy mobile-app logo, parchment panel. This is an original MAREA title screen, with the world as the protagonist.
```

### Prima correzione in inglese

```text
Use case: precise-object-edit and lighting-weather.
Edit image 1, the MAREA sunset title screen, at EXACTLY 1024x1536 pixels. Images 2 and 3 are the approved MAREA world and actual game references, respectively. Do not copy the old brown UI in image 3.
Keep the current successful sunset sailing composition: foreground wooden sailboat seen from an elevated rear three-quarter angle, triangular cream sail, white pixel wake, turquoise ocean, lighthouse island left and castle island right, large angular original MAREA logo with dark blue outline and tiny pixel seagull perched on final A, red Gioca button at bottom, small upper-right gear. Keep exactly the same text: "MAREA" and "Gioca"; no other words, letters or numbers. Keep the angular custom chiseled lettering, never rounded inflated lettering or Titan One/Fredoka/Nunito-like lettering.
Make two targeted corrections:
1. Replace ONLY the overly squat blond person aboard the boat with the game's slim blond avatar in a cyan-blue shirt, dark teal shorts and slim bare lower legs. Match the character geometry and body proportions in reference images 2 and 3: small head, slim shoulders, naturally narrow torso and long legs, six-head adult proportions, clearly readable as a low-poly PS1-style human rather than a chunky toy or voxel child. The figure is standing on deck, legs visible, with a casual sailing pose. Do not enlarge the head. Adapt the local boat seating if needed to show the figure's lower legs.
2. Replace the sky's continuous color gradients with clean broad FLAT bands of sunset color, orange low on the horizon, pink in the middle, purple high above, all transitions are clearly stepped pixel edges. Clouds also in flat opaque pixel shapes. Reflections on water remain hard-edged pixel patches. Remove soft shading blends from the sky.
Preserve clean low-poly pixel-art materials, flat faceted shading, cheerful colors and reference fidelity. No photorealism, PBR, Roblox, Fall Guys, smooth vector cartoon, blur, watermark, new UI or extra text. Full bleed portrait title screen, no device frame.
```

### Prompt finale in inglese (seconda correzione, versione consegnata)

```text
Use case: precise-object-edit.
Output exactly 1024x1536 PNG. Image 1 is the title-screen edit target. Images 2 and 3 are references for the same MAREA low-poly pixel game, not edit targets.
Preserve the exact composition, original angular MAREA lettering, seagull, sailboat, slim blond cyan-shirt avatar, islands, ocean, red Gioca button and gear from image 1. Text must remain EXACTLY "MAREA" and "Gioca", no additional writing. No rounded bubble font or recognizable game branding.
There is ONE remaining correction: THE SKY MUST BE FLAT POSTERIZED PIXEL COLOR BANDS, NOT A GRADIENT. Completely redraw the visible sky behind the logo and islands as five broad solid opaque horizontal stripes with chunky stair-stepped edges. Each stripe is ONE uniform solid color throughout its entire interior: top stripe #7054BC, next #AC5FB0, next #E7839B, next #F5A16C, bottom #F7C56C. No interpolation between colors; no soft transitions, glows, lighting falloff, airbrush, noise, vignette or gradients anywhere in the sky. Each flat stripe should be visibly broad. Retain a few long simple flat pixel clouds in darker pink. The small pixel sun is a uniform pale yellow stepped disk, WITHOUT a glow. Make this requirement unmistakable: it is a pixel-banded sunset, like colored paper cut into stepped horizontal layers, behind the low-poly scene. Keep the sky flat-colored even if lighting would normally call for blending.
Preserve everything below the horizon, including angular pixelated water reflections and wake, the wooden low-poly boat, cream sail, clearly visible slim adult avatar, castle right and lighthouse left. Keep exact "MAREA" angular custom carved logo with amber/coral face facets and dark blue outline/extrusion and pixel seagull on the last A. Keep red "Gioca" button, small gear, no other UI.
Full bleed portrait, same cheerful MAREA game identity as references. No photo, PBR, Roblox, Fall Guys, vector cartoon, invented text, watermark, device frame.
```

## 4 — Cartolina da viaggio

File: `assets/concept/titolo/titolo_4_cartolina.png`

Scena: porto dall'alto in diagonale, torii rosso, palme, molo, avatar e Nonna Pina, racchiusi nella cornice crema; francobollo con ancora.
Lettering: MAREA alto e stretto da manifesto turistico, blu scuro con ombra piena corallo; Tocca per giocare sul margine inferiore con segni postali.
Colori: crema, blu scuro, corallo, turchese, verde e ocra; nessuna UI marrone del vecchio gioco.

Tentativi: **1 totale**, nessun rifacimento.
Cosa non convince: la cornice è ampia in alto e in basso ma piuttosto sottile ai lati; l'inquadratura mostra un ritaglio del porto, non l'intera isola. La scena conserva parecchie tinte e dettagli rispetto a un poster vintage davvero ridotto a pochi colori; l'effetto di timbro della scritta inferiore è pulito più che consumato. Il mondo è però molto vicino al riferimento scelto.

### Prompt finale in inglese

```text
Use case: ui-mockup.
Create a finished game title screen mockup at EXACTLY 1024x1536 pixels, portrait 2:3, full phone screen, no device frame or hands.
Input images: reference image 1 supplies MAREA's approved clean low-poly pixel-art harbor world and cheerful red/yellow/blue UI family. Reference image 2 supplies the actual game's harbor layout and low-poly diagonal top-down perspective ONLY. Ignore all old brown UI and every word in both references. These are world/style references, not edit targets.
Concept: "Travel postcard", a 1950s-1960s vintage tourism poster REINVENTED AS CRISP PIXEL ART for the very SAME MAREA game. Entire canvas is a designed title screen, with a broad warm cream poster border/mat around an illustrated harbor island. The cream border touches the outer canvas edge: this is a flat full-screen design, not a photographed paper prop. Distinctly graphic, limited-color composition, sunny daytime; no sunset, no horizon view, no hero sailing-boat scene.
Composition: in the top cream area place a very large original "MAREA" logo, exactly M-A-R-E-A, using tall narrow hand-designed travel-poster capital letters. Strong vertical rhythm, sharp angular or stepped corners, restrained wedge serifs, dark navy letter faces, a solid coral/red offset shadow clearly shifted down-right, no blur. Elegantly irregular custom lettering, high readability, not rounded or inflated. Do NOT use or imitate Titan One, Fredoka, Nunito or famous game logos.
Inside the cream frame, show the STARTING HARBOR ISLAND from above at a diagonal as a detailed clean low-poly pixel-rendered diorama matching the references: light-gray tiled stone plaza, prominent RED TORII with dark cap, angular palm trees, golden sandy shoreline, wooden dock projecting into bright turquoise water with blocky white pixel foam and hard-edged cyan reflections. A small blond avatar in cyan-blue shirt stands on the stone plaza, and a small gray-haired grandmother in green stands by the shoreline. Character proportions are slim six-head PS1 style, not toy-like. Palette reduced to warm cream, turquoise, deep blue/navy, palm green, sandy ochre and assertive coral red. Flat faceted shading and crisp pixels retain the actual game's 3D sense of depth; NOT a flat vector drawing or realistic painting. Large simple poster color masses surround rich but disciplined small pixel details. A small pixel postage stamp featuring ONLY a simple anchor icon in the upper-right corner of the framed composition, serrated pixel edges, no lettering or numerals. This is decoration, not another button.
Bottom cream border: exactly "Tocca per giocare" on ONE highly legible line, resembling a dark blue postal handstamp with subtle offset pixel registration and short abstract cancellation strokes beside it. No enclosing button. Keep generous whitespace and lower safe margin.
A SINGLE small dark navy gear icon in a bottom corner of the cream frame, away from the text. No other UI.
The ONLY text anywhere is "MAREA" and "Tocca per giocare", exactly spelled and in Italian. No extra stamp text, postmarks with numbers, labels, subtitles, signatures, HUD, counters, versions, copyright or watermark.
Avoid smooth gradients, paper photography, realistic textures, rounded bubble lettering, vector cartoon, Roblox, Fall Guys, PBR. The scene should instantly read as the same MAREA harbor in the references, transformed into a striking collectible pixel travel poster.
```

## Verifica finale

- Testi visibili controllati: MAREA / Gioca nel tramonto, MAREA / Tocca per giocare nella cartolina. Nessuna scritta inventata.
- Lettere angolari o alte da manifesto; assente il lettering tondo gonfio vietato.
- Un ingranaggio per immagine, nessun HUD di gioco.
- Composizioni distinte: navigazione al tramonto e manifesto del porto di giorno.
- Dimensioni e formato controllati sui file copiati. Nessuna modifica a codice, test, documentazione di progetto o diari; nessun comando git.

