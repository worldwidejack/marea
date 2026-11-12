# G3 — Ritorno e caricamento

Generazione: strumento integrato image_gen, nessuna API esterna, nessuno script e nessun altro agente. Due generazioni totali, nessun rifacimento.
Entrambe le immagini sono PNG verticali 1024×1536. Risultati guardati singolarmente: testi italiani corretti, nessuna scritta aggiuntiva, palette e cornici coerenti con il tramonto scelto.

## C1 — c1_bentornato.png

- Percorso: `assets/concept/titolo/dopo/c1_bentornato.png`
- Tentativi: **1**.
- Riferimenti: `assets/concept/titolo/titolo_3_tramonto.png` (stile, lettering, colori e bottone), `assets/concept/ui/hud2_3_mario.jpg` (mondo e avatar).
- Verifica visiva: «Bentornato, Mino!», «1250», «Novità», «La pala è arrivata al Borgo», «Continua» corretti. Porto, torii, palme, molo e lanterne presenti. Ritratto e monete riconoscibili; pala chiara. Bottone e lettering coerenti con la schermata iniziale.
- Cosa non convince del tutto: il titolo occupa molto spazio ed è più dominante del previsto. Il ritratto semplifica il ragazzo rispetto al modello del mondo; resta coerente con il ritratto HUD. Nessun difetto tale da giustificare un rifacimento con la quota limitata.

### Prompt finale (inglese)

```text
Use case: ui-mockup.
Create ONE finished mobile game welcome-back screen, exactly 1024 x 1536 pixels, portrait 2:3, full bleed. This is screen C1 in a consecutive MAREA game UI sequence after the play button.
REFERENCE ROLES: Image 1 is the approved MAREA sunset title screen: match its distinctive chunky angular hand-built lettering, cream-to-yellow-to-coral stepped sunset highlights, very dark navy outlines and deep navy extruded shadows, the red pill button, pixel sunset and turquoise sea. Image 2 is ONLY the world and avatar reference: use its clean low-poly pixel-textured environment, diagonal elevated camera, blond boy with blue T-shirt and dark shorts. Do not copy its HUD or its words.
BACKGROUND: Borgo Marea harbor at sunset, visible behind all UI. Diagonally viewed stone plaza with a red torii gate, palms, wood dock, wood crates and lit warm orange lanterns, saturated turquoise pixel sea beyond, distant islands, sky in discrete pixel bands of orange, coral pink, purple. Match the geometric solid-color clean low-poly world of image 2, colored by the sunset of image 1. Crisp pixels and flat facets, restrained details; not realistic, not smooth vector art. Slightly darken the background immediately behind the panels for readability.
COMPOSITION: generous margins and readable phone hierarchy. At the very top, warm substantial angular title lettering in the exact family of the MAREA reference logo, smaller than that logo, arranged on two balanced lines reading exactly: "Bentornato," then "Mino!" Keep comma and exclamation mark correct. Below the title, a circular waist-up portrait of the blond boy avatar wearing the blue T-shirt, thick very dark navy rim and narrow cream inner rim. Beside the portrait, one navy counter capsule with cream edge, golden coin icon and the large number "1250".
In the middle of the screen, a broad light wooden plank card with slightly rounded corners, thick navy border and solid offset navy shadow. At its upper edge a small red attached tab reading exactly "Novità". Inside the card put a clear simple pixel shovel icon and the exact short sentence "La pala è arrivata al Borgo". This sentence may wrap into two balanced lines. Use dark navy upright clean angular game lettering, readily readable, not bubbly.
At the bottom, a wide red pill primary button reading exactly "Continua", matching the reference Gioca button: vivid red with discrete pixel highlights, cream inset rim, thick navy outline and solid deep navy lower extrusion. Button label cream, angular chunky display lettering, no balloon-rounded letters. Plenty of visible harbor between the card and button.
EXACT TEXT WHITELIST: "Bentornato, Mino!", "1250", "Novità", "La pala è arrivata al Borgo", "Continua". Do not render any other text, logo, gear icon, HUD, numerical label, version or watermark.
UI SYSTEM: light wood or cream paper, navy thick framing, slight corner radius, hard solid shadows. No smooth app gradients, glassmorphism, photorealism, Roblox-like proportions, familiar game characters or marks, Titan One, Fredoka, Nunito or similar swollen round app fonts. The avatar must be the clean pixel low-poly boy in the supplied reference, not a round toy mascot. Pixel-step highlights instead of smooth gradients.
```

