---
title: dmenu-arabic, a menu that reads Arabic
line: A desktop menu that reads Arabic and finds it
works: Linux, on X11
basis: dmenu
license: MIT
alt: Typing احمد and then المكتبه in the menu finds the names however they were written
---

A menu that shows Arabic as it is written, and finds a word however it was written: type `احمد` (Ahmad) and it finds «أَحْمَد» and «إحمد». It is a modified version of [dmenu](https://tools.suckless.org/dmenu/), the small menu for X11.

![Arabic menus in the original dmenu](../../../assets/dmenu-before.png)

*Before: the original dmenu*

![The same menus in this version](../../../assets/dmenu-after.png)

*After: this version*

## Behind it

A menu has both problems at once: it must draw Arabic correctly, and it must find it when you type. So this one brings together what we learned from [the terminal](/en/projects/st-arabic/) and what we wrote in [Yusr](/en/projects/yusr/).

It holds one small decision we are proud of: what matches your typing exactly comes first, and what is close to it comes after. A forgiving search should not bury what you typed with care. And what you pick comes out exactly as it was written, letter by letter, because other programs depend on it.

## What changed

1. The letters are joined and in order, «لا» is one letter shape, and the vowel marks are in place.
2. Searching treats أ إ آ ا as the same letter, and so with ة ه, ى ي, and the digits ٢٠٠٤ and 2004. It ignores vowel marks and stretching. Exact matches come first.
3. The cursor is on the correct side. In the vertical menu, the arrow keys follow the Arabic text.
4. What you pick is printed as it was written, with no change, so your programs work as they did.

## Installing

The easiest way is [Dabt](/en/projects/dabt/). It adds the menu beside the dmenu you have, under the name `dmenu-arabic`, with the Kawkab Mono font:

```sh
dabt add menu
```

The ready made build is on the [releases page](https://github.com/bilarabiya/dmenu-arabic/releases), for 64 bit Intel and AMD computers.

### Building from source

On Arch:

```sh
sudo pacman -S --needed base-devel git libxft libxinerama fribidi harfbuzz ttf-dejavu
git clone https://github.com/bilarabiya/dmenu-arabic
cd dmenu-arabic
make
ls | ./dmenu -l 10
```

To install it on the system, run `sudo make install`.

## The font

`arabicfonts` in `config.h` is a list of fonts, and the first one that has every letter of the word is used: [Kawkab Mono](https://github.com/aiaf/kawkab-mono), then DejaVu Sans Mono. `arabicscale` changes the size of Arabic next to your font, and the font is thickened when it is smaller than `arabicthicken` pixels.

## Known limits

1. The hamza under إ may be cut at its edge on the last line of the menu, because the lines are tight.
2. Hebrew is in the right order, but in whichever font the system picks.
