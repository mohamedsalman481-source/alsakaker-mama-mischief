# Character artwork: Mama Mischief

Three original production atlases were generated with the built-in ImageGen tool using the existing family cartoon portraits as identity references. This is original family character artwork, not art from Neighbours from Hell. All characters are fully clothed, and all reactions are affectionate, harmless comedy.

## Runtime files

| File | Size | Layout | Anchor |
| --- | --- | --- | --- |
| `assets/characters/layla.webp` | 1536 × 1024 | 3 columns × 2 rows; 512 px cells | [256, 490] |
| `assets/characters/layali.webp` | 1536 × 1024 | 3 columns × 2 rows; 512 px cells | [256, 490] |
| `assets/characters/mama.webp` | 1536 × 1024 | 3 columns × 2 rows; 512 px cells | [256, 490] |

The portrait files are unchanged copies of the existing family cartoon references. Original generated PNGs remain in the conversation workspace; compressed runtime atlases are included here. Alpha channels were retained and checked on a cyan composite. No background-removal algorithm, repainting or recoloring was used after generation. Each atlas was cropped, uniformly scaled across its six frames, and placed at a common anchor. Scale the mother taller than the girls in the scene; each atlas is independently normalized to a maximum content height of 480 px.

Frames, in reading order:

0. Idle.
1. Walk A.
2. Walk B.
3. Girls: sneak/shush. Mama: lean forward and investigate a sound.
4. Girls: kneel and set up a prank with empty hands. Mama: surprised hands half-raised.
5. Girls: delighted celebration. Mama: funny surprised reaction.

All figures face right in a side-on three-quarter view. Mirror horizontally to face left. The atlas is fixed-scale and baseline-aligned; do not trim each frame again at runtime.

## Prompt set

**Common spec:** identity-preserve; production sprite atlas for an original 2D family stealth comedy game. Reference image provides identity/style only; derive full body. Exactly six isolated full-body figures in a precise 3 columns × 2 rows grid on a 1536 × 1024 canvas. Genuinely transparent alpha background; no panel borders, text, labels, environment, floor, baked shadows, halo, outlines or watermark. Whole bodies and feet visible, generous gutters. Same scale, costume, face and hair in all six cells. Face right in side-on three-quarter view, slightly turned to the viewer. Polished, appealing animated-film illustration with a clear silhouette, warm soft upper-left light, and detail readable at 100 px. Grounded family-friendly action with no violence. Common center and feet near 95% cell height.

**Layla:** reference `family-layla.webp`; longer loose tousled brown curls, brown eyes and recognizable smile. Pale teal short-sleeved T-shirt, deep teal dungaree shorts, pale blue socks and purple canvas sneakers. Childlike proportions. No surfboard or flotation vest. Frames: idle with mischievous smile; two opposing walk poses; crouching sneak with finger near lips; crouching and using hands to set up a harmless prank; delighted surprise with hands up.

**Layali:** reference `layali.webp`; short dense tight brown curls, brown eyes and recognizable smile, distinct from her sister. Cream T-shirt with tiny coral/teal floral pattern, coral-pink overall shorts, white socks and aqua canvas sneakers. Same six poses as Layla, with identical costume and facial identity across frames. No surfboard or flotation vest.

**Mama:** reference `mama.webp`; beautiful young Egyptian mother with the same recognizable face and warm smile. White hijab covering hair and neck, loose modest white long-sleeved tunic reaching mid-thigh, pale sage straight trousers and white sneakers. Elegant adult proportions, expressive animation-style head, consistent shape across six frames. Frames: relaxed idle; two opposing walking poses; investigate a sound with hand near ear; comic surprise with hands half-raised; funny raised-eyebrow open-mouth reaction with hands up. No monster face, pain, harm or weapons.

## Repacking

`pack-character-art.py` is optional maintenance tooling. It requires Pillow and source PNGs generated to the same 3 × 2 specification. Finished WebP files are already bundled and need no Python tooling to run the game.

```sh
python scripts/pack-character-art.py --sources character-sources.json
```

The JSON maps `layla`, `layali`, `mama` to their generated PNG paths. Exact runtime rectangles are in `assets/characters/sprites.json`.