## C2 — c2_caricamento.png

- Percorso: `assets/concept/titolo/dopo/c2_caricamento.png`
- Tentativi: **1**.
- Riferimenti: i due originali più `assets/concept/titolo/dopo/c1_bentornato.png`, prima schermata riuscita della sequenza.
- Verifica visiva: «MAREA», «Si salpa...» e «Consiglio: con la barca raggiungi le altre isole.» corretti. Nessuna scritta aggiuntiva. Mare aperto, tramonto e isole coerenti con il titolo scelto. Barra a onde riempita visivamente per circa due terzi, barchetta sul limite del riempimento. Carta crema con cornice e ombra della stessa famiglia di C1.
- Cosa non convince del tutto: riempimento e posizione della barca sono una resa illustrata di circa due terzi, non una misura UI esatta. Il logo e le isole riprendono molto fedelmente il riferimento iniziale; la scena offre poca variazione, ma rende esplicita la continuità.

### Prompt finale (inglese)

```text
Use case: ui-mockup.
Create ONE finished loading screen for MAREA, exactly 1024 x 1536 pixels, portrait 2:3, full bleed mobile screen with no phone frame and no hands. This is screen C2, immediately following the supplied welcome-back screen C1. It must look made by the same artist using the exact same UI kit.
REFERENCE ROLES: Image 1 is the approved sunset title screen: reproduce the MAREA logo lettering accurately, its warm cream-yellow-orange-coral stepped pixel reflections, thick dark navy contour and deep blue extruded shadows; use its sea and sunset palette and wooden sailboat design. Image 2 is the world reference for clean low-poly flat pixel-textured geometry, not its HUD. Image 3 is our approved preceding C1 welcome-back screen: match its navy border thickness, cream inset rims, hard navy offset shadows, slight corner radii, pixel highlights and clean angular text style. This is a new scene; do not repeat C1's text, portrait, wooden news card or Continue button.
SCENE AND COMPOSITION: a spacious wide open turquoise sea at sunset occupies the whole portrait. Low horizon with small islands far away: a lighthouse island to the left and a castle island to the right, not dominating. The sun low over the horizon makes a long gold-coral reflection of crisp rectangular pixels across saturated turquoise and blue water. Sky consists of sharply stepped pixel bands of orange, pink and purple with a few blocky clouds, no smooth gradients. Clean low-poly pixel-art game aesthetic, flat shading, no realistic materials or smooth vector cartoons. Keep the middle of the image spacious and calm; this is a loading moment, not a menu.
At the top, place the exact logo "MAREA" in the same angular thick substantial extruded lettering as image 1, large and legible with safe margins, warm stepped sunset fills and navy shadows. Do not add any other top controls.
In the lower part, at roughly three quarters of screen height, place the label "Si salpa..." centered above one broad horizontal loading bar. Label is cream, clean angular game text with a dark navy outline and subtle solid shadow, readable at phone scale; use exactly three dots.
The loading bar is made of pixel waves, with a thick dark navy outer frame, narrow cream rim and hard navy shadow matching image 3. Fill EXACTLY TWO THIRDS of its length from the left with bright turquoise, cyan and cream stepped pixel waves. The remaining right third is dark navy, clearly unfilled. Place one SMALL wooden sailboat with cream triangular sail at exactly the two-thirds boundary, floating on the bar as the progress indicator; use the wooden boat design in image 1. The boat is part of this loading widget; it must not be a large foreground boat. No percentage label.
Below the bar near the bottom, place a small shallow cream paper tip card with slightly rounded corners, thick navy border, solid navy shadow, same kit as C1. Within it, set dark navy clean upright angular readable game text EXACTLY: "Consiglio: con la barca raggiungi le altre isole." Wrap this in two or three balanced lines if needed; preserve the colon and period. Give text generous padding.
EXACT TEXT WHITELIST: "MAREA", "Si salpa...", "Consiglio: con la barca raggiungi le altre isole." No other words, numbers, settings icon, buttons, copyright, version, watermark or extra HUD.
TYPOGRAPHY AND MATERIALS: match image 1 logo and image 3 interface; angular expressive sculpted display logo, simple clean angular sans for loading label and tip. Never Titan One, Fredoka, Nunito or swollen bubbly rounded app type. No glassmorphism, no smooth app gradients, no realistic ocean, no familiar game trademarks or characters. Palette and frames must make this feel like the direct continuation of both supplied MAREA screens.
```

