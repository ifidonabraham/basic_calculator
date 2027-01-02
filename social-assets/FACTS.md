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

## Y2K and 2038 (checked 2026-12-31)
- Old systems kept only the last two digits of the year to save memory, so "00" could be read as 1900. (Mental Floss, TIME, The Conversation)
- 1 Jan 2000: a video shop in upstate New York showed a tape as 100 years overdue, a bill of over $91,250. The US Naval Observatory site showed the year as "19100". A Danish hospital's computer registered a newborn as 100 years old. (all Mental Floss)
- Fixing it cost at least $100 billion in the US. (Mental Floss, TIME: both estimates) So it stayed small partly because people did the work.
- The next one: many older computers count seconds since 1 January 1970 in a 32-bit box. It is full at 2,147,483,647, which is 03:14:07 UTC on 19 January 2038. One second later the clock jumps back to 13 December 1901. (Wikipedia, Hackaday) That is about 11 years from now.
- The fix is a 64-bit clock, good for about 292 billion years. Most at risk: old and built-in systems that are rarely or never updated. (Wikipedia)
- Avoid: one world cost (sources say $300 billion or $300-600 billion), nuclear plant stories (link to Y2K not confirmed), "every computer will fail".
- Links: https://www.mentalfloss.com/history/problems-caused-by-y2k · https://time.com/5752129/y2k-bug-history/ · https://theconversation.com/if-you-think-the-millennium-bug-was-a-hoax-here-comes-a-history-lesson-129042 · https://en.wikipedia.org/wiki/Year_2038_problem · https://hackaday.com/2025/07/22/the-epochalypse-y2k-but-38-years-later

