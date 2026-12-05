# Hiding-place props

Created through built-in ImageGen for the original game **Alsakaker: Mama Mischief**.

## Integration

`assets/props/hideouts.webp` is a transparent 3-column×2-row atlas, 768×512, square256px cells. Readingorder: kitchen draped table; living teal armchair; bedroom wardrobe; bathroom privacy curtain; balcony leafy planters; studio striped toy tent. Each object's feet/bottom align to anchor `[128,242]`. All content fits inside a224px box, centered horizontally and aligned to that baseline. See `hideouts.json` for frame rectangles.

Suggested sprite rendering: floor anchor at room x.55/y.91, respecting the renderer's own room-to-world projection. Default render square size130worldpx. A planted sprite should use anchorY242/256, not its visual center.

## Source and processing

Generated source: `/workspace/scratch/0452703c14e0/generated_images/exec-5e1a1603-40e7-4f83-8100-1ef352d5fe5b.png`. Original PNG remains unchanged. Processing only crops each sourcecell to its generated alpha bounds, scales proportionally, places at a shared baseline and compresses toWebP. No repainting or recoloring. The source contains RGB color under fully transparent pixels; transparency is genuine alpha and retained.

## Prompt

Use case: stylized-concept. Asset type: production transparent game sprite atlas of hiding-place props for an original family stealth comedy game. Create exactly THREE COLUMNS by TWO ROWS of equal SQUARE CELLS on a1536x1024 transparent RGBA canvas. One complete object in each cell, centered with matching feet baseline and at least45px fully empty transparent gutters on all four sides of EVERY squarecell. No grid lines, labels, numbers or text. Six cozy colorful furniture hiding places, same refined glossy hand-painted children's animation look, rounded chunky forms and warm upper-left lighting, side-on slightly elevated three-quarter cutaway-game camera. Strong readable silhouettes at100px height. Exact readingorder left-to-right top-to-bottom: TOP LEFT kitchen: small pretty rectangular side table entirely draped with a cream cloth with turquoise hem, cloth nearly reaches floor, one softly lifted front corner suggesting room for a cartoon child to hide underneath, no child visible. TOP MIDDLE livingroom: plump teal upholstered armchair with tall back, curved arms and four short woodenfeet, tiny mustard cushion. TOP RIGHT bedroom: small freestanding pretty cream-and-peach wardrobe with rounded crown and one door slightly open, dark empty interior, no person. BOTTOM LEFT bathroom: freestanding curved shower/privacy curtain on its own pale metal rounded frame with broad feet; curtain coral pink and cream stripe, closed except tiny narrow dark gap, isolated no bathtub. BOTTOM MIDDLE balcony: dense lush leafy planter cluster with broad rounded green leaves, two contrasting terracotta and turquoise pots, bushy enough to hide behind, a complete single grouping. BOTTOM RIGHT studio/playroom: small striped pink-and-teal triangular toy tent with cream folded door flaps around a dark empty opening, rounded floor mat, no person. All full furniture objects wholly visible and isolated on genuine transparent background. Comparable overall visual height but natural proportions. No characters, no environment, no scenery, no walls, no floors or cast floor shadows. No copyrighted game assets. Every prop entirely within its owncell, generous transparent margins, same camera and lighting throughout.

## QA

Verified all six full objects remain inside their source cells before packing. Inspected the packed atlas against dark blue, checked all cells nonempty, truealpha and16px+ horizontal gutters. Wardrobe and curtain have clear dark hiding gaps; tablecloth and denseplants are distinct from room furniture. No people, text, UI or background planes are present.

