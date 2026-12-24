---
title: Imla, Arabic spelling
line: A free Arabic spelling dictionary for the programs you already use
works: LibreOffice, Thunderbird, Firefox, Kate, Vim and Neovim
basis: Ayaspell
license: GPL 2, LGPL 2.1 or MPL 1.1
alt: Correcting four mistakes from the right click menu in LibreOffice
---

Free programs have had an Arabic spelling dictionary for years: [Ayaspell](https://github.com/linuxscout/ayaspell). It knows the language well, but its last release is from 2014, and it often suggests words that do not exist. Imla (إملاء, "spelling") starts from it, repairs its suggestions and adds what it was missing.

![The old dictionary underlines Churchill and juices, both correct, and accepts two misspelled words](../../../assets/imla-before.png)

*Before: two correct words are underlined, تشرشل (Churchill) and عصائر (juices), and two mistakes are not*

![Imla underlines only the four mistakes](../../../assets/imla-after.png)

*After: only the four mistakes*

## Behind it

We could have written a new spell checker, but few people would install it. Many programs already read this kind of dictionary, so every improvement reaches you where you write, with nothing new to learn.

To find what needed repair we measured it with real mistakes, typed by 29 people and corrected by researchers. We read them all, and found mistakes in the corrections themselves, such as a hamza added to الاقتصاد. We repaired them and wrote the reason for each change.

We also learned to be careful with rare words. كأن ("as if") looks like a slip for كان ("was"), and علية ("attic") like one for عليه ("on him"), yet both are real words. So we read what we refuse and what we add, and did not leave it to counting alone.

## What changed

1. **A better first suggestion**: on mistakes we kept aside and did not build on, the right word comes first in 72% of those it marks. It was 60%.
2. **Mistakes it used to accept**: such as شيئ, انجليزي, اكثر and أستخدام.
3. **Words it did not know**: about 2,800 words and names, such as عصائر (juices), هشة (fragile) and إنزيمات (enzymes).
4. **Verbs it refused**: such as كتبوه (they wrote it) and يعرفونه (they know him), because its file is missing the rules for a pronoun after a plural verb.
5. **Fewer false alarms**: in forty featured Wikipedia articles, 3.2% of the words were underlined. Now 2.0% are, and most of those are rare names.

The rules we follow, with a tool that checks your sentence, are in the [spelling reference](/en/reference/spell/).

## Installing

On Linux one command does it with [Dabt](/en/projects/dabt/): `dabt add spelling`. Or install it yourself:

The files are on the [releases page](https://github.com/bilarabiya/imla/releases/latest).

1. **LibreOffice**: download the `.oxt` file, open it, restart the program, and set the document language to Arabic.
2. **Thunderbird**: download the `.xpi` file and install it from Thunderbird's extensions page.
3. **Vim and Neovim**: they have a file of their own, explained on the [project page](https://github.com/bilarabiya/imla#readme) (in Arabic).
4. **Firefox, Kate and other programs on Linux**: download the `.zip` file, unpack it, then:

```sh
sudo cp ar.aff ar.dic /usr/share/hunspell/
```

If your system already has an Arabic dictionary, this replaces it, and a system update may bring the old one back.

## Known limits

1. It checks each word alone, so it cannot tell whether ان should be إن or أن. Because of this it misses more than a quarter of the mistakes. [Siyaq](/en/projects/siyaq/) works beside it and catches some of them.
2. It underlines rare names.
3. In Vim it also underlines words that carry vowel marks.
4. We have not tried it in Chromium.

## Help us

Found a correct word underlined, or a mistake it accepts? [Tell us](https://github.com/bilarabiya/imla/issues). If you have another Arabic dictionary, measure it with the same tool: `measure.py` works with any dictionary in this format.
