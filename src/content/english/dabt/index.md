---
title: Dabt, Arabic on Linux in one command
line: One command that sets up Arabic on Linux and adds what is missing
works: Ubuntu, Debian, Fedora and Arch, with Python 3.9 or later
license: MIT
alt: A terminal shows Arabic backwards, so Dabt opens its report in the browser and adds a terminal that shows it joined and in order
---

Most Linux programs can show Arabic, but the settings around them are left to chance: an odd font while you have a better one, file names shown as numbers, and no spell checker. Dabt (ضبط, "setting right") finds what needs repair, says it plainly, and repairs it if you agree. Then it adds what is missing, with one command.

## The difference

### A terminal that cannot show Arabic

The letters are cut apart and backwards, as in the recording above. Dabt first asks whether they look right. If not, it writes in English and opens the report in Arabic in your browser, then offers to add a terminal that shows Arabic.

It does not change your terminal. It puts [st-arabic](/en/projects/st-arabic/) beside it, in the applications menu. You can add it at any time with `dabt add terminal`.

### File names shown as numbers

`dabt fix` repairs them along with the fonts, and asks before every change.

<div class="clip"><div><video src="/clips/dabt-fix.mp4" poster="/clips/dabt-fix.webp" width="1000" height="560" muted loop playsinline preload="none" aria-label="Arabic file names shown as numbers, then as they are after dabt fix"></video></div><button type="button" aria-label="Play or pause" hidden><svg class="stop" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 5h3.500v14H7zM13.500 5H17v14h-3.500z"></path></svg><svg class="play" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z"></path></svg></button></div>

### Crowded letters in the terminal

On Fedora, GNOME's terminal joins and orders Arabic, but its Arabic font is not fixed width, so letters crowd and run over each other. `dabt fix` downloads a font that suits it and sets it up, without the administrator password.

