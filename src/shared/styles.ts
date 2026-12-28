import { css } from 'lit';

/**
 * Shared Manga-skin design system (single source of truth).
 *
 * Exports a `styles` object where every entry is an individual `CSSResult`.
 * Components import ONLY the pieces they use — a component with a button and a
 * card imports `buttonStyle` and `cardStyle`; one that only renders text skips
 * them — so unused styles never ship in the bundle.
 *
 * Base (import these in every component):
 *  - `hostStyle`  — base `:host` typography (font, size, line-height, ink color)
 *  - `designTokens` — typography / shape / shadow / motion custom properties
 *  - `themeTokens` — palette custom properties + `:host([data-theme])` overrides
 *  - `accentTokens` — accent custom properties + `:host([data-accent])` overrides
 *
 * Element styles (import only what you use):
 *  - `headerStyle` — h1, h2, h3, .hzt-title
 *  - `cardStyle`   — .hzt-card
 *  - `buttonStyle` — .hzt-button and its modifiers
 *
 * Theme/accent palette values are DRIVER VARIABLES: the token rules resolve each
 * `--hzt-*` from a document-level `--hzt-app-*` variable (set by
 * src/shared/styles/global.css on <html>), falling back to the Day palette when
 * that sheet is absent (isolated bundles, stories, tests).
 *
 * `:root` cannot be used for theming here: inside a shadow root's adopted
 * stylesheet `:root` matches nothing (it only matches the document root
 * element), so document `data-theme`/`data-accent` never reached components.
 * Instead, per-host opt-in is supported via `:host([data-theme=...])` /
 * `:host([data-accent=...])`, which override the inherited drivers with
 * direct values.
 */

const designTokens = css`
  :host {
    /* Typography */
    --hzt-font-display: 'Anton', 'Arial Black', 'Noto Sans', system-ui, sans-serif;
    --hzt-font-body: var(--hzt-app-font-body, 'Noto Sans', system-ui, -apple-system, 'Segoe UI', Arial, sans-serif);
    --hzt-font-mono: 'JetBrains Mono', ui-monospace, 'SF Mono', Consolas, monospace;

    --hzt-size-display: var(--hzt-app-size-display, 28px);
    --hzt-size-title: var(--hzt-app-size-title, 22px);
    --hzt-size-stamp: 15px;
    --hzt-size-body: var(--hzt-app-size-body, 14px);
    --hzt-size-label: 12px;
    --hzt-size-mono: 12px;

    --hzt-line-display: 1;
    --hzt-line-title: 1.05;
    --hzt-line-stamp: 1;
    --hzt-line-body: 1.45;
    --hzt-line-label: 1.2;
    --hzt-line-mono: 1.4;

    --hzt-tracking-display: 0.02em;
    --hzt-tracking-title: 0.01em;
    --hzt-tracking-stamp: 0.06em;
    --hzt-tracking-label: 0.02em;

    /* Shapes (sharp corners, inked borders) */
    --hzt-corner: 0px;
    --hzt-corner-small: 0px;
    --hzt-border-panel: 3px;
    --hzt-border-button: 2.5px;
    --hzt-border-chip: 2px;
    --hzt-skew-stamp: -10deg;
    --hzt-badge-rotation: -8deg;

    /* Hard, zero-blur "printed ink" shadows */
    --hzt-shadow-card: 6px 6px 0 var(--hzt-shadow);
    --hzt-shadow-button: 4px 4px 0 var(--hzt-shadow);
    --hzt-shadow-modal: 14px 14px 0 var(--hzt-shadow);
    --hzt-press-translate: 4px;

    /* Motion */
    --hzt-motion-card: 240ms;
    --hzt-motion-press: 100ms;
    --hzt-ease: cubic-bezier(0.2, 0.8, 0.2, 1);
  }
`;

