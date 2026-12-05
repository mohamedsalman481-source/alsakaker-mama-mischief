# السكاكر — مقالب مع ماما / Alsakaker — Mama Mischief

An original family comedy stealth adventure. Layla and Layali explore a colorful Egyptian dollhouse, collect and combine tools, set harmless cartoon pranks, watch Mama's routine and escape together. Fully localized Arabic and English, with RTL/LTR layouts and touch-first controls.

## Play

Serve the repository root with an HTTP static server. No build, installation or third-party runtime packages are required. ES modules need HTTP; opening index.html as a file URL will not run correctly.

- Tap a room on the map to walk there. Tap a drawer to search it; tap the room floor to choose a precise location.
- Select two or three inventory items, then Combine. Each sister carries six items in her own bag. Items can be given to the other sister when they stand together, or put on the floor and recovered later.
- Use the journal to plan. The first episode teaches exact recipes. Later episodes give riddles; revealing a recipe counts as a hint and prevents a third star for that attempt. Invalid combinations do not consume items.
- Tap a prank marker once you have its crafted tool. Setup takes time and creates noise. The prank lands only when Mama actually visits its station on her routine.
- Sneak for quiet movement or run to move faster. Mama sees in her facing direction, notices nearby children, hears loud actions, investigates noises and chases a child she identifies. Passing her head-on in a narrow doorway or stairway is a catch.
- Hide before she clearly identifies your hiding place. The inactive sister stays where you left her. Calling her sends her toward you; joint setups require both sisters standing together. The helper heads for cover afterward.
- A toy alarm is consumed when placed. It rings after five seconds and draws Mama toward that location.
- Land the required number of pranks, then use the exit command. Both sisters must physically reach the exit; Mama and the timer continue while they travel.
- Three catches or time expiry lose the episode. Three stars require all pranks, no catches, no hints and the episode's combo goal. Two stars require all pranks; one star completes the required objective.

Keyboard: `1` / `2` switch sisters, `H` hides, `R` toggles running, `J` opens the journal, `Space` cancels the current order, `P` / `Escape` pause. Cancelling during a doorway crossing finishes that crossing safely before stopping.

The language button switches the whole interface, recipes, riddles, objectives, reactions and results. Links can use `?lang=ar` or `?lang=en`. Progress and preferences are saved in this browser's localStorage and do not sync between domains or devices.

## Eight episodes

| Episode | Objective | Time | Distinct challenge |
| --- | --- | --- | --- |
| فطار بالفقاقيع / Bubble breakfast | 2 of 3 | 5:00 | Four-room tutorial, timing and recipes |
| حرب الريموت / Remote control revolt | 3 of 4 | 5:30 | Extra route choices and combo planning |
| الغسيل عامل حفلة / Laundry day parade | 3 of 4 | 6:00 | Six rooms, louder tiled rooms and balcony |
| قضية الكيكة الضاحكة / The laughing cake caper | 3 of 4 | 6:30 | Locked playroom, reusable key and prank dependency |
| عزومة فوق السحاب / Balcony party | 4 of 5 | 7:00 | Joint setup and periodically louder balcony wind |
| سينما ومفاجآت / Movie night mayhem | 4 of 5 | 7:00 | Night lighting, stronger hearing, fast patrols |
| ماما بتفتّش! / Surprise inspection | 4 of 5 | 7:30 | A changing patrol order and joint setup |
| العملية: ضحكة ماما / Operation: Mama's laugh | 5 of 6 | 8:30 | Two locked doors, two joint setups, a dependency and maximum awareness |

Each episode has a different room arrangement, route, supplies and prank set. Twelve prank types have their own effects: bubbles, squeaking duck, confetti, moustache, paper socks, googly eyes, badge sparkle, music notes, cake decorations, balloons, smiley mail and spring kitten. Scene lighting, decorations and music vary by episode. Comedy is shown through original sprite poses, particles and translated Egyptian comic bubbles; no recorded speech service is used.

## Source structure

- `core.js`: deterministic game state, room graph, inventory, actions, cooperation, hearing, vision, chase, patrols, combos, exit and persistence validation.
- `data.js`: rooms, supplies, twelve recipes/riddles and all eight mission definitions.
- `main.js`: UI, mobile/desktop cameras, input, dialogs, localization and saving.
- `renderer.js`: dollhouse, six-frame character poses, room transitions, original props, view cone and prank effects.
- `audio.js`: eight original adaptive WebAudio themes and effects.
- `i18n.js`: matching Arabic/English string tables.
- `assets/`: six room paintings, three animated character atlases, portraits, tools, ingredients, hiding props, local Arabic font and licenses.
- `scripts/`: validation, reproducible asset notes and deterministic walkthrough planner.

## Validation

```sh
npm test
npm run check
node scripts/verify-walkthrough.mjs
```

Tests cover inventory conservation, capacity and cancelled crafts, transfers, gates and keys, movement, mid-doorway cancellation, cooperative setup, dependencies, station-based triggers, combos, facing and exposure, hiding, hearing, transit rerouting, delayed alarms, pause, timeout, capture, two-sister escape, saves and translations.

The integration planner completes every episode with all pranks and active Mama AI using normal collection, movement, crafting, hiding, setup and exit commands. It uses deterministic simulated timing forecasts for verification, with no item grants, forced wins, time edits or disabled AI. Its finale uses the alarm clock as a tactical distraction. It is a developer test, not an autoplayer shipped to players.

Browser QA checks Arabic/English interfaces, inventory collection and crafting, a successful prank and reaction camera, pause, and responsive portrait/landscape layouts. This does not replace testing on a physical phone or commercial usability testing.

## Credits and rights

The game logic, missions, dialogue, music and art direction are original. It is inspired by the comedy-stealth genre; it includes no Neighbours from Hell code, characters, scenes, levels or music. Family likenesses are based on the user's supplied references and existing commissioned cartoon portraits.

Original procedural audio is offered under CC0; see `AUDIO-CREDITS.md`. This audio license does not apply to family portraits/likenesses. The Arabic font is under the SIL Open Font License in `assets/FONT-LICENSE.txt`. ImageGen production prompts and atlas specifications are in `scripts/*art-notes.md` and asset JSON metadata.

## Hosting

Publish the contents of the repository root as a static site's root. Paths are relative, including language links and assets, so subdirectory hosting works. This export is independent of managed hosting and needs no accounts, API keys or build step.
