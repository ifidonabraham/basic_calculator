# Account journal (daily review, newest first)
## 2026-12-28: the first three 3D stories
Read about 05:40 UTC (Windsor cache up to 2 h old). Followers 33, no change. All posts: `metrics/2026-12-28.csv`.

| Post | Age | Views | Reach | Avg watch | Skipped in 3 s | Saves |
|---|---|---|---|---|---|---|
| v3-lava-lamps (36.9 s) | 10 h | 168 | 134 | 12.1 s | 34% | 1 |
| v3-deleted-photo (37.9 s) | 12 h | 133 | 111 | 11.9 s | 34% | 0 |
| v3-ocean-cable (37.7 s) | 16 h | 18 | 14 | 8.2 s | 46% | 0 |
| Old style, 32 posts of 20-26 Dec | 1.5+ days | median 5, best 59 | | 2.1 s | 86% | |

Likes, comments and shares on the three: 0. No comments to read. Account views on 27 Dec: 204, all from non-followers. The seven days before: 14 to 58 a day, median 33. Best day since 2 Dec (376).
- **Last experiment (3D story + belief-breaking first line vs old style): a clear early win.** Weighted by views, skip 86% -> 34% and watch 2.1 s -> 11.8 s. Both first goals (skip under 70%, watch over 8 s) are met together. Confidence: high that the new style holds people better; low on how far views will go, because no post is 24 h old yet.
- Recommendation: strangers are being shown the videos, so there is no sign of an eligibility block.
- Do not rank the three topics yet. Ocean's 18 views are too few to call it a loser; it was also first, and posted earlier in the day (13:14 UTC against 17:38 and 19:31).
- **First 3 seconds, as seen.** Lava: a wall of coloured lamps fills the frame, a gold padlock flies at you and shuts, then a cut to one giant lamp. Deleted: a photo drops into a bin, the lid slams, it climbs back out in pink light; the action is clear, but the bin sits in black. Ocean: a satellite and a green bubble in dark space, the bubble spins and falls, then a bright sea at 2.4 s.
- **Weak spots.** (1) Black voids: near-black share of the picture area in the first 3 s was ocean 67%, lava 56%, deleted 43%. (2) Average watch is about a third of the length, so people leave around 12 s, before the "But" turn pays off. (3) 319 views gave 1 save and 0 shares: people watch but have no reason to send it on.
- **Experiment today: a bright, full opening.** Shot 1 (0-3 s) happens in a lit, coloured place, never an object on black, using the new `studio({world:...})`. Keep hook style, length, voice and music choice as they are. Judge at 24 h or older on skip rate, against the three above (34%, 34%, 46%). Log `"world"` in state.json for each post.
- Tools: `kit3d.js` has six lit worlds (tested with stills); `sheet.py` now prints DARK when a still is mostly black.
- Next to try, not today: bring the "But" turn forward to 9-10 s; last line worth sending to a friend.
- Outside reading (weak evidence, no rule changed): Revid's study of 176,367 TikToks with 1,000+ likes found the under-15 s ones had the most shares per view; it says this is correlation, and it is TikTok (revid.ai/blog/the-anatomy-of-a-viral-short-2026). SocialPilot relays Mosseri (Jan 2025) naming watch time, likes per reach and sends per reach as top signals; not checked at source (socialpilot.co/blog/instagram-reels-algorithm).

## 2026-12-27 (later): first real numbers (Windsor reads work now)
Followers 33. Posts in the last 30 days: 94, all in the old style. Per-post data: `metrics/2026-12-27.csv`.

| Posted | Posts | Views | Median per post | Avg watch | Skipped in first 3 s |
|---|---|---|---|---|---|
| 29 Nov - 2 Dec | 20 | 1,643 | 93 | 2.0 s | 91% |
| 3 - 19 Dec | 42 | 666 | 8.5 | 2.7 s | 87% |
| 20 - 26 Dec | 32 | 254 | 5 | 2.1 s | 86% |

(Watch and skip are weighted by views.) 94 posts brought 5 likes, 0 comments, 3 shares, 11 saves.
- Almost all views came from non-followers, up to about 440 a day until 2 Dec, then a collapse from 3-4 Dec. So Instagram WAS showing the videos to strangers, and about 9 in 10 left within 3 seconds.
- Likely reading (fits the data, not proven): weak hooks taught Instagram to stop testing the account. Topic made little difference; every topic failed at the opening.
- Priority: the first 3 seconds. Then average watch time.
- Baseline to beat, at 24 h or older: skip rate 89%, average watch 2.2 s, median 5 views (last 7 days). First goals: skip under 70%, watch over 8 s. Recovery may take days or weeks of better videos; do not panic-change the style after one or two posts.
- Experiment today: 3D story with a belief-breaking first line, against that baseline.
- Data notes: the free plan reads only the last 30 days, so ask from 29 days ago, and save a CSV in `metrics/<date>.csv` each day to keep history. `media_follows` comes back empty.

## 2026-12-27: starting point
- Old template retired on Abraham's request. New standard: 3D stories (PLAYBOOK.md).
- Analytics were blocked until Abraham disconnected YouTube in Windsor (done 2026-12-27).
- First test: does a 3D story with a belief-breaking first line beat the old videos on views and average watch time?
