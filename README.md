# Hiztegi

A Basque reading app in the spirit of [lute-v3](https://github.com/LuteOrg/lute-v3),
with a reader experience similar to [readest](https://github.com/readest/readest):
per-word highlighting, click-to-lookup local dictionary, and declension detection for
Basque.

The application UI is in Spanish (the learner's language); only the book content is
Basque.

## Features

- Import books from `.txt`, `.md`, `.markdown`, `.html`, `.htm` and `.epub` files, or in bulk
  from `.zip` archives (each supported file becomes its own book; relative images inside the
  ZIP are preserved; unsupported entries are skipped with a summary).
- Read books paginated word by word, with **known** / **unknown** / **Open Data fallback**
  highlighting (green / yellow / orange), and inline images from Markdown, HTML and EPUB
  (external URLs, `data:` URIs, sibling files and embedded EPUB assets).
- Click a word to look it up; declined forms are matched back to their base form using
  the 14 Basque cases (`src/shared/declensions.ts`).
- Match generated verb forms (roots, future, habitual and completives) directly to their
  lemma, base form and explanation, including forms such as `etorriko`, `etortzen` and
  `zenekiela`.
- Words missing from the personal dictionary fall back to the bundled Basque → Spanish
  Open Data lexicon, with its definition shown in the tooltip.
- Add and edit dictionary entries (base form, status, translation, note) and mark words
  as known/unknown.
- Itzuli side panel (`componentIframePanel`) for external lookups.
- Library and dictionary views with progress tracking.
- Local-first storage in IndexedDB (`hiztegi-db`).
- Comic "Manga" theme with Day / Night / Nord themes and multiple accents.
- Storybook documentation and Web Test Runner tests for every page/component.

## Tech stack

- [TypeScript](https://www.typescriptlang.org/)
- [Lit](https://lit.dev/) web components
- [esbuild](https://esbuild.github.io/) (component bundles) and [Vite](https://vite.dev/)
  (application build)
- [Storybook](https://storybook.js.org/)
- [Web Test Runner](https://modern-web.dev/docs/test-runner/overview/) +
  [Playwright](https://playwright.dev/)

## Project structure

The interface is split into **Pages** (containers that own data access and navigation)
and **Components** (dumb, props + events). Every page/component lives in its own folder
under `src/components/` and follows the `page<Name>` / `component<Name>` naming
convention. Each folder contains the Lit class, `index.ts` (tag registration),
a Storybook story, a WTR test, a `package.json` and a `README.md`.

```text
hiztegi/
├── opendata/                  # Bundled lexicons and verb data (see "Data sources")
│   ├── esp-eu/                # Spanish → Basque (a.json … z.json + otros.json)
│   ├── eu-esp/                # Basque → Spanish (a.json … z.json + otros.json)
│   └── verbs/                 # Verb forms (a.json … z.json + index.json)
│       └── derived/           # Generated roots, futures, habituals and completives
├── exampleData/               # Sample books for manual testing
│   ├── html/
│   ├── md/
│   └── txt/
├── src/
│   ├── app.ts                 # Application entry: mounts <page-hiztegi-app>
│   ├── index.css
│   ├── components/
│   │   ├── pageHiztegiApp/    # Entry point and query-param router
│   │   ├── pageLibrary/       # Book library (import, delete, open)
│   │   ├── pageReading/       # Reader (chapters, progress, lookups)
│   │   ├── pageDictionary/    # Dictionary management
│   │   ├── componentNavBar/
│   │   ├── componentImportFile/
│   │   ├── componentLibraryBookCard/
│   │   ├── componentTextReader/
│   │   ├── componentWordTooltip/
│   │   ├── componentDictionaryEntryRow/
│   │   ├── componentDictionaryForm/
│   │   └── componentIframePanel/   # Itzuli side panel
│   └── shared/
│       ├── api.decorator.ts   # @api decorator for mockable page data access
│       ├── bookStore.ts       # Book/chapter/progress CRUD
│       ├── dictionaryStore.ts # Dictionary entry CRUD and lookup
│       ├── openDataStore.ts   # Open Data index + lazy definition lookup
│       ├── verbStore.ts       # Verb index + lazy analysis/derivation lookup
│       ├── declensions.ts     # Basque case table + suffix detection
│       ├── page.ts            # Base Page class and navigation helpers
│       ├── storage.ts         # Promisified IndexedDB wrapper
│       ├── tokenizer.ts       # Lossless word/space/punct tokenizer
│       ├── styles.ts          # Design tokens and shared component styles
│       ├── styles/global.css
│       ├── types.ts
│       └── parsers/           # txt, markdown, html and epub implemented
│                              # (pdf is still a stub)
├── scripts/
│   ├── release.js             # Full release: gh-pages, APK and GitHub Releases
│   ├── apk-release.js         # Syncs Capacitor and builds/versions the Android APK
│   ├── generate-opendata-index.mjs # Builds the compact Open Data word index
│   ├── generate-derived-verbs.mjs  # Builds generated verb roots, futures and completives
│   ├── verbMorphology.mjs          # High-confidence Basque verb derivation rules
│   ├── parse-verb-pdf.mjs          # Builds auxiliary verb data from the Euskaltzaindia PDF
│   ├── import-trinko-verbs.mjs     # Builds trinko verb data from EHU SEG and TFE
│   └── copy-opendata.mjs           # Copies runtime lexicons into app builds
├── android/                   # Capacitor Android project
├── capacitor.config.ts        # Capacitor config (webDir: gh-pages)
├── gh-pages/                  # Self-contained web build served by GitHub Pages
├── releases/                  # Built APKs (Hiztegi-release_<version>.apk)
├── .docs/                     # AGENTS.md, PLAN.md, TODO.md, declinations.html
├── esbuild.js                 # Builds every component bundle into dist/
├── vite.config.mts            # App build (dist-app/)
├── wtr.config.mjs             # Web Test Runner configuration
└── package.json
```

### Routing

Routing is query-param based so it works on GitHub Pages, Vite and Storybook without
server rewrites:

- `?page=library` (default/home)
- `?page=dictionary`
- `?page=reading&bookId=<id>`

Only `pageHiztegiApp` writes the URL; every other page/component dispatches a
`page-navigation` (or `nav-bar-navigation`) event.

## Data sources and attribution

### Bundled Basque–Spanish lexicons (`opendata/`)

The offline lexicons in `opendata/` come from the **Bilingual lexicons of the Basque
Government's automatic translator** dataset published on Open Data Euskadi. They are
provided in two directions:

- `opendata/esp-eu/` — Spanish → Basque (27 files, 68,033 entries)
- `opendata/eu-esp/` — Basque → Spanish (27 files, 67,508 entries)

Each directory is split by initial letter (`a.json` … `z.json`, plus `otros.json` for
entries that do not start with a–z). Files are JSON arrays of strings in the original
TBX field order:

```text
source term :_: target term :_: part of speech :_: [domain; ...]

"traductor :_: itzultzaile :_: noun :_: [General Vocabulary]"
```

The source TBX files were converted to this JSON layout without changing the entries.

At runtime the app deploys `opendata/eu-esp/` and `opendata/verbs/`. It first loads
`opendata/eu-esp/index.json` (a compact, de-duplicated list of source words) and the
union of `opendata/verbs/index.json` plus `opendata/verbs/derived/index.json` to decide
which words get an Open Data or verb highlight, then fetches the relevant letter file
only when a definition is requested.

Verb derivations are generated in `opendata/verbs/derived/` from the single-word verbs
in the Basque → Spanish lexicon and the finite forms in `opendata/verbs/`:

```bash
npm run opendata:verbs
npm run test:scripts
```

The generator is intentionally conservative. It covers future `-ko/-go`, habitual
`-tzen/-ten`, high-confidence roots and completives `-la`/`-enik`; `-en` completives are
annotated on existing finite `-n` forms. Uncertain forms are skipped, and roots that
collide with ordinary Open Data words are not generated. Regenerate the lexicon index
after updating the lexicons:

```bash
npm run opendata:index
```

> **Attribution required.** The lexicons are published by the **Basque Government /
> Eusko Jaurlaritza** (Cultura y Política Lingüística) under the **Creative Commons
> Attribution (CC BY 4.0)** license.
>
> - Dataset: *Léxicos bilingües del traductor automático del Gobierno Vasco*
>   (*Eusko Jaurlaritzaren itzultzaile automatikoaren lexiko elebidunak*)
> - Publisher: Eusko Jaurlaritza / Gobierno Vasco
> - Source: <https://opendata.euskadi.eus/catalogo/-/lexicos-bilingues-del-traductor-automatico-del-gobierno-vasco/>
> - Downloaded files:
>   - Spanish → Basque: <https://opendata.euskadi.eus/contenidos/ds_recursos_linguisticos/itzultzaile_automatikoa_lexiko/opendata/es-eu.tbx>
>   - Basque → Spanish: <https://opendata.euskadi.eus/contenidos/ds_recursos_linguisticos/itzultzaile_automatikoa_lexiko/opendata/eu-es.tbx>
> - Dataset last updated: 2016-05-16
> - License: [Creative Commons Attribution 4.0](https://creativecommons.org/licenses/by/4.0/)

The CC BY attribution applies to the dictionary data under `opendata/`. The application
source code is distributed under the project's own license (ISC, see `package.json`).

### Sample books

`exampleData/` contains sample Basque texts in `txt`, `md` and `html` format for manual
testing of the import and reading flows.

## Getting started

Install dependencies and run Storybook:

```bash
npm install
npm start
```

Run the application in development mode with Vite:

```bash
npm run dev
```

## Testing

Tests run with [Web Test Runner](https://modern-web.dev/docs/test-runner/overview/)
through Playwright (Chromium + Firefox), with coverage thresholds enforced.

Component and page tests use `createComponent` + `accessibilityCheck` from
`src/shared/test-helper.ts`; page APIs and URL-changing helpers are mocked so tests do
not touch the real network or `window.location`.

```bash
npm test          # run once with coverage
npm run test:watch
```

## Build the components

```bash
npm run build
```

The build writes every component bundle (ES module + IIFE, with TypeScript declaration
files) and the web components polyfills into `dist/`. The entry-point bundle is also
copied to `gh-pages/pageHiztegiApp.js`, together with the runtime `opendata/eu-esp/`
lexicon and `opendata/verbs/` data.

The full application can be built with Vite:

```bash
npm run build:app
```

Output goes to `dist-app/`, including `dist-app/opendata/eu-esp/` and
`dist-app/opendata/verbs/` (with generated data in
`dist-app/opendata/verbs/derived/`).

## Publish component to NPM

Each component folder contains its own `README.md` and `package.json`, so it can be
published to the NPM registry independently. Adjust the `package.json` of the component
you want to publish.

## Publish storybook

```bash
npm run build-storybook
```

## Deploy (GitHub Pages + Android APK)

`gh-pages/` is the self-contained web version of the app. Running `npm run release`
verifies that the local `main` is clean and up to date with `origin/main`, then:

1. Builds the project and publishes `./gh-pages` to the `gh-pages` branch.
2. Syncs Capacitor, sets `versionName`/`versionCode` in `android/app/build.gradle` from
   the root `package.json` version, builds the debug APK with `./gradlew assembleDebug`,
   and copies it to `releases/Hiztegi-release_<version>.apk`.
3. Creates or updates the `v<version>` GitHub Release with **all** `.apk` files in
   `releases/` (using release notes from `CHANGELOG.md` when available).

Requirements: Android SDK (`ANDROID_HOME` or `~/Android/Sdk`), JDK 21+ (searched in
`JAVA_21_HOME`, `~/.local/jdk-21`, `JAVA_HOME` and `PATH`), and the GitHub CLI
authenticated (`gh auth login`). Commit the generated APK in `releases/` after
releasing so `main` stays clean for the next release.

Android launcher icons (including adaptive and splash icons) are generated from
`src/assets/hiztegi-icon.jpeg` via `npm run icons:android` and stored in
`android/app/src/main/res`; they only need to be regenerated if the source icon changes.

To build only the APK without publishing: `npm run build:apk`.

See `.docs/PLAN.md` for the implementation plan and milestones, and `.docs/AGENTS.md`
for the project conventions.
