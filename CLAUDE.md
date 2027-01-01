# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Overview

Static HTML site template built with Grunt. Layout:

- `src/` — sources (Pug, Sass, JS, images, data). Edit only here.
- `dist/` — build output. Generated; `clean` deletes the whole folder on every `build`.
- Repo root — config only (`Gruntfile.js`, `package.json`, lint/prettier rc files).

## Commands

Run from the repo root:

```sh
npm install
npm run build      # grunt build: clean, pug, sass, copy, prettier, imagemin → dist/
npm run dev        # grunt: build + lint, then BrowserSync (serves dist/) + watch
npx grunt quick    # faster loop: pug, sass, copy:js, prettier, eslint, BrowserSync + watch
npm run lint       # validation + htmllint + csslint + eslint
npx grunt pug      # any single task: sass, eslint, compress, ...
```

- No tests.
- Sass is Dart Sass via `grunt-sass` + the `sass` npm package (no Ruby needed). Partials still use `@import`; the deprecation warning is silenced in the Gruntfile.
- `validation` uploads the built HTML to the online W3C validator. Run `npx grunt htmllint csslint eslint` to lint offline.
- `eslint` lints `src/js` and only reports (no auto-fix).
- `imagemin` needs the gifsicle/jpegtran/optipng binaries; npm may block their postinstall scripts (`npm approve-scripts`). It is a no-op while there are no PNG/JPG/GIF files. SVGs go through `copy:svg`.
- `compress` zips `src/sass` to `compress/sass.zip` (gitignored).

## Architecture

- **Pug** (`src/pug/`): every `.pug` outside `_layouts/`, `_parts/`, `_mixins/` becomes `dist/<same path>.html`. Pages `extends` `_layouts/default.pug`, set `title`, `description`, `keywords`, `pageID` in `block vars`, and put content in `block container`.
  - `path` (relative link back to the dist root: `.` or `..`) is **computed by the Gruntfile** from each page's output location. Never set it in a page. Build URLs as `path + '/css/...'`.
  - `nav` (menu items) comes from `src/data/navigation.json`, passed in by the Gruntfile. Links there are root-relative (`/sample/tabs.html`) and get prefixed with `path`.
  - Page-specific CSS/JS: `block append styles` / `block append scripts` (see `sample/slick.pug`, which loads Slick from cdnjs). Scripts appended there load before `scripts.js`.
  - Mixins in `_mixins/_all.pug`: `lorem`, `breadcrumb`, `keyvisual`, `heading_primary/secondary`, `accordion`, `card`, `tabs` (needs a per-page unique `prefix` for ids), `modal`. The heading and keyvisual mixins print with `!=` (unescaped). Only pass trusted strings.
- **Sass** (`src/sass/`, indented syntax): only top-level `*.sass` files compile. `styles.sass` imports `_settings.sass` (fonts, colors, `$colors` map), then `base/`, `utilities/`, `animation/`, `parts/`, `content/`, `forms/`, `components/`. Loop over maps with `@each $name, $value in $map`. Fonts in `src/sass/fonts/` are copied to `dist/css/fonts/`.
- **JS** (`src/js/scripts.js`): one jQuery file with an `app` namespace; `app.init` calls each feature (tabs, modal, accordion, equal-height, slick, back-to-top, header/nav). Mobile breakpoint `spBreak = 767`. ESLint targets ES5 script mode.
- CDN libraries are loaded in the layout: Bootstrap 4.6 grid CSS, jQuery 3.7.1 and Google Fonts (Nunito). They are not installed through npm.

## Config notes

- `.gitignore` ignores `*.json` except `package.json` and `src/data/*.json` (so `package-lock.json` is not committed).
- `.htmllintrc` and `.csslintrc` are read by the Gruntfile. Known htmllint hits: SVG `viewBox` in `demo.pug` and the `mw_wp_form` classes in `form.pug`, which mirror the WordPress MW WP Form plugin markup on purpose.
