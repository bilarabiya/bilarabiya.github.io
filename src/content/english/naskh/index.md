---
title: Naskh, Arabic text from PDF files
line: Correct Arabic text out of PDF files
works: Any modern browser, and Linux from the terminal
license: GPL 3 or later
alt: A page copied from Chrome pastes as scattered letters in LibreOffice, then Naskh extracts its text and it pastes correctly
---

Some Arabic PDF files never give correct text, whichever reader you open them in, because the mistake is stored in the file. Naskh (نسخ, "copying", and the name of the script most Arabic books are set in) takes the file and writes out its correct text, to put in a document, search, or hear with a screen reader. It all runs on your computer, and your file is sent to nobody.

**[Try it now in your browser](/en/naskh/)**, with nothing to install.

![The page as Chrome shows it, with every word correct](../../../assets/naskh-page.png)

*The page as you see it*

![What pastes into LibreOffice after copying from Chrome: scattered and reversed letters](../../../assets/naskh-before.png)

*Before: copied from Chrome and pasted*

![The same text after Naskh extracted it](../../../assets/naskh-after.png)

*After: the text Naskh wrote from the same file*

## Behind it

A PDF file does not store words. It stores drawn shapes, and a list that says which letter each shape stands for. Copying, searching and screen readers all depend on that list, and in Arabic it is often wrong: a letter recorded as a space, one letter in the place of another, or the body of a letter without its dots.

So we stopped relying on the list alone, and ask four witnesses about each shape:

1. The letter table in the font stored inside the file, if it is still there.
2. The drawing itself, compared with shapes learned from 81 free fonts.
3. The words: which letter turns them into known words?
4. The letter recorded in the list, trusted as far as the rest of the file shows it can be.

Reading by eye taught us what counting words did not show. Comparing pages with their pictures, we found a journal that records the digit ٥ (5) as 2, and ٠ (0) as 4. So Naskh now compares digits with their drawings too, and marks every one it corrects.

The first version needed Python and several libraries, and took a minute and a half on a book of 342 pages. So we wrote it again with the same rules: one file of 11 MB that needs nothing beside it. It finishes the same book in one second on a computer with 16 threads, and in four and a half seconds with two.

## How often it is right

The United Nations publishes its documents both as PDF and as Word files, so the correct text is known. We took nine documents the program had not seen before, with 118,000 words. This is the average share of their words that came out right:

1. Naskh: 99.5%, and 96.2% in the weakest file.
2. qalam: 87.6%.
3. PDFium, the engine in Chrome: 44.3%, and arafix the same.
4. pdftotext: 42.8%.

We then took six more new documents, and it got 99.6%. Those are the results of the first version. After writing it again, we measured both versions on eight documents neither had seen, with 49,000 words, and both got 99.9%. All of these come from one publisher, and were made by Word.

Version 0.2.0 made many mistakes in files made by LibreOffice, and version 0.2.1 repairs that. We took real Arabic Word files from the web and had LibreOffice turn them into PDF:

1. In common fonts, 66 files: 98.3%, up from 95.5%.
2. In the Noto fonts, which Fedora uses for Arabic, 38 files: 99.3%, up from 74.7%.

Files from other publishers have no correct text to measure against, so we read some of their pages and compared them with their pictures.

## Installing

The [browser page](/en/naskh/) needs no installing, and gives the same text as the program: we tried both on 84 files and found no difference. The program is faster, and suits many files.

On Linux one command does it with [Dabt](/en/projects/dabt/): `dabt add pdf`.

Or download the ready made version from the [releases page](https://github.com/bilarabiya/naskh/releases). It is for 64 bit Intel and AMD computers, and runs on any Linux distribution.

```sh
tar xzf naskh-0.2.2-x86_64.tar.gz
mkdir -p ~/.local/bin
cp naskh/naskh ~/.local/bin/
```

Then give it the file:

```sh
naskh book.pdf -o book.txt
```

It puts `[؟]` after each word it doubts so that you can check it, as in the picture. For text without the marks, add `--plain`.

## Known limits

1. It does not read scanned pages, and tells you their numbers. For those we made [Kashf](/en/projects/kashf/).
2. The marks miss most of the mistakes that remain, and may fall on a correct word. Check whatever cannot be wrong, numbers first.
3. It does not keep the layout of tables, and footnotes or side by side columns may come out in a different order.
4. We have not tried it with Persian or Urdu. We tried the browser page in Chromium and Firefox on Linux, and not on a real phone yet.

If searching inside your reader is all that troubles you, see [poppler-arabic](/en/projects/poppler-arabic/). It repairs the reader itself, for files that are sound.

## Help us

Do you have a public file whose text comes out wrong? [Send us its link](https://github.com/bilarabiya/naskh/issues) and the page number. Most of what we fixed began with a file we did not expect.
