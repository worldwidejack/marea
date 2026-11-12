# G1 — Primo ingresso

Generazione: strumento integrato image_gen; nessuna API esterna, script di generazione o altro agente. Tre PNG verticali 1024×1536. Nessun rifacimento.

Riferimenti usati in ogni generazione: `assets/concept/titolo/titolo_3_tramonto.png` (stile) e `assets/concept/ui/hud2_3_mario.jpg` (mondo e avatar). A2 e A3 includono anche `assets/concept/titolo/dopo/a1_domanda.png`, prima schermata riuscita, come riferimento rigoroso per cornici e bottoni.

## A1 — a1_domanda.png

Tentativi: **1**. Risultato guardato: domanda e bottoni corretti, accenti compresi; barchetta ormeggiata, porto e tramonto presenti; nessuna scritta aggiuntiva. Buona continuità con la schermata iniziale.

Cosa non mi convince: il logo in alto è più grande del richiesto «piccolo»; titolo molto decorato e carta dominante. A 390 px di larghezza il testo del bottone blu è il più fitto della sequenza.

### Prompt finale (inglese)

```text
Use case: ui-mockup. Create screen A1 in an onboarding sequence for the original browser game MAREA. Output one finished full-bleed portrait image exactly 1024 x 1536 pixels, no phone frame, no hands, no surrounding presentation.
Reference image 1 is the approved MAREA title screen: this new screen is its immediate visual sequel. Match its pixelated sunset sea, stepped orange/pink/purple sky bands, turquoise water with chunky pixel reflections, dark navy outlines, warm thick angular beveled logo lettering and red pill button. Reference image 2 supplies the game world and avatar style: clean low-poly pixel art, flat colors, diagonal overhead perspective, wooden harbor, palms, red torii, stone plaza. Do not copy its HUD.
Scene: the same small wooden sailboat is now stationary beside the wooden pier of Borgo Marea at sunset. A cream sail, timber dock and turquoise sea are clearly visible below and around the interface. Show the harbor with palms, distant island silhouettes and sunset horizon. Everything is crisp faceted low-poly pixel art, matching the references, with stepped pixel textures and flat shading.
Layout: a small MAREA logo centered near the top, using exactly the first reference's angular warm sunset-filled lettering and thick navy extrusion, scaled down. In the center place one large pale wood card, thick dark navy border, subtly rounded rectangular corners, a hard solid offset shadow, minimal pixel wood grain. The card occupies roughly x=95..929 and y=440..1090. Its heading is large and highly legible, two centered lines if necessary, same angular chunky beveled lettering family as the MAREA logo but smaller. Below it are two large generously spaced stacked pill buttons, both inside the card: red primary button on top, dark navy blue secondary button below. Match the Gioca button's cream inset rim, thick navy outline and solid navy bottom extrusion; red is flat pixel-highlighted coral, not a smooth app gradient. Button text uses bold clean angular game lettering, readable and never round inflated bubble lettering. Strong contrast, calm spacing, consistent visual system.
Render ONLY these four text strings exactly, with correct Italian accents and punctuation:
Top logo: "MAREA"
Card heading: "Hai già giocato a MAREA?"
Red button: "È la prima volta"
Blue button: "Sì, ho già giocato"
No other text, labels, invented writing, settings icon, watermark, copyright, brands or recognizable external game references. No Titan One, Fredoka, Nunito, bubbly rounded fonts, glassmorphism, smooth gradients, photorealism, vector cartoon, plastic toy proportions or Roblox styling. The world remains visible behind the card, slightly darkened only if needed.
```

## A2 — a2_nome.png

Tentativi: **1**. Risultato guardato: «Come ti chiami?», «Mino» con cursore e «Avanti» corretti; avatar biondo sul molo con mano alzata. Cornice e bottone coerenti con A1.

Cosa non mi convince: la carta crema presenta venature che la avvicinano al legno di A1; avatar abbastanza compatto e più frontale che di tre quarti. L'insieme resta coerente con il riferimento di gioco.

### Prompt finale (inglese)

```text
Use case: ui-mockup. Create screen A2, name entry, the next onboarding screen of the original browser game MAREA. Output a single finished full-bleed portrait image exactly 1024 x 1536 pixels. No phone frame, no hands, no presentation surround.
Input images: reference 1 is the approved sunset title screen and controls the original art direction; reference 2 supplies the clean faceted low-poly pixel-art world and the blond avatar identity; reference 3 is the finished previous onboarding screen A1 and is the strict UI design-system reference. Reuse A1's thick navy borders, cream inset button rim, solid navy offset shadows, pale pixel wood grain, red pill button construction and angular beveled sunset title lettering. This must visibly be the next screen in the same sequence. Do not reproduce A1's question or choice buttons.
Scene: Borgo Marea wooden harbor pier at sunset, the same turquoise sea with chunky pink, coral and gold pixel reflections, stepped purple/pink/orange sky, palms, stone plaza and red torii in the background. A small wooden sailboat is moored alongside the dock, preserving continuity from the title screen and A1. The scene is diagonal overhead, clean faceted low-poly pixel art with flat shading and stepped pixel textures, no smooth realistic materials.
Composition: upper half contains a large cream paper card at approximately x=115..909, y=200..790, thick dark navy outline, slightly rounded rectangular corners, solid offset navy shadow, subtle pixel paper details. This paper card is a material variant of A1's pale wood card, with exactly the same border and shadow language. Heading near its top: "Come ti chiami?" using A1's warm thick ANGULAR beveled game lettering, smaller than a logo, clear and centered. Below, a large white inset text field with thick navy frame and square-ish subtly rounded corners. Center the entered name "Mino" in a clean legible angular game font, dark navy, with a visible vertical insertion cursor immediately after the o, positioned inside the field. Beneath the field, a large red pill button saying "Avanti", exactly the red button construction from A1: flat coral/red face with blocky pixel highlights, cream inset rim, thick navy outline and bottom extrusion.
Lower half: the blond male avatar from reference 2 stands on the timber pier, clearly visible and prominent, three-quarter view, one hand raised in a friendly wave. Blond chunky pixel hair, cyan-blue short sleeve shirt, dark shorts, bare lower legs, low-poly game proportions roughly six heads tall. Match reference 2's character rather than making a tiny chibi, toy or realistic person. Dock planks, mooring posts and water make his location unmistakable. Warm sunset lighting made of discrete flat color facets.
The ONLY visible text in the entire image is exactly these three strings:
"Come ti chiami?"
"Mino"
"Avanti"
The insertion cursor is a plain vertical line, not a letter. No MAREA logo on this screen, no other writing, labels, HUD, watermark, copyright, extra icons, brands or external game references. No Titan One, Fredoka, Nunito, inflated round lettering, smooth app gradients, glassmorphism, photorealism, vector cartoons, Roblox or plastic toy style. Preserve the first reference's sunset magic and the third reference's identical UI family.
```

