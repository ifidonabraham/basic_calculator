# Binary Understanding: playbook
The posting run reads this before every video. The daily review edits it when the evidence says so. Newest learning wins.
Abraham's verdict on the old videos (words on a black screen, robot voice): "terrible", "irritating". Never return to that look.

## The bar
Reference since 2026-12-31: `videos/v4-faceid.mp4` (source `tools/v4/faceid.js`, `faceid.html`, `scripts/v4-faceid.json`, `scripts/v4-faceid.cast.json`). Every video must look and sound at least this good. If it does not, do not post it: a skipped slot is better than a weak video. **If you would call it "mid", "okay" or "acceptable", that is a no.** (On 31 Dec v3-faceid was posted although the run itself judged it mid-quality. Do not repeat that.)
v3 (`tools/v3`, Kokoro voice, egg-head people) is retired for new videos. Its objects in `kit3d.js` can still be copied from.

## The formula (from studying Zack D. Films, neuronvisuals and other top faceless channels, Dec 2026)
1. **One surprising true story** about everyday tech, told like a person telling a friend. Not a lesson, not a list, no "5 tips", no "myth vs reality" labels.
   **Abraham, 2027-01-01: prefer true stories that sound like a conspiracy** and leave people with a question to argue about (secret tests, hidden listening, who decides what you see). It must be documented, and the video must say how big or small the effect really was. Never invent or hint at something the sources do not show.
2. **First frame is mid-action and strange.** First line is one short sentence that breaks a belief ("Your message didn't go to space."). No intro, title card, logo or "let me explain".
   **Shot 1 action (keep; tested 29-30 Dec, does not lower skips by itself):** one big object moves fast through a real, furnished place, hits something by about 1 s, and the result shows at once, whole and in frame. If the line says "tear", the viewer sees the tear. Model: shot 1 of `tools/v3/tap.js`.
3. **On test from 2026-12-31: 22-27 s, 50-62 words, 7-8 lines**, one question, stop when it is answered. Log `"test": "short"` in state.json. (Before the test: 25-40 s, 70-100 words, 10-12 lines; go back to that if the review says so.) New 3D shot about every 2.5-3 s, each with a different place, angle and camera move. Nothing still for more than 1.5 s.
4. **Show the exact thing being said**, landing on the word that names it (`wt(line, word)`).
5. **A "But..." turn** about halfway, then rising stakes with real numbers, a date or a place. Nigeria or Africa when it is truly part of the story.
6. **End on a punchline fact, or one unsettling spoken question** (v4-mood-test: "How do you feel right now? Are you sure that's you?"). No "follow for more", no question card. Last picture should connect to the first so it loops.
7. **Captions**: 2-5 words at a time, big, y about 1395. Keep key visuals between y=200 and y=1300.
8. **Sound**: every impact, cut and movement has a sound (`window.SFX`). `window.MUSIC='dark'` for tense stories, unset for playful ones.
9. **Truth**: open the source pages and check every number, name and date. Never invent. If a fact is only "suspected", say so.
   **Start with `FACTS.md`**: checked facts and working links for the next stories. For other stories, open links exactly as WebSearch printed them; an address typed from memory or altered is refused (PROVENANCE_REQUIRED), and so are some Wikipedia links. After one refusal, use another site from the search results.
   **If a story still cannot be checked, take the next unticked idea in the same run**, starting with those in FACTS.md. Never spend a second slot on an idea that already failed its fact check today (see state.json "failures").

## Variety
Never re-skin the ocean video. Each story gets its own world, palette and objects. Do not use the same setting twice in 5 posts. Reuse helpers in `kit3d.js`, and add new good ones to it (person, phone, room, city, chip, robot arm, coin...).

## How to build (v4, from social-assets/)
Everything installs itself from npm and pip. Allow about 45 minutes in total; the render alone takes 15-20.
1. **Script** `scripts/v4-<slug>.json`: `{"say","show"?,"tts"?,"align"?,"gap"?}`. `say`/`show`/`align` need the same word count (`_` = silent filler). `tts` = spelling for the voice, `align` = the words as spoken. Write for the ear: short sentences, contractions, a question, a twist.
2. **Voice** (since 2027-01-01, Abraham said the old voice still did not sound right) `python3 tools/v4/voice2.py scripts/v4-<slug>.json /tmp/voice.wav tools/v4/tl_<slug>.js michael 9 1.06`. Pocket TTS speaks 1-3 short lines in one breath: give them the same `"chunk"` number so the melody carries over. About 30 s a take; run it in the background and poll. It rejects takes where the model repeats itself. Afterwards check each line with a plain recogniser for added or missing words. `voice.py` (Supertonic) is only the fallback.
3. **Cast** `scripts/v4-<slug>.cast.json`: people by sex, race, age, skin, hair, outfit, face, pose (see `people.py`). Real faces that blink, look, smile and turn. Different clothes for each person (`outfitSolid` + `outfitColor`). Under-18s: ordinary clothes, ordinary scenes.
4. **Scenes** `tools/v4/<slug>.js`, modelled on `faceid.js`, using `kit.js`: `world` (photographed light), `room`, `person`, `phone`, `ui`, `projector`, `flare`, `look` (lens, focus, depth of field) and `film` (motion blur, soft shadows, bloom, film grade). Objects a story needs: build them with `RoundedBoxGeometry` and `mat`, and add good ones to `kit.js`. Stories without people work too.
5. **Sound**: in the html, `SFX=[[time,'folder/name',volume,pan]]` from 320 recorded CC0 sounds (`~/bu/node_modules/@fastmotion/sfx/sounds`). One sound per cut and per hit, on the exact word.
6. **Stills** `python3 tools/v4/film.py stills <slug> 0,0.3,0.9,... /tmp/a.png`, every ~0.8 s, then Read them. Two or three rounds. Look for: heads or hands inside each other, blown-out windows behind people, everyone dressed alike, subject under the caption, brackets off their target.
7. **Render** `nohup python3 tools/v4/film.py render <slug> /tmp/voice.wav videos/v4-<slug>.mp4 &`, then poll. If it is cut off, the same command with `mix` instead of `render` resumes. Then Read a contact sheet from the mp4.
8. Log `"format": "v4"` in state.json.
Do not run the `ara3d` package itself; `people.py` only reads the CC0 data files of `ara3d-data`.

