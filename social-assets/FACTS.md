# Checked facts for the next stories
Written by the daily review. Every line below was read on the page linked, on the date given. This exists because on 29 Dec four of five slots were lost: the source pages for one idea would not open.
**How to use.** Still do the fact check: WebSearch, then open the links here (they opened on the date given). If one will not open today, the lines recorded here are the confirmed facts; use only those. Anything not here (a new number, name or date) needs its own opened page, or it stays out. "Avoid" lines are claims where sources disagree or nothing was confirmed.

## Contactless bank card (checked 2026-12-30)
- A contactless bank card has no battery; a coil in the card takes power from the reader's field and runs the chip. (didof.dev, riiven.com, hiwavemakers.com and electronics-journal.com all agree)
- The field is 13.56 MHz: 13.56 million swings a second. (riiven, hiwave, electronics-journal)
- Designed for about 10 cm or less. (riiven, hiwave) The chip makes a fresh cryptographic proof for each payment. (didof)
- New: Infineon and AUSTRIACARD showed bank cards with one to three white LEDs lit only by the terminal's field, at Trustech in Paris, 1-3 Dec 2026. (electronics-journal, from their press release) Good surprise or ending.
- Avoid: exact power or voltage; how long the chip runs.
- Links: https://didof.dev/blog/how-contactless-card-payments-work/ · https://riiven.com/threads/nfc-contactless-payment/ · https://hiwavemakers.com/blog/how-rfid-nfc-work-contactless-payments-kids-parents/ · https://www.electronics-journal.com/news/118022-infineon-and-austriacard-bring-led-illuminated-payment-cards-to-banks

## Touchscreen (checked 2026-12-30)
- Capacitive screens do not use the pressure of your finger. (Scienceline, Cosmos)
- The surface is covered with a grid of electrodes; a finger touching it changes the electrical signal at that point. (MIT, Cosmos) The wires are each smaller than a human hair. (Scienceline)
- It works because people are good conductors; the phone's tiny alternating current induces a current in your body. (MIT)
- Ordinary cloth gloves fail because cloth does not conduct, unless it has conductive thread. (Scienceline) A drop of water can set the screen off. (Cosmos)
- Capacitive screens were first developed in the early 1960s and used at CERN in 1973. (Cosmos)
- Avoid: inventor's name, scan rates, sausages or coins (not on these pages).
- Links: https://engineering.mit.edu/ask-an-engineer/how-do-touch-sensitive-screens-work · https://scienceline.org/2012/01/okay-but-how-do-touch-screens-actually-work/ · https://cosmosmagazine.com/technology/swipe-tap-scroll-how-touchscreens-follow-your-finger

## Ariane 5 (checked 2026-12-30)
- 4 June 1996, Kourou, French Guiana: first flight of Ariane 5. It veered off, broke up and exploded about 40 seconds in. (inquiry board report; Arnold page)
- Cause: a 64-bit number squeezed into a 16-bit box. The value, linked to sideways (horizontal) speed, was above 32,767. (board report; Arnold page)
- The guidance unit was practically the same as Ariane 4's. The function that failed "serves no purpose" after lift-off. (board report)
- The backup unit failed first; the active one failed about 0.05 s later for the same reason. (board report) This is the "But..." turn.
- On board: Cluster, four European research satellites. Replacements were built and launched in 2000. (Wikipedia) No crew: it was unmanned. (Arnold page)
- Avoid: one exact altitude (3.7 or 4 km) or one cost (over $370M in Wikipedia; $500M for rocket and cargo on the Arnold page). If a cost is needed say "hundreds of millions of dollars".
- Links: https://www-users.cse.umn.edu/%7Earnold/disasters/ariane5rep.html · https://www-users.cse.umn.edu/%7Earnold/disasters/ariane.html · https://en.wikipedia.org/wiki/Ariane_flight_V88

## Noise cancelling (checked 2026-12-30)
- A microphone hears the noise; the headphone plays a wave exactly out of step with it, and the two cancel. (Wikipedia, HowStuffWorks)
- Best on steady low sounds such as aircraft engines; weak on sudden sounds, speech and alarms. (Wikipedia)
- 1978: Amar Bose tried headphones on a flight and the engine roar spoiled the sound. (HowStuffWorks)
- 1936: Paul Lueg patented the idea of cancelling sound with sound. (Wikipedia) 1986: the pilots of Voyager wore Bose prototype headsets. (Wikipedia, AIN caption)
- Avoid: where the 1978 flight was going (sources disagree), "the inventor", "the first product", decibel figures.
- Links: https://en.wikipedia.org/wiki/Noise-cancelling_headphones · https://electronics.howstuffworks.com/gadgets/audio-music/noise-canceling-headphone.htm/printable · https://www.ainonline.com/aviation-news/business-aviation/2026-10-01/bose-celebrates-40th-anniversary-history-anr (mostly paywalled)

## M-Pesa (checked 2026-12-30)
- It was first planned for microfinance loans by phone. In the pilot, people who got loans sent the money to others hundreds of miles away. (Vodafone, PMI) This is the belief-breaker: users changed the product.
- Before it, people used prepaid airtime as a kind of money. (PMI)
- Prototype tried in Thika, north of Nairobi. (Vodafone) From October 2005 eight agent shops, later 15, got phones with an M-PESA menu. (Safaricom)
- Launched in Kenya 6 March 2007. 19,671 active users a month later; 1,041,522 in November 2007. In 2006 only 18.9% of Kenyans were banked. (Safaricom)
- Works from a basic phone by text message. (Vodafone, PMI) By 2019, 31.8 million active users in Kenya. (PMI)
- Avoid: what the name means, the poverty study, agent totals, any 2026 user number.
- Links: https://newsroom.safaricom.co.ke/innovation/the-m-pesa-wonder-how-it-all-begun · https://www.vodafone.com/news/newsroom/digital-society/m-pesa-created · https://www.pmi.org/learning/library/top-50-projects-m-pesa-11761

## XZ backdoor (checked 2026-12-30)
- Andres Freund, a Microsoft engineer, reported it publicly on 29 March 2024. (Openwall post, InfoQ, Wikipedia)
- His login test took 0.299 s before and 0.807 s after: about half a second. (Openwall)
- The bad code was in XZ Utils 5.6.0 and 5.6.1, planted under the name "Jia Tan" after more than two years of effort. Severity 10. (Wikipedia)
- It could let someone with a secret key run commands on a machine from far away. (Wikipedia)
- Caught while mostly in test versions of Linux, before the widely used stable ones. (InfoQ, Openwall)
- Avoid: who Jia Tan really is, and any number of computers "saved".
- Links: https://www.openwall.com/lists/oss-security/2024/03/29/4 · https://en.wikipedia.org/wiki/XZ_Utils_backdoor · https://www.infoq.com/news/2024/04/xz-backdoor/
