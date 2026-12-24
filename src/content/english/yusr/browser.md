---
name: Browser
title: Yusr in the browser
line: A small search bar for any Arabic page
---

An extension for Chrome and Firefox that opens a small search bar in the page, with its button or with `Alt+Shift+F`.

The extension sees a page only when you open the bar in it. It saves nothing and sends nothing.

## Installing

It is not in the extension stores yet. To build it you need Node, pnpm and the `wasm32-unknown-unknown` target for Rust:

```sh
git clone https://github.com/bilarabiya/yusr
cd yusr/extension
pnpm install
pnpm build
```

In Chrome, open `chrome://extensions`, turn on developer mode, and load the folder `extension/dist`.

In Firefox, open `about:debugging#/runtime/this-firefox` and choose the file `extension/dist/manifest.json`. It stays until you close the browser.

## Known limits

The extension does not search in frames inside the page, in PDF files, or in text fields.
