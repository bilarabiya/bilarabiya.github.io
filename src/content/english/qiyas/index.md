---
title: Qiyas, free fonts for Arabic Word files
line: Free fonts that show Arabic Word files at their size
works: Linux, with LibreOffice, ONLYOFFICE and AbiWord
license: SIL Open Font License 1.1
basis: Amiri and Noto
alt: An Arabic report in LibreOffice in a wide substitute font, then the command dabt add word, then the same report in the Qiyas fonts
---

Most Arabic Word files are written in three fonts that come only with Windows and Office: Traditional Arabic, Simplified Arabic and Sakkal Majalla. When you open such a file on Linux, the program puts another font in their place, wider or narrower, so lines end elsewhere and pages are added.

Qiyas (قياس, "measure") is three free fonts, each taking the space on the line that one of those takes. The font name in the file stays as its author wrote it, the text appears in Qiyas, and the file comes back close to how it looked.

## Is it a new typeface?

It is not a new drawing. The letters come from [Amiri](https://github.com/aliftype/amiri), by Khaled Hosny and others, and from [Noto](https://github.com/notofonts/arabic). Our work is the measuring: how much space each letter and line takes in Word, and which size and spacing make these two typefaces take the same space without harming their letters.

Latin has had this for a long time: [Liberation](https://github.com/liberationfonts/liberation-fonts) stands in for Times New Roman and Arial, and Carlito for Calibri. We found nothing like it for these three Arabic fonts.

Why these letters, which rules we kept, and what we tried and dropped: it is all on the [design page](/en/projects/qiyas/design/), with drawings and numbers, and you can try the fonts there.

## The difference

![An Arabic report in LibreOffice in a wide substitute font](../../../assets/qiyas-libreoffice-before.png)

*Before: LibreOffice on a system with the usual Linux fonts*

![The same report in the Qiyas fonts](../../../assets/qiyas-libreoffice-after.png)

*After: the same file with Qiyas*

![The report in ONLYOFFICE in three substitute fonts that do not match](../../../assets/qiyas-onlyoffice-before.png)

*Before: ONLYOFFICE picks a distant substitute for each font*

![The report in ONLYOFFICE in the Qiyas fonts](../../../assets/qiyas-onlyoffice-after.png)

*After: the same file with Qiyas*

## How much it repairs

We collected 131 Arabic Word files from public websites. In 101 of them Word itself recorded a page count that can be trusted, 1,244 pages in all. Compared with that:

1. **LibreOffice**: it was off by 113 pages, now 56. Files that match Word exactly went from 50 to 66.
2. **AbiWord**: on 92 of the shorter files it was off by 217 pages of 579, now 54.
3. **Calligra**: the letters are right, but the page counts did not improve, because it works out line height in its own way.
4. **ONLYOFFICE**: we looked at five files in it and did not count pages.

We chose the sizes while looking at these files, so others may differ a little.

## Installing

On Linux, one command with [Dabt](/en/projects/dabt/) is enough:

```sh
dabt add word
```

Or download the file from the [releases page](https://github.com/bilarabiya/qiyas/releases/latest), unpack it, and run this in its folder:

```sh
python3 install.py
```

Then close your office program and open it again. To remove it: `dabt remove word` or `python3 install.py undo`.

Copying the fonts into your fonts folder is not enough, because ONLYOFFICE accepts a stand in only when it finds the original font's name inside it. So the installer adds that name to the copy on your computer.

## Known limits

1. They take the space of the original fonts and do not look exactly like them. Qiyas Jarida is the furthest: its letters are those of a book naskh, not of Sakkal Majalla.
2. Some long files are still a page or two too long.
3. They do not stand in for other fonts, such as PT Bold Heading and Tahoma.
4. The digits ٠ to ٩ do not share one width in Qiyas Naskh and Qiyas Jarida, so they do not line up in columns.
5. If your font settings force one font on all Arabic, that rule may win over ours. The installer tells you so.
6. We tried the installer on Debian 13, Ubuntu 24.04, Fedora and Arch. We have not tried Flatpak programs, Windows or macOS.

## Help us

Saw an odd letter, or a gap where it should not be? [Send a picture of it](https://github.com/bilarabiya/qiyas/issues) with the word. Please do not send a file with private information in it.