![The letters of الناس and وقف crowded in GNOME's terminal](../../../assets/dabt-font-before.png)

*Before: the س in الناس and the ق in وقف sit on top of their neighbours*

![The same lines with every letter in its place](../../../assets/dabt-font-after.png)

*After: every letter is in its place with its mark, and English is as it was*

When Fedora itself is in Arabic the problem is wider: it uses this font for all fixed width text, even English code, so the columns do not line up. `dabt fix` repairs that too.

### No spell checking

These two sentences have three mistakes, and LibreOffice sees none of them. After `dabt add spelling sentence`, each has a red line under it.

On an English system, LibreOffice takes Arabic text for Hindi, so it does not check it even when it has the dictionary. Dabt corrects this when it adds the spelling, and a language you chose yourself stays.

![Three Arabic mistakes in LibreOffice with nothing under them](../../../assets/dabt-spelling-before.png)

*Before: nothing appears*

![The same three mistakes, each with a red line under it](../../../assets/dabt-spelling-after.png)

*After: Imla found the two in the first line, and Siyaq found علي in the second*

### Broken text from a PDF file

The words come out in pieces that no search can find. After `dabt add pdf`, the text comes out whole.

<div class="clip"><div><video src="/clips/dabt-pdf.mp4" poster="/clips/dabt-pdf.webp" width="1000" height="560" muted loop playsinline preload="none" aria-label="Text from a PDF in pieces, then whole after adding Naskh"></video></div><button type="button" aria-label="Play or pause" hidden><svg class="stop" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 5h3.500v14H7zM13.500 5H17v14h-3.500z"></path></svg><svg class="play" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z"></path></svg></button></div>

## Behind it

Arabic breaks in many places, and each place needs its own repair. No single fix can reach every program on your computer, but everything we made can have one door. Before, you had to find our projects, read a page for each, and install every one in a different way. Now one command asks what you want.

What matters most is what it does not do. It changes nothing before asking, never puts a file in place of yours, never asks for the administrator password, and takes its own change back if English looks different.

## Installing

Start with the line for your system. It installs [pipx](https://pipx.pypa.io), which downloads and updates Dabt.

Ubuntu and Debian:

```sh
sudo apt install pipx git
```

Fedora:

```sh
sudo dnf install pipx git
```

Arch:

```sh
sudo pacman -S python-pipx git
```

Then, on any system:

```sh
pipx ensurepath
pipx install git+https://github.com/bilarabiya/dabt
```

Open a new terminal window and type `dabt --en`.

Or try it without installing:

```sh
git clone https://github.com/bilarabiya/dabt
cd dabt
python3 -m dabt
```

It writes in Arabic. Add `--en` to any command for English.

## Using it

1. `dabt` checks and changes nothing. The first time, it asks whether your terminal shows Arabic correctly and remembers the answer. `dabt --ask` asks again.
2. `dabt fix` repairs, and asks before every change.
3. `dabt add` shows what can be added, and asks about each one.
4. `dabt remove` takes away what you added, and `dabt update` brings newer versions, of Dabt itself too.
5. `dabt undo` puts everything back as it was.

## What it checks

1. **Fonts**: which font really draws Arabic in normal, reading and fixed width text. If you have no fixed width font with Arabic, it offers to download DejaVu Sans Mono (about 6 MB).
2. **git**: whether Arabic file names appear as they are.
3. **Keyboard**: whether it has Arabic, and whether the لا key types two letters. It only tells you.
4. **Terminal**: whether it joins and orders the letters. If not, it offers one that does.

## What it adds

1. **[Imla](/en/projects/imla/)**, with `dabt add spelling`: Arabic spelling in LibreOffice, Firefox, KDE and GNOME programs, Vim and Neovim. It tells you where to turn checking on in GNOME Text Editor and Kate.
2. **[Siyaq](/en/projects/siyaq/)**, with `dabt add sentence`: real words in the wrong place, in LibreOffice.
3. **[Qiyas](/en/projects/qiyas/)**, with `dabt add word`: fonts that show Arabic Word files at their size in LibreOffice and ONLYOFFICE, in place of the ones Linux lacks.
4. **[Naskh](/en/projects/naskh/)**, with `dabt add pdf`: correct Arabic text from PDF files.
5. **[Kashf](/en/projects/kashf/)**, with `dabt add scan`: makes scanned Arabic books searchable.
6. **[Reader](/en/projects/poppler-arabic/)**, with `dabt add reader`: makes Papers, the GNOME reader, Okular, the KDE reader, and zathura find Arabic words in PDF files and copy them correctly. For Arch, Fedora, Debian 13 and Ubuntu 24.04.
7. **[Terminal](/en/projects/st-arabic/)**, with `dabt add terminal`: a terminal that shows Arabic joined and in order, with the Kawkab Mono font if you do not have it. For 64 bit Intel and AMD computers, on systems released since about 2022.
8. **[Yusr](/en/projects/yusr/terminal/)**, with `dabt add search`: finds words in your files and their names however they were written, with the Neovim plugin if you have version 0.9 or later.
9. **[Menu](/en/projects/dmenu-arabic/)**, with `dabt add menu`: a dmenu that reads and finds Arabic.
10. **[Qatf](/en/projects/qatf/)**, with `dabt add fzf`: an fzf that finds Arabic lines however they were written.

Dabt offers the reader, the menu and Qatf only to people who use Papers, Okular or zathura, dmenu, and fzf. The menu and Qatf go beside what you have, not in its place. Naskh, Kashf, the reader, Yusr, the menu and Qatf are for 64 bit Intel and AMD computers.

Dabt connects to the internet only when you add or update something or agree to download a font, sends nothing about you, and refuses any file that does not match its known checksum.

## Known limits

1. Programs that draw Arabic by themselves need a repair of their own, which Dabt does not do.
2. It adds nothing to LibreOffice or Firefox installed from Flatpak or Snap.
3. Firefox sees the dictionary after you log out and in.
4. On systems other than Ubuntu, Debian, Fedora and Arch the check works, but it does not know the commands that install what is missing.
5. A font rule of your own may win over its rule. It then shows you your file and leaves it as it is.
6. It cannot see the keyboard on some Wayland desktops.
7. On Fedora, the added terminal leaves an empty space for colour emoji.
8. A version older than 0.6 does not know that it is old. Update it once with `pipx upgrade dabt`.
9. If your system has its own Arabic dictionary, Kate and other KDE programs prefer it to Imla, and it is older. LibreOffice, Firefox and GNOME Text Editor use Imla.

## Add a check

Each check is a small file in `dabt/checks`, and each addition is a file in `dabt/parts`. If you know a setting that repairs Arabic and few people know it, it belongs here.
