---
kind: part
name: SQLite
line: بحث عربي كامل داخل قاعدة بياناتك
order: 13
---

## التثبيت

```sh
git clone https://github.com/bilarabiya/yusr
cd yusr
cargo build --release -p yusr-sqlite
sqlite3 notes.db
```

## الاستعمال

```sql
.load ./target/release/libyusr
CREATE VIRTUAL TABLE notes USING fts5(body, tokenize = 'yusr');
INSERT INTO notes VALUES ('ذهب أَحْمَد إلى المكتبة');
SELECT highlight(notes, 0, '[', ']') FROM notes WHERE notes MATCH 'احمد';
```

للمطابقة الدقيقة اكتب `tokenize = 'yusr strict'`. وللأعمدة العادية استعمل الدالة `yusr_normalize(text)` في المقارنة والفهارس.

حمّل الإضافة في كل اتصال يستعمل الجدول، وإلا فلن يعرف SQLite المحلل.

## جدول موجود من قبل

لا يتغير محلل الجدول بعد إنشائه، فأنشئ جدولا جديدا وانقل إليه النص:

```sql
CREATE VIRTUAL TABLE notes_new USING fts5(body, tokenize = 'yusr');
INSERT INTO notes_new (rowid, body) SELECT rowid, body FROM notes;
```

## ال والحروف المتصلة

يجد البحث عن `مكتبة` الكلمات «المكتبة» و«بالمكتبة» و«للمكتبة» أيضا، والعكس صحيح. ولا تُفصل الحروف التي هي من أصل الكلمة، فلا يجد `طاقة` كلمة «بطاقة».

## حدود معروفة

تُفصل الحروف المفردة و ف ب ك ل عن الكلمات القصيرة الشائعة فقط، فيجد `مصر` كلمة «بمصر»، ولا يجد كل كلمة من ثلاثة أحرف. وإن وجدت كلمة فُصلت خطأ [فأرسلها إلينا](/contribute/?project=yusr&kind=problem).
