# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Overview

Static site template: Pug + Sass (indented syntax) + vanilla ES modules, built with Grunt. The demo content is a landing page for an invoicing app branded "DatVT" (clients, quotes and figures are fictional) (`index`), plus a page that shows each component (`components`).

- `src/`: sources. Edit only here.
- `dist/`: build output (gitignored). `clean` wipes it on every build.
- Repo root: config only (`Gruntfile.js`, `package.json`, `eslint.config.mjs`, `stylelint.config.mjs`, `.htmlvalidate.json`).

## Commands

```sh
npm install
npm run dev     # grunt: build, then BrowserSync on http://localhost:3000 with watch
npm run build   # grunt build: clean, pug, sass, copy → dist/
npm run lint    # build, then eslint (src/js, Gruntfile) + stylelint (dist/css) + html-validate (dist/**/*.html)
npx grunt pug   # run one task: sass, copy, ...
```

No tests. Node >= 22.

## Architecture

- **Pug** (`src/pug/`): each `.pug` outside a `_folder/` becomes `dist/<path>.html`.
  - Pages `extends _layouts/default`, set `title`, `description`, `pageID` in `block vars`, and put content in `block content`. Extra head tags go in `block styles` / `block scripts`.
  - The Gruntfile passes two locals to every page: `path` (relative link back to `dist/`, computed from the output location; never set it by hand) and `nav` (from `src/data/navigation.json`). In the nav data, `#hash` links target sections of the home page and are rewritten to `./#hash` on other pages.
  - The layout includes `_mixins/_all.pug` **after** `doctype html`. If it came first, Pug would render XHTML (`required="required"`, `<input/>`) and html-validate would fail.
  - Mixins: `icon`, `wordmark`, `tab-list`/`tab-panel`, `accordion`, `dialog`, `carousel`/`quote`, `invoice`, `plan`, `field`. Each has a partial in `src/sass/components/`.
  - `_parts/`: `header` (also defines the `nav-links` mixin that the footer uses), `footer`, `signup` (the shared `<dialog id="signup">` that every `data-dialog="signup"` button opens).
- **Sass** (`src/sass/`): `styles.sass` is the only entry and uses the module system (`@use`, no `@import`).
  - Design tokens are CSS custom properties in `base/_tokens.sass`. Colours use `light-dark()`, so dark mode follows the OS with no extra CSS.
  - Use media range syntax (`@media (width >= 56em)`), logical properties and CSS nesting through Sass.
  - The `.invoice` and `.cta` blocks force `color-scheme: light`.
  - Folders: `base/`, `layout/`, `components/`, `pages/`.
  - Dart Sass rewrites colour functions it can parse (e.g. `rgb(… / 55%)` becomes `rgba()`, which stylelint rejects). Put such values in a custom property in `_tokens.sass`.
- **JS** (`src/js/`): `main.js` is loaded as `type="module"` and imports one module per feature from `modules/` (nav, tabs, dialog, carousel, demo-form). Each module finds its own markup through a `data-*` hook and does nothing if the markup is absent. No build step and no jQuery.
  - The layout swaps `html.no-js` to `.js` with an inline script. Styles scoped to `.no-js` keep tabs, the carousel and the nav usable without JS.
  - Native elements carry most of the behaviour: `<dialog>` + `showModal()`, `<details name>` for exclusive accordions, CSS scroll-snap for the carousel, `:user-invalid` for form errors.
  - `form[data-demo-form]` is demo-only. It has no backend, so on submit it shows the `.form-success` element that follows the form.
- **Assets**: `src/img/icons.svg` is an SVG sprite used through `+icon(name)`, next to `favicon.svg`. `copy` copies `js/`, `img/` and `fonts/` into `dist/` unchanged. Google Fonts (Schibsted Grotesk) loads from the CDN.

## Lint notes

- stylelint lints the compiled CSS in `dist/` because it cannot parse indented `.sass`. Whitespace and quote rules, plus `no-descending-specificity`, are turned off in `stylelint.config.mjs`.
- `eslint.config.mjs` uses flat config: browser ES modules for `src/js`, CommonJS/Node for `Gruntfile.js`.
