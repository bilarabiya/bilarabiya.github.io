---
name: Design
title: The design of Qiyas
line: Why it is the way it is, and how we made it
---

## What we ask of this font

Most typefaces begin with one question: how should the letters look? Qiyas began with another: how much space should they take?

The author of a file saw lines ending in certain places, and a table whose cells were wide enough. The file does not keep those places. It keeps the font's name and size, and each program works out the rest again. If the letters are wider or the lines taller, everything after them moves.

So this is what we ask, in order:

1. Text takes the length and height it takes in Word.
2. The letters stay as their designer drew them.
3. It looks like the original font, where possible.

Where the first two disagreed, we put the second first. Rule 1 shows why.

## Where the letters come from

**Qiyas Naskh** comes from Amiri. Traditional Arabic is a book naskh whose letters stack, like the م and ح in محمد, and Amiri is the closest free typeface to it that we found.

**Qiyas Mubassat** comes from Noto Naskh. Simplified Arabic is a naskh in which most letters sit on one line without stacking. We took the version for interfaces (Noto Naskh Arabic UI), because the ordinary one draws the dots apart from their letters, and text copied from a PDF then comes out broken.

**Qiyas Jarida** also comes from Amiri. We found no free typeface that looks like Sakkal Majalla and that we could build on, so here we settled for the space without the look. It is the weakest of the three in appearance.

We learned the sizes of the original fonts from the width lists written inside public PDF files. We did not open the drawings of those fonts, and copied nothing from them.

## The rules

### 1. One size for every letter

The whole typeface is made smaller by one ratio, until ordinary text takes its length in Word.

<figure class="drawn"><svg viewBox="0 0 960 180" role="img" aria-label="The same sentence runs past its length in Word in Amiri, and ends near the mark in Qiyas Naskh"><use href="/qiyas/figures.svg#size"></use></svg><figcaption>Above: Amiri as it is. Below: Qiyas Naskh. The gold line is where the sentence ends in Word.</figcaption></figure>

Our first attempt was more exact: each letter got precisely its width in Word. The numbers matched and the shapes broke. A designer draws letters to meet, and moves some closer where needed. Stretch one and squeeze its neighbour, and that is lost.

<figure class="drawn"><svg viewBox="0 0 960 360" role="img" aria-label="The words وأركانه and محمد in the dropped attempt, then in the font as it is now"><use href="/qiyas/figures.svg#kept"></use></svg><figcaption>Right: the attempt we dropped. The ك has moved away from the ر, and محمد has lost its stacking. Left: Qiyas Naskh now.</figcaption></figure>

The price of this rule is that a single word may be longer or shorter than in Word. Of 3,000 common words, about three quarters in Qiyas Naskh are within ten percent of their length there, about four fifths in Qiyas Mubassat, and a little over half in Qiyas Jarida. Along a line they balance each other.

### 2. Lines are as tall as in Word

Line height is two numbers in the font: how much above the baseline and how much below. We took both from the original font, because a small difference per line becomes a page in a long file.

<figure class="drawn"><svg viewBox="0 0 960 280" role="img" aria-label="Line height in the three fonts"><use href="/qiyas/figures.svg#lines"></use></svg><figcaption>From the right: Naskh, Mubassat, Jarida. The numbers are thousandths of the font size.</figcaption></figure>

### 3. The word space is measured, not guessed

Nothing appears in text more often, so we took it from the original font as it is.

### 4. Digits have their own rules

In Amiri the digits ٠ to ٩ sit in wide, equal slots, so inside a sentence they look scattered. We moved them closer. The decimal point used to take the diamond shape of the Arabic full stop. Between two digits it is now always round.

<figure class="drawn"><svg viewBox="0 0 960 320" role="img" aria-label="The numbers 1.250 and ١٢٥٠ in Amiri, then in Qiyas Naskh"><use href="/qiyas/figures.svg#digits"></use></svg><figcaption>Right: Amiri inside Arabic text. Left: Qiyas Naskh.</figcaption></figure>

This is a choice for these files and not a fault in Amiri: equal slots are better for tables. We lost that here, so ٠ to ٩ do not line up in columns. The digits 0 to 9 in Qiyas Jarida have exactly their width in Word, because years were breaking into two lines in narrow cells.

### 5. Italic is the letters, leaning

Word has no italic file for these three fonts. In PDF files it made, we saw that it leans the same letters to the right by one third and leaves their widths alone. We do the same, and move the vowel marks along so that they stay above their letters.

<figure class="drawn"><svg viewBox="0 0 960 290" role="img" aria-label="The word محمد with vowel marks, upright then leaning"><use href="/qiyas/figures.svg#lean"></use></svg><figcaption>One unit to the right for every three up, or 18.4 degrees.</figcaption></figure>

This is not a tradition of Arabic writing. We did it so that a file appears as its author wrote it.

### 6. No sign is missing

We looked for every sign used in the files we collected. What Noto Naskh lacks, such as digits, Latin letters and currency signs, we took from Noto Serif at the same size. A missing sign is drawn in some other font, and the line is thrown off.

## All the sizes

Size is relative to the typeface we started from. The rest are thousandths of the font size. They are kept in one file in the project, `sizes.json`.

<div class="grid"><table>
<thead><tr><th>Font</th><th>Size</th><th>Above</th><th>Below</th><th>Space</th><th>Stroke</th></tr></thead>
<tbody>
<tr><th>Naskh</th><td>81.3%</td><td>994</td><td>500</td><td>244</td><td>54</td></tr>
<tr><th>Naskh Bold</th><td>85.7%</td><td>1023</td><td>510</td><td>244</td><td>71</td></tr>
<tr><th>Mubassat</th><td>90.5%</td><td>1180</td><td>478</td><td>266</td><td>71</td></tr>
<tr><th>Mubassat Bold</th><td>88.6%</td><td>1180</td><td>483</td><td>271</td><td>112</td></tr>
<tr><th>Jarida</th><td>90.0%</td><td>884</td><td>513</td><td>233</td><td>37</td></tr>
<tr><th>Jarida Bold</th><td>93.7%</td><td>884</td><td>513</td><td>243</td><td>40</td></tr>
</tbody></table></div>

"Stroke" is the short line people type to stretch a word (ـ).

## How we check

Eyes get tired, so each fault we saw became a check that runs on every change. It compares each font with the one it came from:

1. Every two letters side by side, 1,296 pairs in each font: do they join or stay apart as the designer drew them?
2. The 1,500 most common words.
3. Vowel marks: did any fall onto a letter?
4. Digits: are they one size, and do they never touch? Then the decimal point, brackets, signs, italic and line height.

Then we damaged copies of the fonts on purpose, with a stretched letter, an odd dot and a misplaced mark, to be sure the checks would notice. They caught every one. There is one exception we know of: in Qiyas Mubassat, أ before ك sits slightly too far away, as it does in the original typeface.

## What we did not do

1. We did not draw a single letter. If you can draw a free typeface that looks like Sakkal Majalla, nothing would help this project more.
2. We changed only what this purpose needs. For a book or a website use [Amiri](https://github.com/aliftype/amiri) or [Noto](https://github.com/notofonts/arabic) themselves. They are more complete.
3. We do not promise to match Word letter for letter. We promise to measure, and to publish [what we find](/en/projects/qiyas/#how-much-it-repairs), good or bad.
