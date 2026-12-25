---
title: Siyaq, spelling in the sentence
line: A spelling checker that reads the sentence
works: LibreOffice
license: MIT. What it learned is under CC BY-SA 4.0
alt: Correcting four mistakes from the right click menu in LibreOffice
---

A dictionary checks each word alone, so it misses a mistake that happens to be another real word. Siyaq (سياق, "context") reads the whole sentence, and knows which spelling belongs in it. In حصل الطالب علي جائزة كبيرة من الجامعة في نهاية العام ("the student won a big prize from the university at the end of the year") it underlines علي, the name Ali, because على ("on") was meant. In محمد علي (Muhammad Ali) it leaves the same word alone.

![The dictionary alone underlines one word and misses three](../../../assets/siyaq-before.png)

*Before: the dictionary alone sees one mistake of four*

![With Siyaq all four mistakes are underlined](../../../assets/siyaq-after.png)

*After: the dictionary with Siyaq, and all four mistakes*

## Behind it

When we measured the [Imla](/en/projects/imla/) dictionary with real mistakes, it missed 345 of 1,582. We read those, and more than two thirds were one of three slips: final ي in the place of ى, the hamza of the alef, and final ه in the place of ة. No dictionary can see them, because the word that was typed is in it.

In the first version we counted the neighbours of each of these words in Arabic Wikipedia, and asked: which of the two spellings do people write between these words? Then we found that two words on each side are not enough. So the second version reads the whole sentence. It learned that from Arabic Wikipedia, Wikisource, Wikiquote and Tatoeba, and it can now tell إن from أن.

The harder part was staying silent when it does not know. In the first trial half of its marks were wrong. We read more than a thousand marks one by one, and made it stay silent when in doubt, even if some mistakes get past. A red line under a correct word teaches people to ignore red lines.

## How often it is right

1. Of 214 real mistakes that the dictionary cannot see, it corrected 113. The first version corrected 102.
2. We read 100 of its marks on news and books it had never seen: 93 were right, 5 wrong and 2 unclear. We then repaired 3 of the 5.
3. The marks on أن and إن were read apart from those. Of 45, 42 were right, 2 wrong and 1 unclear.

All 145 of these marks are published with our judgment in the [project files](https://github.com/bilarabiya/siyaq/tree/main/judged). We used to say here that 109 of 120 marks of the first version were right. On new text it was right only about 8 times in 10.

## Try it now

The [sentence tool](/en/reference/spell/) in our spelling reference uses the smaller checker, which looks only at the words around each word and cannot tell إن from أن. It works in your browser and sends nothing you write.

## Installing

On Linux one command does it with [Dabt](/en/projects/dabt/): `dabt add sentence`. Or install it yourself:

1. Download the `.oxt` file from the [releases page](https://github.com/bilarabiya/siyaq/releases/latest) and open it.
2. Restart LibreOffice, and set the document language to Arabic.
3. Install the [Imla](/en/projects/imla/) dictionary with it. Each sees what the other cannot.

If you build software, the full checker is a small Linux library you can use from Python, and the smaller one is written in Python and JavaScript. Both are explained on the [project page](https://github.com/bilarabiya/siyaq#readme) (in Arabic).

## Known limits

1. It misses about half of these mistakes.
2. It often stays silent in very short sentences, such as حصل علي جائزة ("won a prize") alone, because the right spelling is not always clear there.
3. It may be wrong more often in literary writing, which we have not measured.
4. The full checker works on Linux, on ordinary computers (x86_64), from about 2021 onward. We tried it on Debian, Ubuntu, Fedora and Arch. Elsewhere the smaller checker works from the same file. We have not tried that on Windows or Mac.
5. Some Linux systems need LibreOffice's Python package as well.

## Help us

Did it underline a word that is right where it stands? [Send us the sentence](https://github.com/bilarabiya/siyaq/issues). Each one helps us correct it.
