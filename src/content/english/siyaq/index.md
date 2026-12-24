---
title: Siyaq, spelling in the sentence
line: A spelling checker that reads the sentence
works: LibreOffice
license: MIT. What it learned is under CC BY-SA 4.0
alt: Correcting four mistakes from the right click menu in LibreOffice
---

A dictionary checks each word alone, so it misses a mistake that happens to be another real word. Siyaq (سياق, "context") looks at the two words before and the two after, and knows which spelling belongs between them. In حصل علي جائزة ("won a prize") it underlines علي, the name Ali, because على ("on") was meant. In محمد علي (Muhammad Ali) it leaves the same word alone.

![The dictionary alone underlines one word and misses three](../../../assets/siyaq-before.png)

*Before: the dictionary alone sees one mistake of four*

![With Siyaq all four mistakes are underlined](../../../assets/siyaq-after.png)

*After: the dictionary with Siyaq, and all four mistakes*

## Behind it

When we measured the [Imla](/en/projects/imla/) dictionary with real mistakes, it missed 345 of 1,582. We read those, and more than two thirds were one of three slips: final ي in the place of ى, the hamza of the alef, and final ه in the place of ة. No dictionary can see them, because the word that was typed is in it.

So we counted the neighbours of each of these words in Arabic Wikipedia, and the question became simple: which of the two spellings do people write between these words?

The harder part was staying silent when it does not know. In the first trial half of its marks were wrong. We read hundreds of marks one by one, and made it speak only when the neighbours support it, even if some mistakes get past. A red line under a correct word teaches people to ignore red lines.

## How often it is right

1. Of 214 real mistakes that the dictionary cannot see, it corrected 102.
2. In news and books, which it did not learn from, 109 of the 120 marks we read were right. We then repaired some of what it got wrong, and have not measured that on new text yet.

## Try it now

The [sentence tool](/en/reference/spell/) in our spelling reference uses a lighter copy of it. It works in your browser and sends nothing you write.

## Installing

On Linux one command does it with [Dabt](/en/projects/dabt/): `dabt add sentence`. Or install it yourself:

1. Download the `.oxt` file from the [releases page](https://github.com/bilarabiya/siyaq/releases/latest) and open it.
2. Restart LibreOffice, and set the document language to Arabic.
3. Install the [Imla](/en/projects/imla/) dictionary with it. Each sees what the other cannot.

If you build software, it is also a small library for Python and JavaScript, explained on the [project page](https://github.com/bilarabiya/siyaq#readme) (in Arabic).

## Known limits

1. It misses about half of these mistakes, such as وصل الرجل إلي البيت ("the man arrived home").
2. It does not tell إن from أن, which depends on the grammar of the sentence.
3. It may be wrong more often in literary writing and in the first person.
4. We tried it only in LibreOffice 26.8 on Linux. Some Linux systems need LibreOffice's Python package as well.

## Help us

Did it underline a word that is right where it stands? [Send us the sentence](https://github.com/bilarabiya/siyaq/issues). Each one helps us correct it.
