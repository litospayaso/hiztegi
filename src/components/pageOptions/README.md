# page-options

Options page for user preferences.

- Theme: day (claro), night (oscuro), amoled, nord.
- Word highlight customization per category (`known`, `unknown`, `opendata`, `verb`): color (8-color palette + theme default + none) and bold/italic/underline.
- Font: base family (no external deps) and base size in px.

Settings are persisted in `localStorage` (`hiztegi-settings`) and applied as `data-theme` / `--hzt-app-*` CSS variables on `document.documentElement` via `src/shared/settings.ts`.
