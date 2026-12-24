---
name: Neovim
title: Yusr in Neovim
line: Search in Arabic inside the editor, the way you already do
---

## Installing

The easiest way is [Dabt](/en/projects/dabt/). It adds the terminal command too:

```sh
dabt add search
```

With lazy.nvim, add this line. The plugin does not need to build anything:

```lua
{ "bilarabiya/yusr", lazy = false }
```

It needs Neovim 0.9 or later.

## Using it

Search with `/` or `?` as usual, and `احمد` finds «أَحْمَد». `n`, `N`, highlighting and `:%s//` work as they did, and searching in Latin letters does not change.

`:Yusr strict` matches exactly, `:Yusr off` turns it off, and `:Yusr forgiving` brings it back.

## With Telescope

`:Telescope yusr` searches all the files of a project, and needs [the yusr command](/en/projects/yusr/terminal/). `:Telescope yusr files` opens files by name, however the name was written. Both need Neovim 0.11 or later.

```lua
vim.keymap.set("n", "<leader>/", "<cmd>Telescope yusr<cr>")
vim.keymap.set("n", "<C-p>", "<cmd>Telescope yusr files<cr>")
```

## Known limits

1. The plugin turns off the option `arabicshape`, because with it Neovim confuses «سلام» with «سلم» when searching. If your terminal does not join the letters itself, they will look separate. [st-arabic](/en/projects/st-arabic/) joins them.
2. The plugin does not cover `:s/word/` typed directly. Search first, then use `:%s//`.
