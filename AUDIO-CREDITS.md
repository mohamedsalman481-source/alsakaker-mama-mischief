# Mama Mischief — music and sound

All eight musical themes and all thirteen event effects are original procedural compositions made for **السكاكر: مقالب مع ماما / Alsakaker: Mama Mischief**. They are generated locally by the Web Audio API. The module contains no recordings, copyrighted melody quotations, sampled music, borrowed game sound effects, voice impersonations, speech services or network requests.

The original musical compositions, instrument synthesis and original sound-effect material in `audio.js` are dedicated to the public domain under **CC0 1.0 Universal**: https://creativecommons.org/publicdomain/zero/1.0/ . This notice covers the original audio material. It does not grant rights to family likenesses, portraits, names, character artwork, fonts or other game assets.

## Themes

Each stage has its own theme, with a 16-bar phrase cycle, a distinct original motif, harmony, tempo, groove and lead instrument. The second half answers the opening phrases. Short plucked notes and sparse accompaniment leave room for the comic effects.

| Index | English title | Arabic title | Base BPM | Lead |
| --- | --- | --- | --- | --- |
| 0 | The Biscuit Blueprint | خطة البسكوت | 94 | Pizzicato |
| 1 | Sneakers on Tiles | خطوات على البلاط | 104 | Wooden mallet |
| 2 | Remote Control Tango | تانجو الريموت | 108 | Soft reed |
| 3 | Laundry Foxtrot | فوكستروت الغسيل | 112 | Toy keys |
| 4 | Balcony Tiptoe | خطوات البلكونة | 98 | Soft flute |
| 5 | Birthday Detour | تحويلة عيد الميلاد | 120 | Bell |
| 6 | The Great Cushion Caper | خطة المخدة الكبيرة | 126 | Pizzicato |
| 7 | Mama's Last Laugh | الضحكة الأخيرة لماما | 132 | Marimba |

`setTension(0..1)` smoothly raises the active tempo by up to 24% and adds ticking percussion and a short suspense ostinato. It does not restart the current phrase or create a second soundtrack. Tension can fall back naturally when the children escape.

## Integration

```js
import MischiefAudio, {MISCHIEF_THEMES} from './audio.js';
const audio = new MischiefAudio();
await audio.unlock(); // Call from a real pointer or keyboard gesture.
audio.play(0);        // Select stage 0–7.
audio.setTension(.7); // Continuous stealth/chase intensity.
audio.fx('prank');
audio.pause();
await audio.resume(); // Keeps the musical phrase position.
audio.setMuted(true);
await audio.dispose();
```

The module also exposes `setVolume(0..1)` and the read-only `effectiveBpm` getter. `unlock()` and `resume()` resolve to false if browser audio is unavailable or a user gesture is still required; the game can continue silently. `dispose()` is terminal for that instance.

Supported effects: `step`, `take`, `combine`, `setup`, `prank`, `combo`, `spotted`, `hide`, `decoy`, `caught`, `win`, `lose`, `click`. Unknown names safely return false. Event effects are individually rate-limited. A result jingle may play after `pause()`; pause cancels all sound already scheduled, while a subsequent explicit `fx('win')` schedules only the requested jingle.

## Runtime and verification

- One AudioContext, one short look-ahead scheduler, no external files or dependencies.
- At most 64 concurrent voices. Under artificial simultaneous-event stress, effects can replace a music voice rather than grow the voice count.
- Pausing removes the scheduler and stops/disconnects all currently tracked voices, including future scheduled notes. Disposal also closes the context.
- Short gain envelopes, modest default master volume and a dynamics compressor control the mix.
- Offline lifecycle mocks simulated 80 seconds per theme (640 seconds total), every effect, both tension directions, concurrent unlock, pause/resume, muting and disposal. The 64-voice cap held under all-effects-at-once stress. There were zero scheduler timers and zero voices after pause/disposal; only one context was created.
- These structural tests do not replace listening on a physical phone. Browser audio policies, device volume and mobile speaker response still apply.
