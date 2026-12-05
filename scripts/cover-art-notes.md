# Responsive cover artwork — bright revision

Generated with the built-in ImageGen tool, not a screenshot, stock image or vector substitute. These are two separately composed production covers using the existing family cartoon portraits as identity references. No gameplay or room assets were changed.

| Runtime file | Dimensions | Bytes | Composition |
| --- | --- | --- | --- |
| `assets/cover-wide.webp` | 1536 × 864 | 261756 | Family grouped on right; calmer left 35% for HTML title/buttons. |
| `assets/cover-tall.webp` | 1024 × 1536 | 219988 | Family below; warm calm upper wall for phone title/buttons. |

Combined weight: **481744 bytes**. Both are opaque RGB WebP, quality 89. Generated originals were left intact. The wide source was resized to the production 16:9 canvas, and the tall source retained its 2:3 composition. No repainting or color replacement was performed outside ImageGen.

## Reference roles

1. `assets/characters/portrait-layla.webp`: identity reference, longer loose brown curls and teal clothing.
2. `assets/characters/portrait-layali.webp`: identity reference, shorter tighter brown curls and floral pink clothing.
3. `assets/characters/portrait-mama.webp`: identity reference, lovely young Egyptian mother with white hijab and white modest tunic; sage trousers.

## Common prompt

Use case: stylized-concept. Production cover illustration for an original premium family mobile comedy game, not a screenshot. Preserve all three recognizable facial identities with a polished modern glossy animated-film finish. Adorable young Egyptian curly-haired girls with big brown eyes, warm skin and distinct hair/clothing. Exactly those three people. A bright stylish Egyptian family apartment caught in a silly harmless prank: sisters giggling in the foreground, Mama behind reacting playfully surprised with raised hands and a delighted open-mouth smile. No pain or aggression. Rich expressive eye contact, clean silhouettes, expert family game key art, smooth textures, crisp lighting. Punchy saturated coral, hot pink, sunflower yellow, mint and lime accents; warm sunlit peach walls; candy-bright furniture; joyful sparkling daylight. Confetti and iridescent soap bubbles curve around the family. Full bleed. No text, lettering, written signs, logos, watermark, fake UI, borders, panels, dark/navy/blue framing, blue walls, gloomy shadows or sprite atlas.

## Wide composition prompt

Landscape 16:9. Entire family group in the right 60%, with sisters large in foreground from x50% to95% and mother behind around x70%. Clear, beautiful faces. Left35% is a naturally quieter sunlit peach/coral apartment wall with a hint of mint sofa near bottom, a small soft plant at far left and minimal detail for real HTML title/buttons. No confetti clutter in the left center. Strong asymmetrical composition, near eye-level, glimpse of bright apartment doorway, warm pink furniture and Egyptian apartment exterior in the distance. No dark overlay.

## Tall composition and refinement prompt

Portrait 2:3, 1024 ×1536. Family clustered in lower half, Mama behind, both girls in front. Upper third calm warm peach/coral apartment wall with subtle molding and sunlight, reserved for real HTML title/menu. Mint/coral furniture at sides. Faces crisp and readable on phones.

The first tall generation placed Mama too high for the menu, so a native ImageGen edit adjusted only framing: extend the same warm peach wall above and shift the family/furniture composition down, preserving all faces, expressions, costumes, quality, colors and family interaction. Keep top35% calm wall, molding and sunlight only, with no people or large objects there. More lower-body cropping was allowed. This refinement was inspected before compression.

## QA

Both finished compressed files were decoded and visually inspected. Likenesses, joyful expressions, no-text constraint, intended safe areas and bright warm palette passed. The covers have no blue side panels. Original generated PNGs remain in the conversation workspace under `generated_images/`.
