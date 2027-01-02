# Binary Understanding: playbook
The posting run reads this before every video. The daily review edits it when the evidence says so. Newest learning wins.
Abraham's verdict on the old videos (words on a black screen, robot voice): "terrible", "irritating". Never return to that look.

## New look and voice since 2027-01-01 (v5). This section wins over everything below it
Abraham, after Dieselgate passed 2,200 views: he was right about length; now the picture must look real, "not just cartoon or drawn images", and the voice must be smoother. So:
- **Picture: v5** (`tools/v5`). Real filmed clips, photoreal AI shots and clean graphics on top. No 3D or drawn characters. Model: `tools/v5/vizio.py`, film `videos/v5-vizio.mp4`. v4 (`tools/v4/*.js`, `people.py`) is retired for new films. If the scheduled prompt still says "v4 film pipeline" or "3D scenes", do this instead.
- **Voice: `tools/v4/voice4.py`** (Qwen3-TTS, run locally, in the channel's own designed voice `voice_ref/story_b.wav`).
- **Story: an exposé, not a lesson.** Abraham: "they want juicy story, not mere explanation ... exposure to things they don't already know". Views on 1 Jan, early: Dieselgate 2,275 (51 s watched, 13% skipped; **19,159 and 68 s by 20 h**), Y2K 1,454, mood test 1,325, XZ hack 933; "how it works" posts mostly 120-200. One exception: Great Seal, 159 at 3 h. So: a named company, government or person, what they hid, how it worked, who caught them, what it cost them, and what they still do today. Explain only what the scandal needs. Plain "how it works" ideas go to the bottom of IDEAS.md.
- **Experiment since 2 Jan 2027, new films only: the machine gives itself away.** First 3 s: the product itself doing the hidden thing, with one readout that flips on the key word (Dieselgate: 2.7x falls to PASS). No stock actor reacting as shot 1. The same object returns all the way to the last shot. This replaces the "face that changes" opening in step 4 for now. Stock clips rarely show the cheat, so draw the readout on top of a real or AI shot of the machine. Log `"opening": "machine"` (`"other"` for the films already finished; post those as they are).
- Always fair: say what they admitted, denied or paid. "Caught", "secretly" and "sold" need a source. Never invent a villain.

**Building a v5 film** (about 2 hours: voice 45 min, render 25 min, the rest pictures)
1. Facts and script as below: 280-350 words, about 2 minutes. Script file `scripts/v5-SLUG.json`.
2. Voice: `nohup sh -c 'for i in 1 2 3 4; do python3 tools/v4/voice4.py scripts/v5-SLUG.json ~/v5/voice.wav tools/v4/tl_SLUG.js && break; done' > ~/v5/voice.log &`. Names the aligner does not know go in `EXTRA` in `voice.py`. Work on the pictures meanwhile with a stub timeline (word lengths), then swap in the real one.
3. Real clips: mixkit.co/free-stock-video/TOPIC/ lists clips; `f.clip(NUMBER, in_point, t, cx=...)` downloads and crops one. Use only clips marked "videoFree". **At most about 10 topic pages in a run, a few seconds apart**: the site blocked us after about 50 on 1 Jan. If it does, stop and use the numbers already in `tools/v5/CLIPS.md`. Many clips exist only in 720p: fine for dark or moving shots, not for a hero shot.
4. AI shots (Hugging Face connector: `gr2_z_image_turbo_generate`, 1152x2048, then `gr1_wan2_2..._generate_video`). The free allowance covers about one video and five stills a day, so spend it on the opening first: **a real-looking face that changes** (the Vizio family laughs, then all stare at you). Give stills a slow move with `f.still(...)`. If the connector is missing or the allowance is used up, use real clips only. Words, coins and logos in AI pictures come out as nonsense: crop or paint them out.
5. Film file: copy `vizio.py`. About one shot every 3-4 s, every label on the word that names it (`wt(line, word)`). `sh tools/v5/prev.sh SLUG out.png` shows one frame per shot: look at every one. Keep labels off faces, and the main thing above y=1300.
6. Render: `~/w/bin/python tools/v5/SLUG.py render ~/v5/voice.wav videos/v5-SLUG.mp4` (make it once: `python3 -m venv ~/w && ~/w/bin/pip install opencv-python-headless numpy pillow faster-whisper librosa`; sounds: `npm i @fastmotion/sfx` in `~/bu`). Then a contact sheet, and check the words with a recogniser.
7. Honesty: stock actors and AI people are only "someone". Never show one while naming a real person or as staff of a named company. No made-up documents, headlines or screenshots: show a quote as a plain card with its source. The caption says "Real stock clips and AI-made scenes".
8. Log `"format": "v5"`.

## The bar
Reference since 2026-12-31: `videos/v4-faceid.mp4` (source `tools/v4/faceid.js`, `faceid.html`, `scripts/v4-faceid.json`, `scripts/v4-faceid.cast.json`). Every video must look and sound at least this good. If it does not, do not post it: a skipped slot is better than a weak video. **If you would call it "mid", "okay" or "acceptable", that is a no.** (On 31 Dec v3-faceid was posted although the run itself judged it mid-quality. Do not repeat that.)
v3 (`tools/v3`, Kokoro voice, egg-head people) is retired for new videos. Its objects in `kit3d.js` can still be copied from.

## The formula (from studying Zack D. Films, neuronvisuals and other top faceless channels, Dec 2026)
1. **One surprising true story** about everyday tech, told like a person telling a friend. Not a lesson, not a list, no "5 tips", no "myth vs reality" labels.
   **Abraham, 2027-01-01: prefer true stories that sound like a conspiracy** and leave people with a question to argue about (secret tests, hidden listening, who decides what you see). It must be documented, and the video must say how big or small the effect really was. Never invent or hint at something the sources do not show.
2. **First frame is mid-action and strange.** First line is one short sentence that breaks a belief ("Your message didn't go to space."). No intro, title card, logo or "let me explain".
   **Shot 1 action (tested 29-30 Dec: does not lower skips by itself).** Two openings are allowed. (a) A big human face that visibly changes because of something done to it, as in v4-mood-test. (b) One big object moves fast through a real, furnished place, hits something by about 1 s, and the result shows at once, whole and in frame. If the line says "tear", the viewer sees the tear. Model: shot 1 of `tools/v3/tap.js`.
3. **Length: 55 s at the very least, as long as the story needs, never over 2 min 50 s.** Set by Abraham on 2027-01-01; it ends the 22-27 s test. Only Abraham changes this, not a daily experiment. Write the whole story first (usually 160-280 words, 60-100 s), then time it. If it does not fill 55 s without padding, dig for more facts or pick a bigger story. A new picture about every 3-5 s; one set can be used again from a new angle or after something has changed. Nothing still for more than 2 s. Log `"test": "full story"`.
   See "Telling the whole story" below.
4. **Show the exact thing being said**, landing on the word that names it (`wt(line, word)`).
5. **A "But..." turn** about halfway, then rising stakes with real numbers, a date or a place. Nigeria or Africa when it is truly part of the story.
6. **End on a punchline fact, or one unsettling spoken question** (v4-mood-test: "How do you feel right now? Are you sure that's you?"). No "follow for more", no question card. Last picture should connect to the first so it loops.
7. **Captions**: 2-5 words at a time, big, y about 1395. Keep key visuals between y=200 and y=1300.
8. **Sound**: every impact, cut and movement has a sound (`window.SFX`). `window.MUSIC='dark'` for tense stories, unset for playful ones.
9. **Truth**: open the source pages and check every number, name and date. Never invent. If a fact is only "suspected", say so.
   **Start with `FACTS.md`**: checked facts and working links for the next stories. For other stories, open links exactly as WebSearch printed them; an address typed from memory or altered is refused (PROVENANCE_REQUIRED), and so are some Wikipedia links. After one refusal, use another site from the search results.
   **If a story still cannot be checked, take the next unticked idea in the same run**, starting with those in FACTS.md. Never spend a second slot on an idea that already failed its fact check today (see state.json "failures").
   **Same for the quality gate:** if the stills still fail after three rounds, log what is wrong and give the next slot to another idea from FACTS.md, unless the fix left is one small, named thing. On 31 Dec two slots went to one film.

## Telling the whole story (Abraham, 2027-01-01)
His verdict on the 28 s Facebook video: people came for a good explanation and got a story that "sounded half baked and almost even made up". A claim without its how, why and proof sounds invented, even when it is true.

**Order**
1. Hook (0-4 s): the strange claim.
2. Put the viewer inside it: a place, a time, one person with a want. Use a real named person from the sources, or "you". Never make a person up.
3. The ordinary rule: how the thing normally works, in everyday words. Without this the twist means nothing.
4. What was done and HOW, step by step, one cause leading to the next.
5. WHY they did it. Give their own reason fairly.
6. "But...": what went wrong, or the result nobody expected. What it really means, and how big it really was.
7. Proof and aftermath: who found out, when, what they said, what changed.
8. Back to the viewer today: one last line or question that the story has earned.

**Craft**
- Join beats with "but", "so" or "because", never "and then" (Parker and Stone's rule).
- Open a question early, answer it late, and open a smaller one each time you close one. Something must still be unanswered at every moment until the last line.
- Follow one person, not a crowd. Give a big number only after we care about one case, then turn it into something you can picture ("one word in a thousand").
- Explain every new idea at once, in words a 12-year-old knows, and show it working on screen.
- Say where it comes from inside the story ("the study was published in 2014"). This is what stops it sounding made up.
- Ask what a doubting viewer would say ("how did they know?", "is that even legal?", "did it work?") and answer it in the script.
- Change the energy: fast, then quiet, then a hit. Leave a short silence after the biggest line.
- No padding: no repeats, no recap, no "stay till the end". Every line adds a fact, a cause or a feeling.

**Model film since 2027-01-01: `videos/v4-great-seal.mp4`** (109 s, 46 shots, `tools/v4/great-seal.js`): one colour for sound, one for the radio beam, kept throughout, and every step of the mechanism shown as it is said. Long films: free each scene after use as it does, and render with `FILMQ="n=6&q=.75&a=2&lite=1"`; keep the mp4 under 90 MB.

**Script gate, before any voice or picture.** Read it as a stranger who knows nothing. All must be yes: Can I retell it to a friend? Do I know who, when, how, why, how big, and how we know? Is there any sentence where I would say "wait, what?" or "says who?" Does each line follow from the one before? Would I miss something if I left at the halfway point? If not, rewrite. Model script: `scripts/v4-mood-full.json`.

**Why (checked 2027-01-01)**
- People get pulled into stories through characters and linked cause and effect; shuffling the order of events weakens it, and plausibility matters a lot (Green and Appel 2024, mcm.uni-wuerzburg.de). Plots hold people "by creating and resolving uncertainty" (Walsh et al. 2023, pmc.ncbi.nlm.nih.gov/articles/PMC10173355).
- Length: 9.8 million Reels, Jan-Jun 2026: median views 4,700 under 30 s, 10,374 at 45-60 s, 9,790 at 60-90 s, 9,000 at 2-3 min (socialinsider.io/blog/instagram-reels-length). 2.7 million Reels by Buffer: 90 s to 3 min reached 7.4% above each account's average, over 3 min about 49% below (tutkit.com/en/news/1063-reels-length-reach-buffer). Over 3 min is not shown to people who do not follow you. These are correlations.
- Our own warning: our 36-40 s posts were watched 8-17 s on average. Length alone will not fix that; an open question at every moment might. Watch average seconds, not the percentage.

## Variety
Never re-skin the ocean video. Each story gets its own world, palette and objects. Do not use the same setting twice in 5 posts. Reuse helpers in `kit3d.js`, and add new good ones to it (person, phone, room, city, chip, robot arm, coin...).

## How to build (v4, from social-assets/)
Everything installs itself from npm and pip. A 60-100 s film takes about 2 to 3 hours: voice 10-20 min, render about 40 s of work for each second of film. Start the render in the background and poll; it resumes if cut off.
1. **Script** `scripts/v4-<slug>.json`: `{"say","show"?,"tts"?,"align"?,"gap"?}`. `say`/`show`/`align` need the same word count (`_` = silent filler). `tts` = spelling for the voice, `align` = the words as spoken. Write for the ear: short sentences, contractions, a question, a twist.
2. **Voice** `python3 tools/v4/voice3.py scripts/v4-<slug>.json /tmp/voice.wav tools/v4/tl_<slug>.js fenrir 4 1.0` (Chatterbox, since 2027-01-01; the two earlier voices did not sound right to Abraham). Give 1-3 short lines the same `"chunk"` number: they are spoken in one breath, so the melody carries over. About 45 s of work a take, 30-50 min for a 100 s story, and 5.5 GB of memory: start it in the background in a loop that restarts it until it prints `total`, run nothing heavy beside it, and poll in calls that print something. Finished takes are kept in /tmp/voice3. `"take": n` on the first line of a chunk locks a take. Afterwards check each line with a plain recogniser for added or missing words. If huggingface.co cannot be reached, use `voice2.py ... michael 6 1.06`.
3. **Cast** `scripts/v4-<slug>.cast.json`: people by sex, race, age, skin, hair, outfit, face, pose (see `people.py`). Real faces that blink, look, smile and turn. Different clothes for each person (`outfitSolid` + `outfitColor`). Under-18s: ordinary clothes, ordinary scenes.
4. **Scenes** `tools/v4/<slug>.js`, modelled on `faceid.js`, using `kit.js`: `world` (photographed light), `room`, `person`, `phone`, `ui`, `projector`, `flare`, `look` (lens, focus, depth of field) and `film` (motion blur, soft shadows, bloom, film grade). Objects a story needs: build them with `RoundedBoxGeometry` and `mat`, and add good ones to `kit.js`. Stories without people work too.
   Hard objects (cars, tools): take a CC BY model instead of building one. The Objaverse set on huggingface.co (datasets/allenai/objaverse: metadata/, object-paths.json.gz, glbs/) has names and licences; store it as base64 in `tools/v4/models/` and credit the author in the caption. The car, lab, road, US map, money, x-ray and gas helpers are in `tools/v4/parts/dg1.js` to `dg6.js`. View width is about 0.3 x camera distance at fov 30: check wide signs against it. Each scene is freed when its shot ends (`dropScene`), so 40 shots fit in memory.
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
**Daily limit (Abraham, 2027-01-01): 5 posts a day, counted by Lagos date (UTC+1) over every entry in state.json `posted`.** Check it at the start and again right before publishing. At 5, post nothing: put a finished video in `ready` for the next day instead. Aim for 5, but never rush for it: work as long as a video needs, follow every step, and a day with fewer good ones is fine.
Log `posted_at` in real UTC (`date -u`), not Lagos time with a Z.
Caption: first line is the hook in new words, then 2-3 short human sentences with one extra fact not in the video, one real question, 3 specific hashtags. Write like a curious Nigerian techie talking to friends: plain, warm, no hype, no corporate tone. Do not claim personal experiences that did not happen.
Post with `share_to_feed: true`, `is_ai_generated: true` (the voice is synthetic and sounds real), and `thumb_offset` at the most striking frame.

## Learnings (daily review adds dated lines here, with the numbers behind them)
- 2027-01-02: Dieselgate, 19,159 views at 20 h, 68.3 s watched of 108.7 s, 14% skipped, 597 likes, 21 shares. Great Seal, posted 22 minutes earlier with the same look, voice and length: 159 views, 29.5 s, 21% skipped. So length, hour and style do not make a hit by themselves. Lead with a product people own, a known company, a cheat you can see, and a punishment. One pair: provisional.
- 2027-01-02: full stories hold: 68.3 s and 29.5 s on the first two, against a median of 11.9 s for the 20 posts before. Two posts, 20 h old.
- 2027-01-02: a viewer called Dieselgate made up ("cars doesn't know"). When a claim sounds impossible, put the proof on screen within a few seconds of it: who found it, or that the company admitted it.
- 2027-01-01: opening action is closed as an answer: six posts over 24 h old, median 34% skipped, same as the eight before. v4-mood-test has the least movement of the six newest (4.5) and the lowest skip rate of all 20 (17%, 325 views, under 2 h old). A face that changes counts as an opening.
- 2027-01-01: six short posts (22-29 s, all under 24 h) were watched 11.6 s at the median; the fourteen of 36-40 s, 12.0 s. People leave at about 12 s whatever the length, so a full story must open its next question and start the "how" before then. Provisional.
- 2027-01-01: v4 against v3 on the same Face ID story: 25% against 28% skipped, 10.6 against 9.2 s watched, 168 views at 3 h against 158 at 18 h. Early, and only one pair.
- 2027-01-01: Y2K, posted on New Year's Eve, reached 1,454 views at 22 h (32% skipped). If a true story fits today's date, post it first. One post, so a habit to try, not a rule.
- 2027-01-01: Abraham: videos are too short to explain themselves; at least 55 s from now on. The 22-27 s test is over (five posts: v3-faceid, v3-recaptcha, v4-faceid, v4-xz-backdoor, v4-mood-test). Review them at 24 h for the record only.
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
