# The Bilarabiya website

**Why:** any Arabic user who opens it should feel that their language matters. It says what Bilarabiya is and what it believes, documents the projects and the research behind them, and gives everyone a way to take part.

**Must be:** calm, well designed, Arabic first, honest about limits, good on phones, in light and dark.

**Not:** a list of features, a page full of jargon, tracking, cookies.

## Pages

1. Home: the word, a field where you type your name and see it broken and correct, where Arabic breaks, what we built, how to tell us.
2. الفكرة: why it exists and the principles behind the work.
3. المشاريع: every project by category, starting from the problem it solves. Each has its own page: a picture, the story behind it, what changed, how to install it, its limits. Larger projects get a page for each part.
4. الأبحاث: articles on what we found, then the open questions.
5. المرجع: the rules of correct Arabic, three pages for each topic (the rules, how to apply them, what programs do today), taken from the `arabic-reference` project.
6. شارك: ways to take part for everyone, a form that prepares an issue on GitHub, then how to start with code.

## Look

Ink and gold from the front page of the organization. Aref Ruqaa for names and titles, Noto Naskh Arabic for reading, Kawkab Mono for code. One ornament: the line with the eight pointed star. The logo is the letter ب inside the star, with a small star as its dot (`src/components/Logo.astro`, `public/logo.svg`). Movement: the line opens when a page loads, the light and dark themes fade into each other, and nothing else moves by itself except the recordings. Red marks broken text only. Every page opens with a dark cover holding the header, the title and the star and cross lattice, in both themes. The rest of the page is light or dark. On phones the links open in a panel from the side. Each project has a short silent recording of the real program in `public/clips`, 1000 by 560, with its last frame as the still picture. It plays only while visible, can be paused, and stays still for readers who ask for less motion. Before and after pictures of the same size become one picture with a slider.

## The form

It sends nothing itself. It opens a new issue with the text filled in, so the writer reviews it and sends it from their own account. Links can choose the subject: `/contribute/?project=yusr&kind=problem`. The kinds are `problem`, `idea` and `result`.

## Adding to it

A project: `src/content/projects/NAME/index.md` with the same fields as the others, and a recording with the name given in `clip`. New categories go in `src/categories.ts`.
An article: `src/content/research/NAME.md`. List it in the `research` field of its projects.

The rules page is for looking things up: a searchable side list that marks where the reader is (a panel from the side on phones), a chart of the letters that count as equal, and for each rule its letters with their codes, its reason, its sources, its test cases and a link to copy. It works without scripts, and prints. The same pages are in English under `/en/reference/search/`. The rest of the website stays Arabic.

A new version of the reference: `scripts/reference.sh ../arabic-reference` copies its rules, cases, results and text to `src/reference`. Never edit them here. `src/reference/explain.js` says which rules make two words equal, and is tested with the same cases.

## Decided while building, open to change

Arabic only for now. Light or dark follows the system until the reader chooses with the button. Hosted on GitHub Pages. Atlal stays on its own site.
