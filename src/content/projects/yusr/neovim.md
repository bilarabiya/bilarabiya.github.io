---
kind: part
name: Neovim
line: ابحث بالعربية داخل المحرر كما اعتدت
order: 12
---

## التثبيت

أسهل طريق هو [ضبط](/projects/dabt/)، ويضيف معها أمر الطرفية:

```sh
dabt add search
```

ومع lazy.nvim أضف هذا السطر، ولا تحتاج الإضافة إلى بناء شيء:

```lua
{ "bilarabiya/yusr", lazy = false }
```

## الاستعمال

ابحث بـ `/` أو `?` كعادتك، فيجد `احمد` كلمة «أَحْمَد». وتعمل `n` و `N` والتلوين و `:%s//` كما هي، ولا يتغير البحث باللاتينية.

`:Yusr strict` للمطابقة الدقيقة، و `:Yusr off` لإيقافها، و `:Yusr forgiving` للعودة.

## مع Telescope

`:Telescope yusr` يبحث في ملفات المشروع كلها، ويحتاج إلى [الأمر yusr](/projects/yusr/terminal/). و `:Telescope yusr files` يفتح الملفات بأسمائها كيفما كُتبت. وكلاهما يحتاج إلى Neovim 0.11 أو أحدث.

```lua
vim.keymap.set("n", "<leader>/", "<cmd>Telescope yusr<cr>")
vim.keymap.set("n", "<C-p>", "<cmd>Telescope yusr files<cr>")
```

## حدود معروفة

1. تطفئ الإضافة الخيار `arabicshape`، لأن Neovim يخلط معه بين «سلام» و«سلم» في البحث. فإن كانت طرفيتك لا تصل الحروف بنفسها فستظهر منفصلة، و [st-arabic](/projects/st-arabic/) تصلها.
2. لا تشمل الإضافة الأمر `:s/كلمة/` المكتوب مباشرة، فابحث أولا ثم استعمل `:%s//`.
