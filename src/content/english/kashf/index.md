---
title: Kashf, searchable scanned Arabic books
line: Search scanned Arabic books and copy from them
works: Linux, from the terminal
license: GPL 3 or later
alt: Searching a scanned page for an Arabic word finds nothing, and after Kashf the word is found and highlighted in its place
---

Many old Arabic books survive online only as pictures of their pages. You can read them, but your computer sees no words in them. Give the book to Kashf (كشف, "uncovering") and it makes a copy that looks the same, with hidden text behind every line. Then you can search the whole book in your usual reader, copy from it, or hear it with a screen reader. It all runs on your computer, and your book is sent to nobody.

## Behind it

Reading printed Arabic from pictures is hard. The letters are joined, one dot turns a ب into a ي, and old paper is stained and tilted. So the work is done in steps:

1. It finds the lines of the page, even tilted ones, and orders them from the right.
2. It reads each line letter by letter, and notes how sure it is of each one.
3. It checks what it read against the words it knows and what usually follows them. If a word makes no sense there and another is more likely, it repairs it.
4. If many words are still in doubt, it cleans the picture and reads again, then tries it turned.
5. It puts the text behind the picture, each line in its place.

The first version needed 1.6 GB of libraries. Nobody should have to install that to search a book, so we wrote it again. It is now one file of 21 MB with everything it needs inside, including 482,000 words.

## How often it is right

We took 15 printed books from Arabic Wikisource that the program had not seen before. Readers there have checked their text, so the correct words are known. This is the average share of words it got right, without counting the hamza:

1. Kashf: 93.5%, and 84% in the weakest book.
2. Tesseract 5.5, the best known free reader: 61.6%, the better of its two results.

Counting the hamza, Kashf gets 87.2%. It puts `[؟]` after each word it doubts, and those marks caught 65% of the mistakes. Of the words left without a mark, 97.4% are right.

The page in the recording above is one we made, not from these books.

## Installing

The easiest way is [Dabt](/en/projects/dabt/):

```sh
dabt add scan
```

Or download it from the [releases page](https://github.com/bilarabiya/kashf/releases). It is for 64 bit Intel and AMD computers, and runs on any Linux distribution.

## Using it

```sh
kashf book.pdf
```

It writes two files beside the book, and does not change the original:

1. `book.kashf.pdf`: the same book, with the hidden text.
2. `book.txt`: the text alone, with the marks of doubt.

For pages 10 to 20 only, add `-p 10-20`. If you stop it halfway through a long book and run it again, it continues from where it stopped.

## Known limits

1. It does not replace the original. Look at the picture of the page before you quote.
2. It does not read handwriting well enough to rely on.
3. It makes more mistakes in old print. In a book from 1904 it doubted one word in five.
4. It does not keep the layout of tables, and may get the order of columns and footnotes wrong.
5. A page takes about two to four seconds on a processor with eight cores, and it uses up to 2 GB of memory.
6. We have not tried it with Persian or Urdu, or on anything but Linux.

If your file has text but it comes out broken, see [Naskh](/en/projects/naskh/).

## Help us

Do you have a scanned book that Kashf reads badly? [Send us its link](https://github.com/bilarabiya/kashf/issues) and the page number. Every new kind of print teaches us something.
