# V2 Reel guide (DRAFT: use for posting only after Abraham approves the sample)
Replaces KINETIC_GUIDE.md. The old style was words on black with a robotic voice; it got almost no views. Do not go back to it.
Sample: `videos/v2-ab-luck.mp4` = `scripts/v2-ab-luck.json` + `tools/v2/ab.html`.

## Rules
1. SHOW, don't tell. Each video is one thing happening on screen (a race, a simulation, something breaking, a before/after). If the idea works only as text, pick another angle.
2. The first frame is already full and moving, with the hook caption visible. No intro, no "let me explain", no section cards, no "follow for more" card.
3. Hook = a claim the viewer wants to see proved ("These two buttons are the same. Watch one win anyway.").
4. 20-30 seconds, 7-10 short lines, one idea. Something new on screen every 1-2 s. Never leave a frame still for over 2 s.
5. End on a line that runs into the first line, and return to the first frame, so it loops.
6. Real data only: run actual simulations; never invent statistics, quotes or incidents.
7. Each video gets its own scene and colours. Keep only the characters, caption style and voice. Do not re-skin the A/B sample.
8. Keep the important things between y=200 and y=1540; Instagram's buttons cover the rest.

## Steps (from social-assets/)
1. `python3 tools/v2/voice.py scripts/X.json /tmp/X.wav tools/v2/tl_X.js am_michael 1.12` (first run downloads the voice, ~350 MB from GitHub). `show` = caption text when it differs from speech, same word count, `_` = silent filler.
2. Build `tools/v2/X.html` on `lib.js`: define `window.render(t)` as a pure function of t, plus `window.SFX`. Use `wt(line, word)` to land actions on spoken words.
3. Look at stills every second (no cut-off text, no crowded captions), then `python3 tools/v2/render.py tools/v2/X.html /tmp/X.wav videos/X.mp4` (~1 min).
