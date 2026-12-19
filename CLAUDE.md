# CLAUDE.md

**Always respond to the user in Brazilian Portuguese (pt-BR)**, regardless of the language of the conversation, an issue/PR or any file being discussed.

Shared GrandArchives rules (layout, i18n core, how a page works, adding a language) live in the org-level `../CLAUDE.md` and the `add-language` skill.

## What this repo is

Static site published on GitHub Pages at `https://grand-archives.github.io/stephen-king/`: an interactive guide to the connections of Stephen King's multiverse.

`site/i18n/<code>/data.js` holds books, sources, profiles and regions. There are no images in this site (the Tower and the icons are inline SVG in `app.js`).

- Non-text presentation config (colors, map geometry, layout constants) stays in `app.js` / CSS. Anything that is content (ids, years, relations between entries, source links) lives in `data.js`.
- Book/profile/region ids and the URL hash prefixes (`#livro-<id>`, `#fio-<id>`) are language-independent on purpose, so a link survives a language switch.
- Locale-sensitive code covers `localeCompare`, `Intl.*` and case folding.
- In `en`, book titles and characters, places and concepts use King's original English names, so `title` equals `originalTitle` (the page then shows the original title only once); Brazilian-edition notes in `remark` are dropped. Links to Brazilian publisher pages keep their URLs and say "(Brazilian edition)" in the label.

## Rules

- The credits (sources, CC BY-SA attribution of Wikipedia and Stephen King Wiki) are mandatory in every language.
- Footer copyright reads `© 2026 GrandArchives.`
- Branch `master`.
- Never add AI-attribution trailers (`Co-Authored-By`, `Claude-Session`, "Generated with ...") to commits or PR descriptions.
