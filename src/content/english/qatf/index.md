---
title: Qatf, an fzf that finds Arabic
line: A version of fzf that finds Arabic however it was written
works: Linux, in any terminal
basis: fzf
license: MIT
alt: Typing احمد 2004 in fzf finds nothing, and in Qatf it finds the report تقرير أحمد ٢٠٠٤
---

Type `احمد 2004` and it finds «تقرير أَحْمَد ٢٠٠٤». Qatf (قطف, "picking", as with fruit) is a modified version of [fzf](https://github.com/junegunn/fzf), the fast picker many people use in the terminal to choose a file or a command from a long list. Every key and option you know stays as it is.

## Behind it

People like fzf because it finds a line from a few letters. It forgives almost everything except Arabic: a single hamza is enough for it to say the line is not there.

We did not write a new picker, because people are used to this one. We gave it the letter rules of [Yusr](https://github.com/bilarabiya/yusr) and left the rest alone.

## What changed

1. أ إ آ ا count as the same letter, and so do ة ه, ى ي, ؤ و, and the Persian and Arabic forms of ك.
2. The digits ٢٠٠٤ and 2004 are equal.
3. Vowel marks and stretched letters do not hide a word.
4. What you pick comes out exactly as it was written.

Searching in Latin letters works as before. The option `--literal` makes it tell the letters apart again.

## Installing

The easiest way is [Dabt](/en/projects/dabt/). It adds the command `qatf` beside the fzf you have:

```sh
dabt add fzf
```

The ready made build is on the [releases page](https://github.com/bilarabiya/qatf/releases), for 64 bit Intel and AMD computers, and it runs on any Linux distribution.

### Building from source

You need Go:

```sh
git clone https://github.com/bilarabiya/qatf
cd qatf
go build -o qatf
```

## Using it

Use it wherever you use fzf:

```sh
ls | qatf
```

Shell shortcuts such as `Ctrl+R` run the program named `fzf`. To have Qatf there, link it under that name in a folder that comes first in your `PATH`:

```sh
ln -s ~/.local/bin/qatf ~/.local/bin/fzf
```

## Known limits

1. Qatf shows text the way your terminal does. If the letters are cut apart, try [st-arabic](/en/projects/st-arabic/).
2. It does not search by root or plural, so `كتاب` does not find «كتب».