const themeTokens = css`
  :host {
    /* Comic palette — driven by the --hzt-app-* document variables, Day fallback */
    --hzt-paper: var(--hzt-app-paper, #f1eadc);
    --hzt-panel: var(--hzt-app-panel, #faf5ea);
    --hzt-well: var(--hzt-app-well, #e7dec9);
    --hzt-ink: var(--hzt-app-ink, #1b150d);
    --hzt-muted: var(--hzt-app-muted, #695f50);
    --hzt-shadow: var(--hzt-app-shadow, #1b150d);
    --hzt-error: var(--hzt-app-error, #b3261e);
    --hzt-on-error: var(--hzt-app-on-error, #ffffff);
    --hzt-mark: var(--hzt-app-mark, #ffd60a);
    --hzt-on-mark: var(--hzt-app-on-mark, #1b150d);
    --hzt-mark-known: var(--hzt-app-mark-known, transparent);
    --hzt-on-mark-known: var(--hzt-app-on-mark-known, var(--hzt-app-ink, #1b150d));
    --hzt-opendata: var(--hzt-app-opendata, #f28c28);
    --hzt-on-opendata: var(--hzt-app-on-opendata, #1b150d);
    --hzt-verb: var(--hzt-app-verb, #1f6f66);
    --hzt-on-verb: var(--hzt-app-on-verb, #ffffff);
    --hzt-swatch-theme-mark: var(--hzt-app-theme-mark, #ffd60a);
    --hzt-swatch-theme-opendata: var(--hzt-app-theme-opendata, #f28c28);
    --hzt-grid-opacity: var(--hzt-app-grid-opacity, 0.05);
    --hzt-screentone-opacity: var(--hzt-app-screentone-opacity, 0.16);

    /* Highlight style drivers (overridable by settings) */
    --hzt-mark-shadow: var(--hzt-app-mark-shadow, 2px 2px 0 var(--hzt-shadow));
    --hzt-mark-known-shadow: var(--hzt-app-mark-known-shadow, none);
    --hzt-opendata-shadow: var(--hzt-app-opendata-shadow, 2px 2px 0 var(--hzt-shadow));
    --hzt-verb-shadow: var(--hzt-app-verb-shadow, 2px 2px 0 var(--hzt-shadow));
    --hzt-known-weight: var(--hzt-app-known-weight, 700);
    --hzt-known-style: var(--hzt-app-known-style, normal);
    --hzt-unknown-weight: var(--hzt-app-unknown-weight, 400);
    --hzt-unknown-style: var(--hzt-app-unknown-style, normal);
    --hzt-opendata-weight: var(--hzt-app-opendata-weight, 400);
    --hzt-opendata-style: var(--hzt-app-opendata-style, normal);
    --hzt-verb-weight: var(--hzt-app-verb-weight, 400);
    --hzt-verb-style: var(--hzt-app-verb-style, normal);
    --hzt-known-decoration: var(--hzt-app-known-decoration, none);
    --hzt-unknown-decoration: var(--hzt-app-unknown-decoration, none);
    --hzt-opendata-decoration: var(--hzt-app-opendata-decoration, none);
    --hzt-verb-decoration: var(--hzt-app-verb-decoration, none);
  }

  :host([data-theme='day']) {
    color-scheme: light;
    --hzt-paper: #f1eadc;
    --hzt-panel: #faf5ea;
    --hzt-well: #e7dec9;
    --hzt-ink: #1b150d;
    --hzt-muted: #695f50;
    --hzt-shadow: #1b150d;
    --hzt-error: #b3261e;
    --hzt-on-error: #ffffff;
    --hzt-mark: #ffd60a;
    --hzt-on-mark: #1b150d;
    --hzt-mark-known: transparent;
    --hzt-on-mark-known: #1b150d;
    --hzt-opendata: #f28c28;
    --hzt-on-opendata: #1b150d;
    --hzt-verb: #1f6f66;
    --hzt-on-verb: #ffffff;
    --hzt-grid-opacity: 0.05;
    --hzt-screentone-opacity: 0.16;
  }

  :host([data-theme='night']) {
    color-scheme: dark;
    --hzt-paper: #0c0a07;
    --hzt-panel: #16120c;
    --hzt-well: #211b12;
    --hzt-ink: #f0e9da;
    --hzt-muted: #968b77;
    --hzt-shadow: #000000;
    --hzt-error: #ff6b5e;
    --hzt-on-error: #1b150d;
    --hzt-mark: #e0b400;
    --hzt-on-mark: #0c0a07;
    --hzt-mark-known: transparent;
    --hzt-on-mark-known: #f0e9da;
    --hzt-opendata: #ff9f43;
    --hzt-on-opendata: #0c0a07;
    --hzt-verb: #4ec9b0;
    --hzt-on-verb: #0c0a07;
    --hzt-grid-opacity: 0.06;
    --hzt-screentone-opacity: 0.2;
  }

  :host([data-theme='amoled']) {
    color-scheme: dark;
    --hzt-paper: #000000;
    --hzt-panel: #0a0a0a;
    --hzt-well: #141414;
    --hzt-ink: #f2f2f2;
    --hzt-muted: #a0a0a0;
    --hzt-shadow: #000000;
    --hzt-error: #ff6b5e;
    --hzt-on-error: #000000;
    --hzt-mark: #e0b400;
    --hzt-on-mark: #000000;
    --hzt-mark-known: transparent;
    --hzt-on-mark-known: #f2f2f2;
    --hzt-opendata: #ff9f43;
    --hzt-on-opendata: #000000;
    --hzt-verb: #4ec9b0;
    --hzt-on-verb: #000000;
    --hzt-grid-opacity: 0.04;
    --hzt-screentone-opacity: 0.12;
  }

  :host([data-theme='nord']) {
    color-scheme: dark;
    --hzt-paper: #2e3440;
    --hzt-panel: #3b4252;
    --hzt-well: #434c5e;
    --hzt-ink: #eceff4;
    --hzt-muted: #9aa5bd;
    --hzt-shadow: #20242e;
    --hzt-error: #e5818a;
    --hzt-on-error: #20242e;
    --hzt-mark: #ebcb8b;
    --hzt-on-mark: #2e3440;
    --hzt-mark-known: transparent;
    --hzt-on-mark-known: #eceff4;
    --hzt-opendata: #d08770;
    --hzt-on-opendata: #20242e;
    --hzt-verb: #8fbcbb;
    --hzt-on-verb: #2e3440;
    --hzt-grid-opacity: 0.05;
    --hzt-screentone-opacity: 0.16;
  }
`;

