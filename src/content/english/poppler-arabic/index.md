---
title: poppler-arabic, find and copy Arabic in PDF files
line: Search inside Arabic PDF files, and copy from them
works: Arch, Fedora, Debian 13 and Ubuntu 24.04, with Papers, Okular and zathura
license: GPL 2
alt: Searching for an Arabic word in a PDF page highlights it in four places
---

Many PDF readers on Linux read text with the [poppler](https://poppler.freedesktop.org) library. It shows Arabic well but stumbles when it reads the text: you search for a word in front of you and it is not found, and you copy «خلال» and paste «خالل». This is a repaired poppler for your reader alone. It does not touch the system library.

![No results in the original poppler](../../../assets/pdf-before.png)

*Before: searching for «العربية» finds nothing*

![Four results after the repair](../../../assets/pdf-after.png)

*After: the same page*

## Behind it

It began with a simple question: how does Arabic come out of real PDF files? We collected nine public files, from ministries, two universities and the World Health Organization, and found «لا» reversed in all of them. In a book of 466 pages, search did not find the word «إلى» once. After the repair it found it 564 times.

Most of the files are sound. The mistake is in how they are read.

## What changed

1. Search finds words with أ or إ or آ, which never appeared in the results.
2. Search ignores vowel marks and stretching: type `عليكم` and it finds «عَلَيْكُمْ». Type «عَلَيْكُمْ» and it finds `عليكم`.
3. Search is forgiving, as [our reference](/en/reference/search/) describes: type `احمد` and it finds «أحمد», `رساله` finds «رسالة», `الي` finds «إلى», and `٢٠٢٦` finds «2026».
4. «لا» is in its place, whether the file stores it in order or reversed.
5. Words stay whole, and vowel marks stay on their letters.
6. Copied text has no hidden marks, and English inside an Arabic line is in order.
7. Search does not skip the top line of a page, and no line is lost when you select the whole page.

We took 2239 words from real files, each with a hamza, ة, ى or vowel marks, and typed them without those. Search used to find 431 of them, and now finds 2231.

The look of the pages does not change, nor does the text of English files.

## Okular

Okular, the KDE reader, puts the letters of every line in left to right order by itself, so a repaired library is not enough for it. A small part of ours runs beside it, asks our library for the text of Arabic pages, and leaves other pages as they are. None of Okular's files change.

We tried it on 76 real Arabic files on four systems, and the text came out the same on all of them. 74 of the files needed the repair.

## Installing

The easiest way is [Dabt](/en/projects/dabt/):

```sh
dabt add reader
```

Or without it:

```sh
git clone https://github.com/bilarabiya/poppler-arabic
cd poppler-arabic
./install.sh
```

This is for zathura. For another reader, give its name: `./install.sh okular` or `./install.sh papers`.

The library is ready made, a download of about 2.3 MB for 64 bit Intel and AMD computers. It goes in your own folder and needs no administrator password. To take it away, run `dabt remove reader` or `./install.sh undo`, whichever way you added it.

A system update to poppler does not stop the repair, because the library carries all of poppler inside it. Each time the reader starts, a quick check makes sure that the library still suits it. If not, the reader opens with the system library and tells you.

## Known limits

1. The reader uses the poppler inside our library, so poppler's security fixes reach it with a new version from us, not with your system updates.
2. It was tested with [zathura](https://pwmt.org/projects/zathura/), with [Papers](https://apps.gnome.org/Papers/), the GNOME reader, and with [Okular](https://okular.kde.org/), the KDE reader.
3. It works with Okular 25.04 to 26.12, so not with the older one in Ubuntu 24.04. A version we have not tried opens as it is, and you are told.
4. It cannot repair a mistake in the file itself, which is why we made [Naskh](/en/projects/naskh/). Nor does it read scanned books, which [Kashf](/en/projects/kashf/) does.
5. The price of being forgiving is that a search for «علي» also finds «على». For the exact letter, turn on match case in Papers or Okular. zathura has no such option.
