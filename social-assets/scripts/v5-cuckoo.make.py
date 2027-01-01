"""builds scripts/v5-cuckoo.json (say / show / align must have the same word count)"""
import json, os
L = [
("A computer bill was off by seventy five cents. It led to a spy selling secrets to the KGB.", 0, .5, "A computer bill was off by 75 _ cents. It led to a spy selling secrets to the KGB.", None),
("It's August, nineteen eighty six, at a lab in Berkeley, California. Cliff Stoll, an astronomer, now looks after the lab's computers.", 1, .35, "It's August, 1986 _ _ at a lab in Berkeley, California. Cliff Stoll, an astronomer, now looks after the lab's computers.", "it's august nineteen eighty six at a lab in berkeley california cliff stoll an astronomer now looks after the lab's computers"),
("Back then, using the lab's computer cost money, and every user got a bill.", 2, .3, None, None),
("Two programs kept the bills. But they didn't match. Seventy five cents was missing.", 2, .45, "Two programs kept the bills. But they didn't match. 75 _ cents was missing.", None),
("If it had been a thousand dollars off, Stoll said later, he wouldn't have thought anything of it.", 3, .35, "If it had been $1,000 _ _ off, Stoll said later, he wouldn't have thought anything of it.", None),
("So he dug. The missing money was nine seconds of computer time, used by someone with no right to be there.", 3, .4, None, None),
("He guessed it was a kid on campus, playing a prank.", 4, .35, None, None),
("But he wanted to see what they typed. So one Friday night, he borrowed fifty printers from his colleagues, and hooked them to every line coming in.", 4, .35, "But he wanted to see what they typed. So one Friday night, he borrowed 50 printers from his colleagues, and hooked them to every line coming in.", None),
("Then he slept on the office floor.", 4, .45, None, None),
("The printers caught everything. The intruder had found a hole in one program, and made himself boss of the computer.", 5, .35, None, None),
("From the lab, he went after computers at the Pentagon, military bases and defence firms. About four hundred and fifty of them. He got into more than forty, and searched for words. Nuclear. S D I. Norad.", 5, .55, "From the lab, he went after computers at the Pentagon, military bases and defence firms. About 450 _ _ _ of them. He got into more than 40, and searched for words. Nuclear. S D I. NORAD.", None),
("This was no kid.", 6, .5, None, None),
("Stoll called the FBI. They weren't interested. No big money lost, no secrets taken.", 7, .35, None, None),
("So he kept watching, for months. A beeper woke him whenever the hacker logged on.", 7, .4, None, None),
("The trail led through a phone network, across the ocean, to West Germany. But the hacker never stayed on long enough to be found.", 8, .45, None, None),
("So Stoll made bait. Fake files about a Star Wars defence project, S D I net, run by a secretary who didn't exist.", 9, .4, None, None),
("And the hacker bit. He stayed on for two hours, reading. Long enough for the German phone company to trace the call, to a home in Hanover.", 10, .45, None, None),
("Then the strangest part. Months later, a letter came in the post, asking for more S D I net files. The hacker wasn't the only one reading.", 11, .55, None, None),
("In March nineteen eighty nine, West Germany arrested the hacker, Markus Hess, and two others. They had sold what they found to the KGB, for about fifty four thousand dollars.", 12, .4, "In March 1989, _ _ West Germany arrested the hacker, Markus Hess, and two others. They had sold what they found to the KGB, for about $54,000 _ _ _", None),
("In nineteen ninety, Hess was found guilty of spying. He got twenty months, suspended. No prison.", 13, .45, "In 1990, _ Hess was found guilty of spying. He got 20 months, suspended. No prison.", None),
("Stoll wrote it all in a book, The Cuckoo's Egg. It's one of the first known cases of hacking for a foreign spy agency.", 14, .4, None, None),
("And it started with seventy five cents that nobody else would have chased.", 15, .3, "And it started with 75 _ cents that nobody else would have chased.", None),
("Would you have?", 15, .6, None, None),
]
out = []
for say, ch, gap, show, align in L:
    d = {"say": say, "chunk": ch, "gap": gap}; n = len(say.split())
    for k, v in (("show", show), ("align", align)):
        if v: assert len(v.split()) == n, (k, say, len(v.split()), n); d[k] = v
    out.append(d)
json.dump(out, open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "v5-cuckoo.json"), "w"), indent=1)
print(sum(len(x["say"].split()) for x in out), "words")