## A3 — a3_personaggio.png

Tentativi: **1**. Risultato guardato: titolo e «Fatto» corretti; quattro linguette a icona (capelli, maglietta, pantaloncini, cappello), maglietta selezionata; sei colori e azzurro selezionato; due frecce; avatar grande sul tondo di sabbia con due palme. Nessuna scritta aggiuntiva. Bottoni e pannello coerenti con A1.

Cosa non mi convince: testa e piedi dell'avatar sono un po' grandi rispetto alle proporzioni a sei teste; il titolo occupa molta altezza. I tondini mostrano un lieve chiaroscuro più liscio delle superfici a pixel del resto.

### Prompt finale (inglese)

```text
Use case: ui-mockup. Create screen A3, character customization, in the same MAREA onboarding sequence. Output one finished full-bleed portrait image exactly 1024 x 1536 pixels, no phone frame, hands or presentation surround.
Input references: 1 = original approved MAREA sunset title screen, strict art direction; 2 = game HUD, supplies world and blond avatar design only, do not copy HUD; 3 = successful A1 onboarding screen, strict interface design reference. Reuse A1's thick dark navy outlines, cream inset rim on red pill buttons, solid navy shadows, pale pixel wood panel, angular sunset beveled heading lettering and pixel sunset palette. The screen must look like an immediate sibling of A1.
Scene/backdrop: vivid turquoise pixel sea with chunky gold/coral/pink sunset reflections, distant islands with low-poly palms, stepped orange-pink-purple sunset sky, a glimpse of Borgo Marea harbor framing the scene. No smooth gradients. Keep the world clearly visible behind the UI. This is the same clean low-poly pixel-art game world, diagonal overhead view, flat shading, nearest-looking pixel textures.
Composition: at the top, a single large centered title "Il tuo personaggio", on two lines if needed, angular chunky warm beveled lettering matching the original MAREA logo and A1's heading. Thick dark navy contour, cream-to-yellow-to-coral stepped color bands, solid navy extrusion. No separate MAREA logo.
The center of the image features a LARGE full-body blond male avatar, three-quarter view, standing upright on a small ROUND sand islet with exactly two palm trees, one on either side behind him. Match reference 2's blond chunky pixel hair, bright cyan blue short sleeve shirt and dark shorts. Visible bare lower legs and simple feet, approximately six-head-tall low-poly game proportions, confident neutral pose. The character must read as an editable in-game avatar, not a realistic person, inflated toy or tiny chibi. The island appears at the harbor's edge with water around it; don't cover the feet or palms with UI. Put one large navy/cream LEFT chevron button to his left and a matching RIGHT chevron button to his right. Only arrow icons, no words.
Below the avatar, a wide pale wood customization panel with A1's exact thick navy outline, minimally rounded corners and solid bottom shadow. It contains two orderly rows: first row has EXACTLY FOUR equally sized icon-only tabs, left-to-right hair, T-shirt, shorts, hat. These are simple clearly recognizable pixel-art icons with NO text. The T-SHIRT tab is visibly SELECTED with a warm cream/gold inset highlight and navy edge; other tabs use subdued dark blue frames. Second row has EXACTLY SIX circular color swatches, clearly separated and counted: cyan blue, coral red, golden yellow, leaf green, purple, cream. The CYAN BLUE swatch alone is SELECTED with a double cream/navy ring and a tiny checkmark if helpful. All swatches are circular, not extra controls, no labels.
At the bottom with a comfortable safe margin, one large red pill button with exact text "Fatto". Match A1's red face, blocky pixel corner highlights, cream inset rim, thick navy outline and solid bottom extrusion precisely. Text in cream angular beveled bold game lettering.
The ONLY text anywhere is exactly:
"Il tuo personaggio"
"Fatto"
All tabs, arrows and swatches are purely pictorial. No labels, invented text, extra navigation, logos, HUD, numbers, copyright, watermark, brands or recognizable elements of other games. No Titan One, Fredoka, Nunito, round inflated app fonts, smooth gradients, glassmorphism, realistic/PBR materials, vector cartoon, Roblox or plastic toys. Preserve coherent readable hierarchy and the first reference's sunset world.
```

## Consegna

- `assets/concept/titolo/dopo/a1_domanda.png`
- `assets/concept/titolo/dopo/a2_nome.png`
- `assets/concept/titolo/dopo/a3_personaggio.png`
- `assets/concept/titolo/dopo/codex/NOTE-g1.md`

Copiate le versioni selezionate dalla cartella generated_images di Codex, conservando gli originali. Non eseguiti git, build, test, server o modifiche agli altri file del progetto.