## Known traps
- Black voids: all three first videos opened on 43-67% near-black picture. Use `studio({world:'dusk'|'day'|'teal'|'violet'|'warm'|'mint', floorY})` for a lit sky, horizon and coloured floor; a different world for each story. `sheet.py` prints DARK for mostly black stills: fix any before 3 s. A phone needs its screen on. Keep the world default light: extra key or ambient light blows out white objects.
- Labels and tags inside the 3D scene must not sit behind the captions (GPS "slower" tag was unreadable), and the phone or tick that proves the point must not slide out of frame (QR, first shot).
- Bloom: normal surfaces stay under 1.0; use `glow(color, 1.5+)` only for things that emit light. Keep lamp power modest or sand and metal blow out.
- Clone vectors shared by two curves. Rocks need `mergeVertices` (already in `rock()`). Sprites near the globe need `depthTest=false`.
- Put the camera so the key action is centred: the frame is narrow (9:16).

## Captions and posting
Log `posted_at` in real UTC (`date -u`), not Lagos time with a Z.
Caption: first line is the hook in new words, then 2-3 short human sentences with one extra fact not in the video, one real question, 3 specific hashtags. Write like a curious Nigerian techie talking to friends: plain, warm, no hype, no corporate tone. Do not claim personal experiences that did not happen.
Post with `share_to_feed: true`, `is_ai_generated: true` (the voice is synthetic and sounds real), and `thumb_offset` at the most striking frame.

## Learnings (daily review adds dated lines here, with the numbers behind them)
- 2026-12-31: Abraham asked for a much better picture and voice. Hence v4 (people, film lighting, recorded sounds, new voice). No numbers yet: compare v4 posts with v3 at 24 h.
- 2026-12-27: baseline. Old style: under 3 views a video, reported by Abraham. Under Grok's management: about 1,500 views, reported by Abraham. Measured over 94 old-style posts: 89% skipped within 3 s, 2.2 s average watch, median 8.5 views. The first 3 seconds are the whole fight: spend the most care on shot 1, its first line, its first sound and its motion.
- 2026-12-28: first three 3D stories, 10-16 h old: 34% skipped (old style 86%), 11.8 s average watch (old 2.1 s), views 168, 133 and 18 (old median 5). Keep the 3D story format and the belief-breaking first line. Early numbers: no topic is a winner yet.
- 2026-12-28: today's experiment: bright, full opening shot in a lit world (see JOURNAL). Record `"world"` in the state.json entry.
- 2026-12-29: tap-to-pay reached 1,426 views at 22 h (22% skipped, 17.4 s watch, 10 likes); the other seven 3D posts are at 20-188. A bright world alone does not fix the hook: bright openings ranged from 22% to 62% skipped. The two openings with least movement (QR 4.4, GPS 5.0) were skipped most (51%, 62%); the other six (7.2 or more) 22-34%. Eight posts, GPS only 20 views: provisional.
- 2026-12-29: numbers under 24 h old move a lot (ocean 18 views -> 188, 46% -> 34% skipped). Do not judge or copy a post before then.
- 2026-12-30: four of five slots on 29 Dec were lost at the fact check, all on one idea (contactless card). Account views fell from 1,530 to 153. Hence FACTS.md and the "next idea" rule above.
- 2026-12-30: eight 3D posts are now over 24 h old: median 162 views, tap 1,426. QR and GPS stayed the most skipped (51%, 59%) and still have the least opening movement. Movement is not enough, though: CrowdStrike scored 8.2 and is at 38% skipped (15 h old, provisional). Moth has 23% skipped and 16.1 s watch but only 169 views, so a good hold does not guarantee reach.
- 2026-12-31: opening action on six posts: 39, 26, 33, 38, 21, 33% skipped, median 33%, same as the eight before. Not a fix by itself; five of the six are under 24 h old, so provisional.
- 2026-12-31: all 14 3D posts are 36-40 s long and are watched for 8-17 s on average; tap, the best, holds 46% of its length, the median post about 32%. Hence the short-length test. Median views of the nine posts over 24 h old: 160.
- 2026-12-31: do not open on a bare number or a term that needs explaining. Ariane opened on "32,768" and holds least of the posts with over 100 views (8.1 s, 38% skipped; one post, 15 h old, provisional).
