# Mama Mischief — original room backgrounds

Generated with the built-in ImageGen tool (six separate production calls). Originals were inspected at generation size, then resized only with Pillow/Lanczos to 900×600 and encoded as WebP quality 90. No web imagery or existing commercial game assets were used.

## Integration

`assets/rooms/`: `kitchen.webp`, `living.webp`, `bedroom.webp`, `bathroom.webp`, `balcony.webp`, `studio.webp`.

All are 900×600, straight-on side-view cutaway scenes. Most fixtures meet the floor around y=0.76–0.79. Keep walking characters anchored around y=0.91, with their feet in the clear foreground floor strip. No faces or labels are baked into the backgrounds. Room names and interactive hotspots should be separate UI layers. Suggested anchors for in-world fixtures are x=.25, .50 and .76; customize labels to the engine's chosen targets.

## Shared prompt used verbatim

Use case: stylized-concept. Asset type: production background for an original family stealth/prank game. A single empty room, contemporary Egyptian home, polished high-end cartoon game illustration, expressive rounded forms, glossy hand-painted textures, strong turquoise/coral/sunny-yellow accents, warm daylight. Straight-on SIDE VIEW dollhouse cutaway camera, orthographic elevation rather than top-down or isometric. Landscape 3:2 composition. Entire back wall visible, floor begins at exactly 78% down the image; bottom 22% is a clean uninterrupted flat walking floor for separately animated characters. Place all furniture against the back wall mostly above that floor line. The far left and right edges should remain open and clear for doorways, no thick outer frame. Large readable furniture shapes with space between, beautiful at small game resolution. NO humans, animals, characters, text, labels, UI, watermark, logo, borders, weapons, danger, traps or mess.

## Distinct room additions

### Kitchen

Room: a cheerful turquoise and warm pale-peach kitchen. Back wall has modest cabinets, safe closed stove/oven, farmhouse sink, a blue fridge, kettle and a few plates. Small high window with soft Egyptian apartment rooftops outside. A clear work counter at middle right. Cozy breakfast atmosphere, decorative ceramic patterned strip. No foreground island or table blocking floor.

### Living room

Room: a bright cozy living room. Teal sofa against center back wall with coral/yellow cushions, a standing TV on a low cream cabinet on right, small coffee table tucked above floor line, side table with plant on left. Peach walls, framed abstract family-safe floral prints, sunny window and pastel curtains. Neat stylish middle-class Egyptian apartment. No foreground furniture blocking walk strip.

### Bedroom

Room: a cheerful bedroom with pale lavender walls. A cream double bed in center back wall facing directly forward with turquoise quilt and yellow/coral pillows, a tall mint wardrobe on left, a small coral vanity desk and oval mirror on right. Tiny bedside lamp and framed flowers. Bed feet end above 79% of image, foreground walking strip completely clear. Soft sun from high window, no bedside objects on walking floor.

### Bathroom

Room: a clean playful bathroom with turquoise-and-white patterned tile walls. Freestanding rounded white tub against back wall on left with an empty towel rack, white sink and mirror at center right, coral laundry basket at far right, yellow rolled towels on small shelves. No toilet necessary. Window with frosted blue glass. Bottom 22% bright pale-turquoise tile floor empty for walking; fixtures end above this clean foreground strip. Friendly dry bathroom without water on floor.

### Balcony

Room: a broad sheltered Egyptian apartment balcony with a sturdy turquoise metal railing, terracotta planters of jasmine and basil, two small coral lounge chairs and a tiny cream side table, yellow striped shade awning overhead. Distant warm cream Cairo apartment buildings, palms, satellite dishes and soft blue sky beyond railing. Entire setting seen straight-on across the balcony, not looking lengthwise. Railing top near 58% height. All chairs and planters against railing above 78% baseline. Full-width bottom22% terracotta tile floor completely clear. Safe enclosed balcony, no gaps.

### Studio / playroom

Room: a playful children's art and toy room with warm pale mint walls. Small sunny yellow art desk against center back wall with paper, chunky crayons in a cup and a safe round-tipped craft brush. A coral bookshelf on left with large colorful books and a few plush teddy toys. Turquoise lidded toy chest on right, childlike framed flower drawings, bunting high overhead, window showing palms. Furnishings stop above 78% floor baseline. Bottom22% warm wood walking strip absolutely empty. No scattered toys on floor, no text in drawings or books.

## Inspection

All six generation outputs were visually inspected. The scenes have a consistent light direction and style, distinct room silhouettes, readable furniture, no baked text/characters, and open foreground floor. The bathroom and balcony contain denser decorative tile/skyline patterns; labels and icons should use opaque backing for readability. The bedroom wardrobe and living room edge arches can visually support hide/door locations, but no collision geometry is implied by the raster scene.
