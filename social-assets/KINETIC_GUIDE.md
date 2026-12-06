# Kinetic Reel guide (the approved format)

Reference video: `videos/51-js-frameworks-jquery-to-react.mp4`. Reference source: `tools/motion/v51.html` + `scripts/51-js-frameworks.json`. Copy that pair for every new video and change only the content.

## Pipeline (run from `social-assets/`)
1. Script: `scripts/<idx>-<slug>.json` = list of `{"say": "..."}`, one entry per scene (12-18 entries, 45-65 s total).
2. Voice + word timings: `python3 -I tools/narrate.py scripts/<idx>-<slug>.json /tmp/vo<idx>.wav tools/motion/timeline_<idx>.js awb`
   - Prints each line's [start, end, text, spokenEnd] and the total length. Use the printed `total` (rounded down to 0.1 s) as the render length.
   - "token count mismatch": a token Flite cannot map 1:1. Never use standalone punctuation tokens (`-`, `—`, `&`, `/`). Write acronyms as one word (`DNS`, `SQL`). Add odd pronunciations to the `SPEAK` dict in `narrate.py` (e.g. `"jQuery": "jay-query"`, `"SQL": "sequel"`) and re-run.
3. Scenes: `tools/motion/v<idx>.html` (copy of v51.html). Change `<script src="timeline_<idx>.js">`, `project`, the `end` card subtitle if needed, and `scenes` (exactly one scene per script line, same order).
4. Check stills before rendering: run a small Playwright script that opens the page, calls `window.render(t)` at 8-12 times spread over the video (the middle of each scene) and screenshots; Read them. Fix any text that is cut off, overlapping, or off-frame.
5. Render: `python3 -I tools/render_motion.py tools/motion/v<idx>.html <total> videos/<idx>-<slug>.mp4 - /tmp/vo<idx>.wav` (takes ~8-10 min for 60 s; give the command a 20-minute timeout).
6. Extract 6+ frames from the mp4 with ffmpeg and Read them as a final check.

## Scene object
`{step:'STEP 01 / BEGINNER', ghost:'BIG FAINT WORD', ig:'tr', wipe:1 (only on section-opening scenes), glow:1 (optional red bottom glow), els:[...]}`
`w` = index (0-based) of the word in that scene's line at which the element appears. `hide` = word index at which it disappears (to show two phases in one scene).

## Element types
- `{t:'label', text:'SMALL SPACED CAPS', w}` (use `<span class=r>WORD</span>` for a red word)
- `{t:'head', size:200, words:[['WORD','w'|'r', w, checkbox?], ...]}` big Anton words, each popping in on its word; `'r'` = red with glitch; `'200[6]'` makes only the 6 red; 4th item `1` adds the red checkbox
- `{t:'under', w, width}` red underline bar
- `{t:'box', text, w}` white label box with black spaced text (keep under ~22 characters, or add `css:'font-size:30px;letter-spacing:6px'`)
- `{t:'outline', text:'01', w, css:'font-size:400px'}` huge red outlined number (section openers, inside a `row` with a `col` of label + heads)
- `{t:'code', file:'main.py', w, lines:[...html...], cps, hl:[[lineIndex, w]]}` typing code editor (classes: kw red, st green, nm yellow, cm grey)
- `{t:'browser', url, w, nodes:[[text, 'find'|null, w], ...], change:[nodeIndex, w, newText]}` light browser mockup
- `{t:'squares', n:14, w, to, fill}` red squares filling between word w and word `to`
- `{t:'chips', items:[['REACT', w], ...]}` outlined red word chips
- `{t:'comp', w, items:[...6 short words]}` blocks dropping into a grid
- `{t:'flow', items:[['STATE',0,w], ['DIFF',1,w], ...]}` boxes joined by red arrows (1 = red box)
- `{t:'row', css, els:[...]}`, `{t:'col', els:[...]}` layout groups

## Writing rules
- Format structure (from queue.csv `format`): Then vs Now = 2005 / The problem / Today / The idea. Explain it Twice = Beginner version / Technical version / Why it matters. Myth vs Reality = The myth / The reality / What to do. 5-Minute Practical = The problem / The fix / Do this today. Field Breakdown = Where it shows up / What the job involves / Skill to learn. Research Digest = What we thought / What changed / What it means. Use those as the `step` labels (STEP 01 / ..., STEP 02 / ..., STEP 03 / ...).
- Open with a hook question line, then "Let me explain it..." style intro, a section-opener scene (outline number + wipe) for each section, and end on a question that invites comments.
- Plain spoken English, short sentences. Only well-documented facts (named incidents, years, standards). Never invent statistics, quotes or incidents. Do not mention AI or automation.
- Every scene needs at least one big `head` and should change on screen at least every ~1.5 s (add elements on later words).