## Face ID (checked 2026-12-31)
- It projects "thousands of invisible dots" to build a depth map of your face, and also takes an infrared picture. (Apple) "More than 30,000" was Apple's own launch figure in 2017. (PopSci, quoting Phil Schiller; Wikipedia) If used, say "at launch, Apple said".
- Works in total darkness. (Apple) It checks that your eyes are open. (Apple; can be switched off in accessibility settings)
- Face data does not leave the phone and is not backed up to iCloud. (Apple)
- Chance a random person opens it: less than 1 in 1,000,000, but higher for twins, siblings who look like you, and children under 13. (Apple) This is the "But..." turn.
- It adapts to make-up and a growing beard. (Apple) After five failed tries it wants the passcode. (Apple)
- Avoid: "cannot be fooled"; that all phones do this (it is Apple's system).
- Links: https://support.apple.com/102381 · https://en.wikipedia.org/wiki/Face_ID · https://www.popsci.com/apple-face-ID/

## reCAPTCHA (checked 2026-12-31)
- Made at Carnegie Mellon University by Luis von Ahn and colleagues. (NPR, ScienceDaily, Wikipedia) Released May 2007. (Wikipedia)
- You were shown two words. One was a known control word, the real test. The other was a word from a scan that computers could not read. (NPR)
- In its first year people deciphered over 440 million words, about 17,600 books, with better than 99% accuracy. By August 2008 it was over 4 million words a day. (ScienceDaily, NPR)
- It helped digitise old New York Times newspapers and books for the Internet Archive. (ScienceDaily, NPR) The Times archive goes back to 1851. (NPR)
- The word version shut down on 31 March 2018. (Wikipedia)
- Avoid: "160 books a day" (does not fit the yearly figure), any sale price, claims that it trained self-driving cars (Google denies it).
- Links: https://www.npr.org/2008/08/14/93605988/web-security-words-help-digitize-old-books · https://www.sciencedaily.com/releases/2008/08/080814154329.htm · https://en.wikipedia.org/wiki/ReCAPTCHA

## Trojan Room coffee pot (checked 2026-12-31)
- Cambridge University computer lab, 1991: Quentin Stafford-Fraser and Paul Jardetzky pointed a camera at the coffee pot, because some colleagues climbed several flights of stairs and found it empty. (Cambridge page, Wikipedia)
- The picture was grey only and updated about three times a minute. (Cambridge page)
- It went on the web in November 1993, thanks to Daniel Gordon and Martyn Johnson. (Cambridge timeline, Wikipedia) Before that it ran only inside the lab. Over 2 million hits by 1998. (Cambridge timeline)
- Switched off 22 August 2001. The pot sold on eBay for £3,350 to Spiegel Online. (Cambridge timeline)
- Avoid: calling it a webcam "on the web since 1991"; the 128 x 128 size (Wikipedia only).
- Links: https://www.cl.cam.ac.uk/coffee/qsf/coffee.html · https://www.cl.cam.ac.uk/coffee/qsf/timeline.html · https://en.wikipedia.org/wiki/Trojan_Room_coffee_pot

## Cliff Stoll and the 75 cents (checked 2026-12-31)
- 1986, Lawrence Berkeley National Laboratory: Stoll was asked to explain a 75-cent error in the computer accounts. Someone had used nine seconds of computer time without paying. (Wikipedia, Spyscape)
- He hooked up about 50 borrowed terminals and printers to record the intruder. (Wikipedia, Spyscape) He then planted a fake project, SDInet, with an imaginary secretary as bait. (Wikipedia)
- The hacker was Markus Hess in Hanover, West Germany, selling what he found to the KGB. (Wikipedia, Spyscape) Estimated 400 US military computers broken into. (Wikipedia, Spyscape) Convicted in 1990, suspended sentence. (Wikipedia, Guinness)
- Avoid: how much the KGB paid (sources disagree), an exact sentence, "the first ever" (say "one of the first").
- Links: https://en.wikipedia.org/wiki/The_Cuckoo%27s_Egg_(book) · https://en.wikipedia.org/wiki/Markus_Hess · https://spyscape.com/article/how-an-astronomer-unraveled-the-worlds-first-cyber-attack · https://guinnessworldrecords.com/world-records/612868-first-incident-of-cyber-espionage
- Added 2027-01-01 (pages opened this run): error noticed August 1986 (Deseret/AP 1989). Stoll: "If it had been $1,000 off, I wouldn't have thought anything of it." (Deseret). He had moved from telescope optics to the computer centre when his grant ran out (California magazine 2016). The gap was between two accounting programs (Spyscape).
- One Friday night he "liberated" 50 co-workers' printers and teletypes and slept on the office floor (Spyscape); a beeper went off whenever the hacker logged on (Crimson 1989). Root via a hole in GNU Emacs movemail (Wikipedia book page).
- "attempted to break into about 450 different computers and succeeded ... more than 40", including the Pentagon, defence contractors and US military bases (Deseret and Crimson, 1989; not all military). Keywords: nuclear, ICBM, SDI, biological warfare, Norad (Stoll, Deseret).
- FBI "uninterested as no large sum of money was involved and no classified information host was accessed" (Wikipedia book page). Trail via Tymnet, MITRE in McLean VA, satellite, Bremen, Hanover; Bundespost traced him (Wikipedia). Bait SDInet with fake secretary (Wikipedia); trap kept him on about two hours (Deseret, Crimson).
- "Three months later ... a letter from a man in Pittsburgh asking for information about SDI Net" (Deseret, Crimson). Arrests of three men announced in West Germany, early March 1989 (Deseret 3 Mar 1989). $54,000 from the KGB; trial 1990; "20-month suspended sentence" (Wikipedia Hess).
- Links: https://www.deseret.com/1989/3/3/18797272/astronomer-cracks-spy-case-75-cent-accounting-error-started-hunt-for-the-hacker · https://thecrimson.com/article/1989/3/4/harvard-astronomer-breaks-spy-ring-pboston-a · https://alumni.berkeley.edu/california-magazine/spring-2016-war-stories/how-berkeley-eccentric-beat-russians-and-then-made/

## Morris worm (checked 2026-12-31)
- 2 November 1988: Robert Tappan Morris, a Cornell graduate student, let loose a program meant to be a quiet experiment. It copied itself again and again and clogged the machines. (Atlas Obscura, Cornell)
- About 6,000 machines out of about 60,000 on the internet. (both; an estimate, so say "about" or "an estimated") It did not destroy files. (Cornell)
- He was the first person convicted under the US Computer Fraud and Abuse Act: probation, 400 hours of community service, a fine. (Cornell) Later a professor at MIT. (both)
- Avoid: where he launched it from (sources disagree), the "1 in 7" detail and where the floppy is kept (not confirmed).
- Links: https://www.atlasobscura.com/articles/in-1988-one-rogue-worm-shut-down-10-percent-of-the-internet · https://alumni.cornell.edu/cornellians/morris-worm/ (the Wikipedia page would not open)

## Facebook mood experiment (checked 2027-01-01)
- 11-18 January 2012, one week, 689,003 people using Facebook in English. (PNAS)
- Each emotional post had a 10% to 90% chance of being left out of the News Feed: happy posts for one group, sad posts for another. The posts stayed visible on friends' own pages; messages were untouched. (PNAS)
- Result: fewer happy posts in, slightly fewer happy and slightly more sad words written; the reverse for the other group. Tiny effect, about 0.1% or less. Never say it made people depressed. (PNAS)
- Consent: the paper says agreeing to the Data Use Policy at sign-up counted. People were not asked individually. PNAS later printed an "Editorial Expression of Concern". (PNAS, EPIC)
- The word "research" was added to that policy in May 2012, four months after the test. (EPIC, The Atlantic)
- It became known when the paper was published in June 2014. Researcher Adam Kramer: "our goal was never to upset anyone". (The Atlantic)
- Avoid: minors, military funding (Cornell corrected that: no external funding), a Sandberg quote (not checked).
- Links: https://pmc.ncbi.nlm.nih.gov/articles/PMC4066473 · https://news.cornell.edu/node/283081 · https://epic.org/documents/in-re-facebook-psychological-study/
- Why they ran it: "We felt it was important to investigate the common worry that seeing friends post positive content leads to people feeling negative or left out." Adam Kramer, Facebook data scientist. (ITPro)
- How a post was judged happy or sad: software looked for at least one positive or negative word. Critics said it misreads lines like "I am not happy". (PNAS, The Atlantic)
- Why a feed chooses at all: about 1,500 pieces of content could be shown in an average feed. (Facebook, in The Atlantic)
- Size: about 0.1 percentage point, or one word in a thousand. The authors said that even d = 0.001 would be "hundreds of thousands of emotion expressions in status updates per day" in early 2013. (PNAS)
- October 2014, Facebook's technology chief Mike Schroepfer: "there are things we should have done differently". Sandberg: "We never meant to upset you." (Cornell Daily Sun)
- Not checked: how the FTC, Irish and UK complaints ended.
- Links: https://www.itpro.com/networking/22584/facebooks-mood-changing-news-feed-tests-prompt-apology-from-researchers · https://cornellsun.com/2014/10/02/facebook-offers-apology-following-news-feed-study-involving-cornell-professor/

## Printer tracking dots (checked 2027-01-01)
- Many colour laser printers print tiny yellow dots over every page. They are under 1 mm wide. (EFF 2005)
- On one decoded line, the Xerox DocuColor, a grid of 15 by 8 dots holds the date, the time and the printer's serial number. (EFF guide)
- You need blue light, a magnifying glass or a microscope; in pure blue light they look black. (EFF)
- The US Secret Service admitted the tracking was part of a deal with selected printer makers, meant to catch counterfeiters. (EFF 2005)
- "But...": not every printer uses dots. EFF's list (last notes 2015 and 2017, no longer updated) says it is safest to assume all recent colour laser printers print some tracking code, not always yellow dots.
- Avoid: inkjet or black-and-white printers, "every printer", any named leaker, saying what today's models do as a fact.
- Links: https://www.eff.org/press/archives/2005/10/16 · https://w2.eff.org/Privacy/printers/docucolor/ · https://www.eff.org/pages/list-printers-which-do-or-do-not-display-tracking-dots

## Vizio TVs (checked 2027-01-01)
- From February 2014, Vizio smart TVs captured second by second what was on the screen, from cable, streaming, DVD and more: 11 million TVs, without people's knowledge or consent. (FTC)
- Details such as sex, age, income and marital status were added, and it was sold to other companies, for example to aim adverts at people on their other devices. (FTC)
- The setting was called "Smart Interactivity" and described as offers and suggestions. (FTC)
- February 2017: $2.2 million settlement with the FTC and New Jersey; data from before 1 March 2016 had to be deleted. (FTC) Vizio admitted no wrongdoing and names were not allowed to be attached. (TechCrunch)
- Avoid: cameras or microphones (this was about the picture on the screen), "all smart TVs", what Vizio does today. The "TV looks at you" opening is a metaphor: the script must say it read the screen.
- Links: https://www.ftc.gov/news-events/news/press-releases/2017/02/vizio-pay-22-million-ftc-state-new-jersey-settle-charges-it · https://techcrunch.com/2017/02/06/vizio-settles-for-2-2-million-in-ftc-suit-over-snooping-on-consumers-viewing-habits/?ncid=rss

## Volkswagen (checked 2027-01-01)
- Software in the car sensed an emissions test from the position of the steering wheel, the speed, how long the engine had run and the air pressure. (notice quoted by Scientific American)
- On the road the cars gave out nitrogen oxides at up to 40 times the standard. (EPA)
- Found after researchers at West Virginia University, working with the International Council on Clean Transportation, tested cars. (EPA) In the lab they passed; on the road a Jetta was 15 to 35 times over. (Scientific American)
- Public on 18 September 2015. Volkswagen agreed to a $2.8 billion criminal penalty, and $1.5 billion in civil settlements. (EPA)
- Cars: about 590,000 in the US in the end, model years 2009-2016. (EPA page; the first notice said roughly 499,000, so do not mix them)
- Avoid: a world total of cars, deaths, black smoke as fact (nitrogen oxides are mostly invisible; the smoke is only a picture).
- Links: https://epa.gov/vw/learn-about-volkswagen-violations · https://www.epa.gov/archive/epa/newsreleases/epa-california-notify-volkswagen-clean-air-act-violations-carmaker-allegedly-used.html · https://www.scientificamerican.com/article/volkswagen-uses-software-to-fool-epa-pollution-tests/

## The Great Seal bug, "The Thing" (checked 2027-01-01)
- 1945, Moscow: Soviet schoolchildren gave US Ambassador Averell Harriman a carved wooden Great Seal. It hung in his residence, Spaso House, until 1952. (NSA, Mental Floss, Wikipedia)
- Inside was a listening device with no battery and no wires. It only worked when a radio beam was aimed at it from outside. (Mental Floss, Wikipedia, Cryptomuseum)
- Designed by Leon Theremin, who also invented the theremin, the instrument played without touching it. (designer: Mental Floss, Wikipedia; check the instrument line before using it)
- A British radio operator heard a British officer's voice on Russian radio in 1951. In September 1952 technician Joseph Bezjian found it while the ambassador read a letter aloud as bait. (Mental Floss, Cryptomuseum)
- Shown at the United Nations on 26 May 1960. (Cryptomuseum)
- Avoid: radio frequency, van or building, study or library, the exact day (sources disagree on all). Say "about seven years" (the NSA page also says six).
- Links: https://www.nsa.gov/History/National-Cryptologic-Museum/Exhibits-Artifacts/Exhibit-View/Article/2718563/cold-war-great-seal/ · https://www.mentalfloss.com/article/584493/soviet-spies-bugged-united-states-seven-years · https://cryptomuseum.com/covert/bugs/thing

## Uber Greyball (checked 2027-01-01)
- Uber showed some officials a fake version of its app, filled with ghost cars, so they could not catch its drivers. (Boston Globe)
- It picked them out by, among other things, people who kept opening the app near government offices, and cards tied to a police credit union. (Boston Globe)
- Portland, from December 2014: 17 accounts blocked, 16 of them government officials; 29 ride requests by city officers refused. (Fortune/Reuters)
- Reported by the New York Times in March 2017. Uber then said it would stop using it on regulators. (Fortune) Uber's defence: it refused rides to people breaking its terms. (Boston Globe) Portland gave no fine. (Fortune)
- Avoid: exactly when it ended (sources disagree), "illegal", how the US criminal inquiry ended (not checked).
- Links: https://fortune.com/2017/09/15/uber-portland-greyball/ · https://www.bostonglobe.com/business/2017/03/03/uber-reportedly-used-secret-tool-avoid-authorities-cities-where-was-restricted-including-boston/lyjvekh9BqVl4BijyEhlON/story.html

## Apple slowing old iPhones (checked 2027-01-01)
- In 2016 Apple quietly updated its software to slow the chip in some iPhones with ageing batteries: iPhone 6, 7 and SE. (CNBC)
- Why: worn batteries could make the phone shut down without warning. (CNBC, TechCrunch) This is the "But..." turn; always include it.
- People noticed in 2017 and complained on Reddit and tech blogs; Apple admitted the slowing in December 2017. (NPR, CNBC)
- Paid $113 million to US states in November 2020, after a settlement of up to $500 million with users in March 2020. Apple admitted no wrongdoing. (NPR, TechCrunch)
- Apple: "We have never - and would never - do anything to intentionally shorten the life of any Apple product." (NPR) Since 2018 users can check battery health. (NPR)
- Avoid: "to make you buy a new one" as fact (that was the states' argument), the number of states (sources differ).
- Links: https://www.npr.org/2020/11/18/936268845/apple-agrees-to-pay-113-million-to-settle-batterygate-case-over-iphone-slowdowns · https://www.cnbc.com/2020/11/18/apple-us-states-reach-113-million-settlement-on-iphone-throttling.html · https://techcrunch.com/2020/11/18/charge-please-apple-will-pay-113m-to-settle-34-state-batterygate-lawsuit/
- Added 2027-01-01 (v5-batterygate): 18 Dec 2017, John Poole (Geekbench) plotted Geekbench 4 single-core scores: iPhone 6s one peak on iOS 10.2.0, several lower peaks on 10.2.1; iPhone 7 changed with 11.2.0. He wrote the change was "too abrupt to be just a function of battery condition". No percentages on the page. (geekbench.com blog)
- A Reddit thread on r/iphone, "iPhone slow? Try replacing your battery", drew almost 1,000 comments; Apple said iOS 10.2.1 cut unexpected shutdowns by 80% on iPhone 6s and 70% on iPhone 6. (9to5Mac, 18 Dec 2017)
- Apple letter, 28 Dec 2017: iOS 10.2.1 "improves power management during peak workloads to avoid unexpected shutdowns" on iPhone 6, 6 Plus, 6s, 6s Plus, SE; iPhone 7 in iOS 11.2. Battery swap $79 -> $29 through December 2018. "We know that some of you feel Apple has let you down. We apologize." Promised battery health feature early 2018. (CNBC full text)
- France, 7 Feb 2020: DGCCRF fine of EUR 25 million for failing to tell users, "misleading business practice using omission"; Apple had to post a statement on its website for a month. (TechCrunch)
- Extra links: https://www.geekbench.com/blog/2017/12/iphone-performance-and-battery-age/ · https://9to5mac.com/2017/12/18/iphone-battery-performance-issues/ · https://www.cnbc.com/2017/12/28/apple-batterygate-letter-full-text.html · https://techcrunch.com/2017/12/28/apple-apologizes-for-not-being-clearer-about-slowing-down-iphones-with-older-batteries · https://techcrunch.com/2020/02/07/apple-fined-27-million-for-throttling-old-iphones-without-telling-users

## Crypto AG (checked 2027-01-01)
- A Swiss company sold code machines to more than 120 countries. From 1970 it was secretly owned by the CIA and West German intelligence, who rigged the machines so they could read the messages. (Dark Reading, SCMP, Wikipedia)
- Customers included Iran, India, Pakistan and the Vatican. (Dark Reading, SCMP) Nigeria is named by Dark Reading only, so say "one report names Nigeria".
- The Soviet Union and China never bought them. (SCMP)
- The Germans left in 1993; the CIA stayed until 2018. (Wikipedia) Revealed in February 2020 by the Washington Post and German TV channel ZDF; newspapers had raised suspicions in the 1990s. (Wikipedia)
- A CIA report called it "the intelligence coup of the century". (Dark Reading)
- Avoid: exactly how the machines were weakened; 130 countries (sources differ, say "more than 120").
- Links: https://www.darkreading.com/threat-intelligence/cias-secret-ownership-of-crypto-ag-enabled-extensive-espionage/d/d-id/1337016 · https://www.scmp.com/news/world/europe/article/3050193/crypto-spy-caper-cia-secretly-owned-swiss-company-sold-encryption · https://en.wikipedia.org/wiki/Operation_Rubicon

## OkCupid experiment (checked 2027-01-01)
- 28 July 2014: the dating site said on its own blog that it took pairs with a 30% match and told them they were a 90% match. (OkCupid blog copy, CBS)
- People sent more first messages when told they matched. (blog) Afterwards they were told the true figure. (blog footnote)
- "If you use the Internet, you're the subject of hundreds of experiments at any given time, on every site. That's how websites work." (blog, CBS)
- On 15 January 2013 it also hid all photos for 7 hours; 2,200 people were in the middle of "blind" chats when they came back. (blog)
- Avoid: whether the false matches worked out in the end (the blog and Fortune read it differently), how many people were in the test. Do not post within a few days of mood-test: the stories are close.
- Links: https://gwern.net/doc/psychology/okcupid/weexperimentonhumanbeings.html · https://www.cbsnews.com/sanfrancisco/news/okcupid-dating-website-admits-experimenting-on-users-manipulating-match-results

## Strava heatmap (checked 2027-01-01)
- Late 2017: the fitness app Strava published a world map of over a billion activities. (NPR, TechCrunch)
- January 2018: Nathan Ruser, an Australian university student, noticed bright lines in dark places: bases in Afghanistan and Syria. (NPR, TechCrunch)
- Strava: the map was anonymous and left out private activities. (TechCrunch) The Pentagon said it took it "very seriously" and was reviewing it. (NPR)
- Avoid: his age, a harm that followed from it, "all bases were secret" (say "known and less known", or "military bases").
- Links: https://www.npr.org/sections/thetwo-way/2018/01/29/581597949/pentagon-reviews-gps-data-after-soldiers-strava-tracks-are-seemingly-exposed · https://techcrunch.com/2018/01/28/strava-exposes-military-bases/?guccounter=1

## Great Seal bug, more detail (checked 2027-01-01, for v4-great-seal)
- Given in 1945 by the Soviet Pioneer organisation to Ambassador Averell Harriman. Exact date disputed (4 August is most common). It hung in Spaso House, the ambassador's residence; sources disagree on library or study, and NSA says it spent some time in storage. (CIA, Cryptomuseum, UCL, NSA)
- The bug: a copper can about 24 mm wide and 31 g, a membrane 6.35 thousandths of a millimetre thick, an antenna about 23 cm (sources differ on antenna). Carving about 60 cm wide. (Cryptomuseum, UCL)
- Tiny holes under the eagle's beak led sound to the membrane. An outside radio beam lit it up; the shaking membrane changed what came back. Off when the beam was off. (Cryptomuseum)
- Early sweeps, one with a metal detector in 1951, found nothing. (NSA, Cryptomuseum)
- Leon Theremin: invented the theremin, was imprisoned, worked in a prison laboratory. (Cryptomuseum, Atlas Obscura)
- 1951: a British radio operator heard the British air attache on Soviet radio traffic. (Cryptomuseum, Mental Floss; other sources say American voices)
- September 1952: Ambassador George Kennan dictated an old, already public text as if it were secret. Joseph Bezjian traced the signal; the wall was opened with a mason's hammer. He slept with the bug under his pillow. (Atlas Obscura, Cryptomuseum, NSA)
- Kennan: "It seemed that one could almost hear his breathing." (Atlas Obscura)
- CIA: "It is difficult to determine exactly what and how much information may have been compromised."
- 26 May 1960: Henry Cabot Lodge showed a replica at the UN, after the U-2 was shot down. (CIA, Atlas Obscura)
- Not found in any page read: RFID link, a number of other bugs.
- Links: https://www.cia.gov/stories/story/compromise-of-the-great-seal · https://cryptomuseum.com/covert/bugs/thing · https://atlasobscura.com/articles/how-a-gift-from-schoolchildren-let-the-soviets-spy-on-the-us-for-7-years · https://discovery.ucl.ac.uk/10151054/1/The_History_Column_The_Great_Seal.pdf

## Volkswagen / WVU test, full story (checked 2027-01-01, extra sources)
- ICCT (European non-profit) paid WVU's CAFEE about $69-70k; Dan Carder led it; students Besch, Thiruvengadam, Kappanna drove three cars (Jetta, Passat, BMW X5) around southern California up to Seattle with a picnic-cooler-size PEMS in the trunk. Road NOx up to 35x the limit (WVU); EPA notice said 40x. Carder: "As a scientist you start by doubting the accuracy of your results"; repeated test, same result. (IEEE Spectrum 2015-09-22, TIME, VICE, WVU Magazine 2016-04-19)
- Software: on the dyno (wheels turning, car not moving) it turned emissions controls on, off on the road. (WVU, VICE)
- VW first blamed technical issues; a recall (late 2014/Dec 2014) did not fully fix it; July 2015 regulators refused to certify model-2016 diesels; 3 Sept 2015 a VW supervisor conceded the defeat device; 18 Sept 2015 EPA/CARB public; Winterkorn resigned 23 Sept 2015 ("not aware of any wrong doing on my part"). (ProPublica, Cars.com, Fortune 2015)
- About 11 million cars worldwide (VW, 21-22 Sept 2015, two summaries); ~580,000 US diesels; US total about $25 billion fines, penalties, damages, restitution (ProPublica/Fortune 2018). Criminal fine $2.8bn.
- Oliver Schmidt (ran VW's US environmental office until Feb 2015): 7 years + $400,000 fine, 6 Dec 2017, Judge Sean Cox; "I made bad decisions and for that I am sorry." (Fortune/Reuters)
- Why (VW's own guilty plea, US Justice Department 2017): supervisors concluded they could not design a diesel that met the stricter US NOx limits AND attracted enough US customers, so they used software to pass the tests.
- The twist (same plea): around 2014 VW offered existing owners a software update, said to improve the cars; it also used the steering wheel angle to detect a test more easily. In 2014 staff gave California regulators false reasons, including "technical issues". Links: https://www.justice.gov/opa/pr/volkswagen-ag-agrees-plead-guilty-and-pay-43-billion-criminal-and-civil-penalties-six · https://www.justice.gov/opa/press-release/file/924436/dl
- Links: https://spectrum.ieee.org/cars-that-think/transportation/advanced-cars/how-professors-caught-vw-cheating · https://time.com/4119981/the-man-who-brought-down-volkswagen/ · https://magazine-archive.wvu.edu/stories/2016/04/19/double-exposure · https://www.propublica.org/article/how-vw-paid-25-billion-for-dieselgate-and-got-off-easy · https://fortune.com/2017/12/06/oliver-schmidt-vw-emissions-cheating/ · https://fortune.com/2015/09/23/vw-ceo-resigns-winterkorn/

## Vizio TVs, more detail (checked 2027-01-01, for v5-vizio)
- How: software on by default captured "a selection of pixels on the screen", sent them to Vizio, where they were matched to a database of TV, film and adverts; also from set-top boxes, streaming devices and DVD players. (FTC complaint, paras 12-14)
- "up to 100 billion data points each day from more than 10 million VIZIO televisions". From February 2014 it was also "remotely installed" on TVs already sold. (paras 13-14)
- Sold on: what was watched, when, for how long, with IP address; through a data company matched to sex, age, income, marital status, home ownership and more. Names were banned by contract. Advert targeting on other devices from March 2016. (paras 16-17)
- "Smart Interactivity": "Enables program offers and suggestions." TVs bought from August 2014 showed no on-screen notice. (paras 19-22)
- Defence: never paired viewing data with names or contact details; admitted no wrongdoing. (PBS) $2.2M over 11 million TVs is 20 cents each (our sum).
- Class action: $17 million, proposed 2018, preliminary approval January 2019; final result not checked. (TechCrunch, Hunton)
- Walmart completed the purchase on 3 December 2024 for about $2.3 billion; its release says Platform+, "largely" advertising, "now accounts for all the company's gross profit". (Walmart)
- 2024 study (UCL, UC Davis, Madrid): Samsung and LG TVs took snapshots, also of a laptop or console on HDMI; on by default; it stopped after opting out (UCL); Netflix-type apps were not captured.
- Links: https://www.ftc.gov/system/files/documents/cases/170206_vizio_2017.02.06_complaint.pdf · https://www.pbs.org/newshour/nation/vizio-tracked-sold-user-data-millions-smart-tvs-ftc-says · https://corporate.walmart.com/news/2024/12/03/walmart-completes-acquisition-of-vizio · https://www.ucl.ac.uk/news/2024/nov/smart-tv-tracking-raises-privacy-concerns/ · https://www.ucdavis.edu/news/your-smart-tv-watching-what-you-watch

## GM, OnStar and Smart Driver (checked 2027-01-02)
- The US regulator (FTC) alleged that GM collected, used and sold precise location and driving behaviour data from millions of vehicles without proper consent, after a "misleading enrollment process" for OnStar and Smart Driver. (FTC)
- How often: "sometimes as often as every three seconds" (FTC chair Lina Khan, in TechCrunch and Fortune).
- What: hard braking, late-night driving, speeding (TechCrunch, citing the New York Times); also acceleration and trip length. (Fortune)
- Who got it: the data companies LexisNexis and Verisk. (Fortune, GM statement in TechCrunch) Drivers then saw insurance go up, and in some cases lost cover, according to the FTC. (Fortune)
- Smart Driver was sold as a way to drive more safely. Some users said they did not know they had been signed up. (TechCrunch)
- Exposed by the New York Times in March 2024; GM ended Smart Driver in 2024 and says it stopped selling to both companies. (TechCrunch, Fortune)
- FTC order proposed January 2025, final 14 January 2026: five-year ban on giving this data to consumer reporting agencies; for 20 years it needs clear consent. (FTC)
- "But...": GM says the order matches steps it had already taken. (TechCrunch)
- Avoid: any fine (none reported), a number of drivers, any named driver, "GM admitted", today's GM cars.
- Links: https://ftc.gov/news-events/news/press-releases/2026/01/ftc-finalizes-order-settling-allegations-gm-onstar-collected-sold-geolocation-data-without-consumers · https://techcrunch.com/2025/01/17/gm-banned-from-sharing-driving-and-location-data-with-insurance-companies · https://fortune.com/2025/01/17/general-motors-ftc-settlement-gm-caught-sellling-driver-data-insurers/

## Newag trains, Poland (checked 2027-01-02)
- **Newag denies all of it and is suing the hackers and the workshop.** It says it never put such a thing in its software and calls it "slander from our competition". (Railway Technology) Every line about the lock is the hackers' analysis: say "the hackers say", and give the denial in the film.
- 2022: Impuls trains of a Polish regional railway (Koleje Dolnoslaskie) would not start after service at an independent workshop, SPS. Diagnostics showed no fault. (Kaspersky, iFixit)
- SPS brought in three friendly hackers, Dragon Sector; one is Michal Kowalczyk. (iFixit) They spent several months on the code. (Kaspersky)
- They say the code locked a train that stood still for a number of days, at first ten, and checked by GPS whether it was at a rival workshop. Newag's own workshops were listed too, but there the lock did not trigger. (iFixit, Kaspersky)
- They say pressing a set of keys in the driver's cabin unlocked it. (Kaspersky)
- They examined 30 trains and say 24 had some hidden lock. (Kaspersky)
- They presented it at a congress in late December 2023. (Kaspersky) By July 2025 Newag had two court cases, together over $3 million. (iFixit)
- Avoid: how the cases ended (not found; search first), which keys, "proved", the number of trains stuck (sources differ), which lock was on which train.
- Links: https://www.kaspersky.com/blog/train-hack-37c3-talk/50321/ · https://www.ifixit.com/News/112008/polish-train-maker-is-suing-the-hackers-who-exposed-its-anti-repair-tricks · https://www.railway-technology.com/news/the-story-of-the-great-polish-train-hack/

## HP printers and other makers' ink (checked 2027-01-02)
- September 2016: some OfficeJet printers began refusing ink that was not HP's. Many owners saw a message that the cartridge was damaged, "when this was not the case". (ACCC, Australia)
- An update made the printer check the cartridge's chip, and cartridges that used to work stopped. (HP blog)
- Buyers were not told at the shop or when they downloaded the update. (ACCC)
- HP's reason: protection from counterfeit ink and cloned chips. Apology, 28 September 2016: "We should have done a better job of communicating". It offered an optional update that removed the check. (HP blog)
- Australia, 2018: HP admitted it had likely breached consumer law; $50 to each affected customer, more than 2,000 likely. (ACCC)
- Italy, December 2020: fine of 10 million euros. (AGCM)
- Avoid: what HP printers do today (not confirmed), the 2022 European and 2018 US settlements (pages did not open), "all HP printers".
- Links: https://www.accc.gov.au/media-release/hp-to-compensate-printer-customers · https://en.agcm.it/en/media/press-releases/2020/12/PS11144 · https://www.hp.com/us-en/newsroom/blogs/2016/dedicated-to-the-best-printing-experience.html

## Sony BMG music CDs (checked 2027-01-02)
- 2005: some Sony BMG music CDs put copy-protection software on Windows computers and hid it. Any file whose name began with "$sys$" became invisible. (MIT Technology Review) "Windows" is from general knowledge: confirm before saying it.
- Mark Russinovich found it on his own PC and published it on 31 October 2005. John Guarino, a computer repairman in Manhattan, had found the hidden files a month earlier. (Technology Review)
- The software contacted Sony BMG when a protected CD was played. (Technology Review, Wikipedia)
- Sony BMG's Thomas Hesse on the radio: "Most people, I think, don't even know what a rootkit is, so why should they care about it?" (Technology Review)
- By 10 November a virus was using the hiding place. (Wikipedia) The first removal tool only made the files visible. (Wikipedia)
- 11 November: Sony stopped making those CDs; then an exchange programme. (Technology Review) About 2 million discs had the hiding software (XCP), 52 titles. (Wikipedia)
- January 2007: FTC settlement, up to $150 for damage caused by trying to remove it. (Wikipedia)
- Avoid: 22 million as the number with the hidden software (that adds a second program), how many computers (estimates vary).
- Links: https://www.technologyreview.com/2006/05/01/229261/inside-the-spyware-scandal/ · https://en.wikipedia.org/wiki/Sony_BMG_copy_protection_rootkit_scandal

## Cummins engines in Ram trucks (checked 2027-01-02)
- US and California alleged that about 630,000 Ram 2500 and 3500 diesel pickups, model years 2013-2019, had software that ran full pollution controls in the test and cut them in other normal driving. (EPA, DOJ)
- About 330,000 more (2019-2023) had software features that were not disclosed. (EPA)
- The EPA found it in 2018 in its own lab, after warning in 2015 that it would add special tests. (EPA, DOJ)
- January 2024: $1.675 billion penalty, the largest ever under the US Clean Air Act; about $2 billion in total. Free software repair for 2013-2019 trucks. (EPA, DOJ)
- Cummins "has maintained it has not done anything wrong". (CBS) Always say so.
- Avoid: how much extra pollution (not found), blaming Ram: the engine maker was the one charged.
- Links: https://epa.gov/enforcement/2024-cummins-inc-vehicle-emission-control-violations-settlement · https://www.justice.gov/opa/pr/united-states-and-california-announce-diesel-engine-manufacturer-cummins-inc-agrees-pay · https://www.cbsnews.com/news/cummins-ram-recall-2-billion-emissions-settlement
