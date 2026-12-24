---
title: Yusr, search that finds Arabic
line: Search that finds an Arabic word however it was written
works: Linux, Chrome and Firefox
license: MIT
alt: Typing احمد in the terminal finds أحمد in all its forms, and المكتبة finds المكتبه
---

Type `احمد` (Ahmad) and it finds «أَحْمَد». Type `المكتبه` and it finds «المكتبة» (the library). Type `2004` and it finds «٢٠٠٤». Yusr (يُسر, "ease") never changes your text. It only reads it, and shows it as you wrote it.

## Behind it

One Arabic word can be written in many ways: with a hamza or without it, with vowel marks or without them, with ة or ه at the end. A reader does not stop at that. A computer compares the letters number by number, so a word is lost over a hamza.

We could have repaired one program. But the same problem is in every place people search, so we wrote the rules once, in a small core, and connected it to the places we search every day. When we correct a rule, it is corrected in all of them.

The hardest part was not the hamza. It was ال (the) and the letters that attach to a word: how can `مكتبة` (library) find «بالمكتبة» (in the library), while `طاقة` (energy) does not find «بطاقة» (card)? The rules we follow, and the reasons for them, are in the [reference on searching](/en/reference/search/).

## Where it works

1. [In the terminal](/en/projects/yusr/terminal/): a command that searches files and their names.
2. [In Neovim](/en/projects/yusr/neovim/): search in a file and in a whole project.
3. [In SQLite](/en/projects/yusr/sqlite/): Arabic search in databases.
4. [In the browser](/en/projects/yusr/browser/): a search bar for any page.

The easiest way to install the first two is [Dabt](/en/projects/dabt/):

```sh
dabt add search
```

## What it treats as equal

1. Letters with vowel marks or stretching, and without them.
2. أ إ آ ا, and ة ه, and ى ي, and ؤ و, and ئ ي. A hamza on its own, ء, is ignored.
3. The digits ٠١٢ and 012.
4. Capital and small Latin letters, and é with e.
5. Punctuation and spaces.

So a search can bring together two different words, such as «على» (on) and «علي» (Ali). Every version of Yusr has a strict mode that tells the letters apart when that matters to you.

## Known limits

Yusr does not search by root or plural, so `كتاب` (book) does not find «كتب» (books). So far it has been tested only on Linux.

Yusr relies on [nass](https://github.com/samt-qa/nass) to unify the letters.
