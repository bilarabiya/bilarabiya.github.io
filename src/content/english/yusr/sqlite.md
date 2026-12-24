---
name: SQLite
title: Yusr in SQLite
line: Full Arabic search inside your database
---

## Installing

```sh
git clone https://github.com/bilarabiya/yusr
cd yusr
cargo build --release -p yusr-sqlite
sqlite3 notes.db
```

## Using it

```sql
.load ./target/release/libyusr
CREATE VIRTUAL TABLE notes USING fts5(body, tokenize = 'yusr');
INSERT INTO notes VALUES ('ذهب أَحْمَد إلى المكتبة');
SELECT highlight(notes, 0, '[', ']') FROM notes WHERE notes MATCH 'احمد';
```

For exact matching, write `tokenize = 'yusr strict'`. For ordinary columns, use the function `yusr_normalize(text)` in comparisons and indexes.

Load the extension in every connection that uses the table. Otherwise SQLite will not know the tokenizer.

## A table you already have

The tokenizer of a table cannot change after the table is made, so make a new one and move the text into it:

```sql
CREATE VIRTUAL TABLE notes_new USING fts5(body, tokenize = 'yusr');
INSERT INTO notes_new (rowid, body) SELECT rowid, body FROM notes;
```

## ال and attached letters

Searching for `مكتبة` (library) also finds «المكتبة» (the library), «بالمكتبة» (in the library) and «للمكتبة» (for the library), and the other way round. Letters that belong to the word itself are not split off, so `طاقة` (energy) does not find «بطاقة» (card).

## Known limits

The single letters و ف ب ك ل are split only from common short words. So `مصر` (Egypt) finds «بمصر» (in Egypt), but this does not work for every word of three letters. If you find a word that was split wrongly, [send it to us](https://github.com/bilarabiya/yusr/issues).
