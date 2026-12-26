---
kind: part
name: المتصفح
line: شريط بحث صغير لأي صفحة عربية
order: 14
---

إضافة لكروم وفايرفوكس تفتح شريط بحث صغيرا في الصفحة، بزرها أو بالاختصار `Alt+Shift+F`.

لا ترى الإضافة صفحة إلا حين تفتح الشريط فيها، ولا تحفظ شيئا ولا ترسل شيئا.

## التثبيت

لم تُنشر في متاجر الإضافات بعد. لبنائها تحتاج إلى Node و pnpm وهدف `wasm32-unknown-unknown` للغة Rust:

```sh
git clone https://github.com/bilarabiya/yusr
cd yusr/extension
pnpm install
pnpm build
```

في كروم افتح `chrome://extensions` وفعّل وضع المطور ثم حمّل المجلد `extension/dist`.

وفي فايرفوكس افتح `about:debugging#/runtime/this-firefox` واختر الملف `extension/dist/manifest.json`، ويبقى حتى تغلق المتصفح.

## حدود معروفة

لا تبحث الإضافة في الإطارات داخل الصفحة ولا ملفات PDF ولا حقول الكتابة.