const accentTokens = css`
  :host {
    --hzt-accent: var(--hzt-app-accent, #d8202a);
    --hzt-on-accent: var(--hzt-app-on-accent, #ffffff);
  }

  :host([data-accent='crimson']) {
    --hzt-accent: #d8202a;
    --hzt-on-accent: #ffffff;
  }

  :host([data-accent='cobalt']) {
    --hzt-accent: #1f4ed8;
    --hzt-on-accent: #ffffff;
  }

  :host([data-accent='sun']) {
    --hzt-accent: #f5a300;
    --hzt-on-accent: #1b150d;
  }

  :host([data-accent='frost']) {
    --hzt-accent: #88c0d0;
    --hzt-on-accent: #2e3440;
  }

  :host([data-accent='mono']) {
    --hzt-accent: var(--hzt-ink);
    --hzt-on-accent: var(--hzt-paper);
  }
`;

const hostStyle = css`
  :host {
    display: block;
    font-family: var(--hzt-font-body);
    font-size: var(--hzt-size-body);
    line-height: var(--hzt-line-body);
    color: var(--hzt-ink);
  }
`;

const headerStyle = css`
  h1,
  h2,
  h3,
  .hzt-title {
    margin: 0;
    font-family: var(--hzt-font-display);
    font-weight: 400;
    text-transform: uppercase;
    letter-spacing: var(--hzt-tracking-display);
    line-height: var(--hzt-line-display);
    color: var(--hzt-ink);
  }

  h1 {
    font-size: var(--hzt-size-display);
  }

  h2 {
    font-size: var(--hzt-size-title);
  }

  h3 {
    font-size: var(--hzt-size-title);
    letter-spacing: var(--hzt-tracking-title);
  }
`;

const cardStyle = css`
  .hzt-card {
    background: var(--hzt-panel);
    border: var(--hzt-border-panel) solid var(--hzt-ink);
    border-radius: var(--hzt-corner);
    box-shadow: var(--hzt-shadow-card);
    color: var(--hzt-ink);
  }
`;

const buttonStyle = css`
  .hzt-button {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 0.5rem;
    padding: 0.6rem 1.25rem;
    border: var(--hzt-border-button) solid var(--hzt-ink);
    border-radius: var(--hzt-corner);
    background: var(--hzt-panel);
    color: var(--hzt-ink);
    font-family: var(--hzt-font-body);
    font-weight: 900;
    font-size: var(--hzt-size-label);
    line-height: var(--hzt-line-label);
    letter-spacing: var(--hzt-tracking-label);
    text-transform: uppercase;
    cursor: pointer;
    box-shadow: var(--hzt-shadow-button);
    transition:
      transform var(--hzt-motion-press) var(--hzt-ease),
      box-shadow var(--hzt-motion-press) var(--hzt-ease),
      background-color var(--hzt-motion-press) var(--hzt-ease);
  }

  .hzt-button:hover {
    transform: translate(-2px, -2px);
    box-shadow: 6px 6px 0 var(--hzt-shadow);
  }

  .hzt-button:active {
    transform: translate(var(--hzt-press-translate), var(--hzt-press-translate));
    box-shadow: 0 0 0 var(--hzt-shadow);
  }

  .hzt-button:focus-visible {
    outline: var(--hzt-border-chip) solid var(--hzt-accent);
    outline-offset: 3px;
  }

  .hzt-button[disabled] {
    opacity: 0.45;
    cursor: not-allowed;
  }

  .hzt-button--primary {
    background: var(--hzt-accent);
    color: var(--hzt-on-accent);
  }

  .hzt-button--destructive {
    background: var(--hzt-error);
    color: var(--hzt-on-error);
  }

  .hzt-button--outline {
    background: transparent;
  }

  .hzt-button--text {
    background: transparent;
    border-color: transparent;
    box-shadow: none;
  }

  .hzt-button--text:active {
    transform: translate(1px, 1px);
  }
`;

export const styles = {
  designTokens,
  themeTokens,
  accentTokens,
  hostStyle,
  headerStyle,
  cardStyle,
  buttonStyle,
};
