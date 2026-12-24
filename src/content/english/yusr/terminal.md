---
name: Terminal
title: Yusr in the terminal
line: Search your files and their names from the command line
---

## Installing

The easiest way is [Dabt](/en/projects/dabt/). It adds the Neovim plugin too, if you use Neovim:

```sh
dabt add search
```

The ready made build is on the [releases page](https://github.com/bilarabiya/yusr/releases), for 64 bit Intel and AMD computers.

### Building from source

You need [Rust](https://www.rust-lang.org/tools/install), then:

```sh
cargo install --git https://github.com/bilarabiya/yusr yusr
```

## Using it

```sh
yusr احمد notes/
```

```
notes/a.txt:3:ذهب أَحْمَد إلى المكتبة
```

It searches the current folder if you do not name one. It reads UTF-8 and UTF-16 files, and old Arabic files in the Windows 1256 encoding.

To search file names, with the words in any order:

```sh
yusr --names "احمد تقرير"
```

## Options

1. `--word` finds whole words only.
2. `--strict` matches the letters as they are, and ignores only vowel marks, stretching and the shape of digits.
3. `--count` gives the number of lines in each file, and `--files` the names of the files that contain the word.
4. `--names` searches file names, not what is inside.
5. `--json` prints one result per line, for other programs.
6. `--all` also searches hidden files and what `.gitignore` leaves out.
