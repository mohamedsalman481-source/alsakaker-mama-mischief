# Mischief inventory art

Production assets for the original family game **السكاكر: مقالب مع ماما / Alsakaker: Mama Mischief**.

## Atlas contract

- `assets/props/tools.webp`: 1024×768, 4 columns × 3 rows, 256px square cells.
- `assets/props/ingredients.webp`: 1536×1024, 6 columns × 4 rows, 256px square cells.
- Anchor for UI rendering: `[128,128]` (cell center). Content fits in a centered 218px box, leaving at least 19px padding.
- `assets/props/props.json` contains exact item reading order, frame rectangles, dimensions, file sizes and SHA-256 checksums.
- Both outputs retain genuine generated alpha. The ingredient source has maximum alpha254; it is intentionally preserved rather than artificially made opaque.

## Generation

Built-in ImageGen was used for all raster artwork. Initial atlas generations were followed by a targeted gutter correction for each atlas. Original generated PNG files are unchanged. Final processing only crops individual cells to alpha-derived foreground bounds, downsizes proportionally, centers within256px cells and encodes WebP. No painting, recoloring, fake transparency or outside asset sources.

Final selected PNGs:

- Tools: `/workspace/scratch/0452703c14e0/generated_images/exec-2dc71130-e69e-414c-b607-4d43b257f0a3.png`
- Ingredients: `/workspace/scratch/0452703c14e0/generated_images/exec-72f02eba-316d-4295-b6ef-10d50e924b20.png`

## Initial prompts

### tools

Use case: stylized-concept. Asset type: production transparent inventory sprite atlas for an original cheerful cartoon stealth/prank family game. Create EXACTLY FOUR COLUMNS by THREE ROWS of equally sized SQUARE CELLS, a perfectly regular 4x3 grid, 12 separate crafted prank props. Transparent RGBA background, no grid lines. All 12 props isolated and wholly inside their own square cell, aligned cell centers, big generous transparent gutters. Glossy appealing hand-painted animation finish, toy-like rounded forms, strong readable silhouettes and candy-bright cyan, peach, yellow and pink, consistent soft upper-left lighting, slight three-quarter catalog view. Must read clearly as inventory icons at small size. No words, numbers, labels, lettering, interface, people, scenery or cast floor shadows. Exact LEFT-TO-RIGHT, TOP-TO-BOTTOM reading order: top row cell1 a white ceramic mug with a giant playful bubble-foam star on its OUTSIDE rim, bubbles all outside mug, harmless party decoration; cell2 a yellow toy rubber duck with one neat strip of teal tape around its base, a squeaker prank; cell3 colorful paper confetti popping from a short purple cardboard party popper; cell4 an open small washable silly black moustache sticker kit, pink card backing with black moustache sticker; second row cell1 a miniature clothesline with three colorful striped socks held by tiny pegs; cell2 a compact googly-eye plant decoration kit, one tiny green potted leaf with large funny craft eyes and spare eyes; cell3 a cheerful glittery gold star ribbon party badge; cell4 a small whimsical teal and coral musical box with winding key and two floating musical notes as physical decorative shapes; third row cell1 small cake decoration consisting of large white sugar googly eyes beside a tiny striped paper party hat, not a whole cake; cell2 a bouquet of three candy-colored balloons tied to a soft orange cushion; cell3 a washable smiley rubber stamp beside a purple ink pad; cell4 a cute plush kitten mounted on a short broad toy spring with rounded base. No dangerous realistic traps, no weapons, no copyrighted character. All objects comparable scale, all cells isolated with true alpha.

### ingredients

Use case: stylized-concept. Asset type: production transparent inventory sprite atlas for an original cheerful cartoon stealth/prank family game. EXACTLY SIX COLUMNS by FOUR ROWS of equally sized SQUARE CELLS, a perfectly regular 6x4 grid, 24 separate ingredient icons. Transparent RGBA background, no grid lines, NO text. Every single item wholly inside its own square cell, centered, large transparent gutters, no overlaps between cells. Glossy appealing hand-painted animation finish, toy-like rounded chunky forms, strong readable silhouettes and candy-bright cyan, peach, yellow and pink, consistent soft upper-left lighting, slight three-quarter catalog view. Inventory readable at48px. No words, numbers, labels, lettering, branding, interface, people, scenery or cast floor shadows. Exact LEFT-TO-RIGHT, TOP-TO-BOTTOM reading order: ROW ONE: 1 pink soap bar with two little bubbles; 2 bright yellow sponge; 3 yellow toy rubber duck; 4 teal adhesive tape roll; 5 small stack of colored craft paper sheets; 6 spool of pink ribbon. ROW TWO: 7 one silly curled black moustache sticker on a small mint backing; 8 two thick chalk sticks, white and aqua; 9 three colorful wooden clothespegs; 10 pair of large white craft googly eyes; 11 small purple gluestick with cap removed, no label; 12 tiny clear jar of gold craft glitter with pink lid. ROW THREE: 13 colorful toy battery, simple unbranded rounded battery with plus-mark-free cap; 14 little shiny golden toy bell; 15 pair of white sugar eye cake decorations with black pupils; 16 small striped pink party cone hat; 17 three inflated colorful balloons tied together; 18 soft orange cushion. ROW FOUR: 19 purple washable ink pad, open; 20 wooden rubber stamp with a smiley face symbol on its side; 21 cute little cream plush kitten toy; 22 short broad silver toy spring with rounded ends; 23 big old-fashioned brass door key; 24 teal wind-up toy alarm clock. Every object entirely visible, no extra objects, no dangerous realistic traps, weapons or copyrighted assets. Precisely 24 objects in exactly 6x4 regular cells, one requested icon per cell, strong bright colors and true transparency.

## Targeted gutter corrections

### Tools

Use case: precise-object-edit. Edit target: the referenced FOUR-column by THREE-row transparent icon atlas. Preserve the same12 objects exactly, same order and colors and glossy style. Single required change: scale every individual icon down by25% around its exact cell center and add large empty transparent gutters. Keep exact4x3 square-cell layout. Every whole object, including musical notes, cat ears, balloons and loose confetti, must be entirely inside its own cell with at least30px empty transparent margin. The yellow balloon currently crosses upward into the plant cell and the kitten ear crosses into musicalboxcell: fix these by moving each entire icon to the precise center of its correctcell and scaling smaller. No fragments of neighboring icons in any cell. Keep every component of all12 objects intact. No text, people, floor or painted background. True alpha transparency, all spaces empty.

### Ingredients

Use case: precise-object-edit. Edit target: the referenced 6-column by4-row inventory icon atlas. Keep EXACTLY the same24 items, identity, colors, glossy style and order. Required single change: REDUCE EACH ITEM'S SCALE BY ABOUT25% around the exact center of its original square cell. There must be at least30px of fully empty transparent margin inside EACH edge of EVERY cell, including tiny separate pieces. No item may touch or cross a grid boundary. Keep the exact6x4 square-cell layout,1536x1024 canvas, all objects centered in their respective256x256 cells. Keep transparency genuinely transparent; no background image or gradients, no text, no grids. Full objects remain intact and entirely visible, no cropping. Current cells for clothespegs, balloons, cushion, spring, key are touching boundaries: especially fix these, but scale all24 consistently. Do not add/remove/reorder any icon. Output only the corrected transparent atlas.

## QA

Inspected both final atlases against a dark blue composite, including every cell and small-size readability. Gutter correction removed neighboring fragments and clipped balloons/ears. Confirmed regular frame counts, genuine alpha, nonempty content in every cell, and maximum generated bounds inside source-cell edges before packing.

