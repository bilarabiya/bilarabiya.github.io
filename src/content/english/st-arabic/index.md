---
title: st-arabic, a terminal that shows Arabic
line: A terminal that shows Arabic the way you write it
works: Linux, on X11
license: MIT
alt: A vowelled Arabic letter and a table, joined and in order in the terminal
---

The letters join, the text runs from right to left, and the vowel marks show. It works with Persian and Urdu too. It is a modified version of [st](https://st.suckless.org/), the small terminal for X11.

![Arabic text in the original st](../../../assets/st-before-text.png)

*Before: the original st*

![The same text in this version](../../../assets/st-after-text.png)

*After: this version*

## Behind it

The terminal is the oldest window on the computer, and many programmers spend most of their day in it. It was built on a simple idea: the screen is a grid of squares, and each square holds a letter that knows nothing of its neighbour. Arabic is the opposite, because the neighbour decides the shape of the letter.

We chose st because it is small enough to understand completely. This version does not change the text itself, only the way it is drawn. The programs inside keep working as they did, and copying gives you what was really written.

## What changed

1. The letters join, including لا.
2. The direction is right, and Arabic mixed with English follows the Unicode order.
3. Vowel marks show above and below the letters.
4. The cursor and mouse selection land on the right letter, and copying gives the original text with its marks.
5. Tables and tmux panes stay in their places.

## Installing

The easiest way is [Dabt](/en/projects/dabt/). It adds the terminal ready made to the applications menu, beside the one you have, with the Kawkab Mono font:

```sh
dabt add terminal
```

The ready made build is on the [releases page](https://github.com/bilarabiya/st-arabic/releases), for 64 bit Intel and AMD computers. It was tested on Arch, Debian, Ubuntu and Fedora.

### Building from source

On Arch:

```sh
sudo pacman -S --needed base-devel git libxft fribidi gnu-free-fonts
git clone https://github.com/bilarabiya/st-arabic
cd st-arabic
make
./st
```

To install it on the system, run `sudo make install`. If you have your own st settings, move them to `config.h` and build again.

## The font

`arabicfont` in `config.h` holds a list of fonts, and the first one you have is used: [Kawkab Mono](https://github.com/aiaf/kawkab-mono), then FreeMono. Arabic smaller than 20 pixels is drawn thicker, because thin fonts fade. `arabicthicken` changes that limit.

## Vim and tmux

They work with no settings.

![tmux and Vim in the original st](../../../assets/st-before-tmux.png)

*Before: the original st*

![tmux and Vim in this version](../../../assets/st-after-tmux.png)

*After: this version*

## How it behaves

1. A line that starts with Arabic moves to the right side of the window. Set `bidialign` to zero in `config.h` to keep it on the left.
2. Table lines, a `|` between two spaces, and three spaces or more all separate columns, and each column is ordered alone.
3. `Ctrl+Shift+B` turns the ordering of Arabic off and on.

## Known limits

1. Columns separated by one or two spaces are read as one sentence.
2. A name like `ملف.txt` inside an Arabic sentence may show its ending first. Alone, it shows correctly.
3. A program that draws a sentence in separate pieces may show it in the wrong order.
4. Each letter keeps three vowel marks at most.
5. On Fedora, colour emoji leave an empty space.
