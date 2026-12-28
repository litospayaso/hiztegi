import { css, html } from 'lit';
import { state } from 'lit/decorators.js';
import { styles } from '../../shared/styles';
import Page from '../../shared/page';
import {
  applySettings,
  FONT_OPTIONS,
  loadSettings,
  PALETTE_COLORS,
  resetSettings,
  saveSettings,
} from '../../shared/settings';
import type { HighlightCategory, HighlightColor, Settings, ThemeName } from '../../shared/settings';

interface CategoryMeta {
  key: HighlightCategory;
  label: string;
  description: string;
}

const CATEGORIES: CategoryMeta[] = [
  { key: 'known', label: 'Conocidas', description: 'Palabras marcadas como conocidas' },
  { key: 'unknown', label: 'Nuevas', description: 'Palabras marcadas como desconocidas' },
  { key: 'opendata', label: 'Diccionario', description: 'Coincidencias de Open Data' },
  { key: 'verb', label: 'Verbos', description: 'Formas verbales detectadas' },
];

const THEMES: { value: ThemeName; label: string }[] = [
  { value: 'day', label: 'Claro' },
  { value: 'night', label: 'Oscuro' },
  { value: 'amoled', label: 'Amoled' },
  { value: 'nord', label: 'Nord' },
];

export default class PageOptions extends Page<object> {
  static styles = [
    ...Page.styles,
    styles.headerStyle,
    styles.buttonStyle,
    styles.cardStyle,
    css`
      :host {
        padding: 1rem;
      }

      h1 {
        margin-bottom: 1rem;
      }

      .section {
        margin-bottom: 1rem;
        padding: 1rem;
      }

      .section h2 {
        margin-bottom: 0.25rem;
      }

      .section-desc {
        margin: 0 0 0.75rem;
        color: var(--hzt-muted);
        font-size: var(--hzt-size-label);
      }

      .theme-options {
        display: flex;
        flex-wrap: wrap;
        gap: 0.5rem;
      }

      .theme-option {
        padding: 0.6rem 1rem;
        border: var(--hzt-border-button) solid var(--hzt-ink);
        background: var(--hzt-panel);
        color: var(--hzt-ink);
        font-family: var(--hzt-font-body);
        font-weight: 700;
        font-size: var(--hzt-size-label);
        cursor: pointer;
        box-shadow: var(--hzt-shadow-button);
      }

      .theme-option[aria-pressed='true'] {
        background: var(--hzt-accent);
        color: var(--hzt-on-accent);
        transform: translate(var(--hzt-press-translate), var(--hzt-press-translate));
        box-shadow: 0 0 0 var(--hzt-shadow);
      }

      .category {
        padding: 0.75rem 0;
        border-top: 1px solid var(--hzt-well);
      }

      .category:first-of-type {
        border-top: none;
        padding-top: 0;
      }

      .category-header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 0.75rem;
        margin-bottom: 0.5rem;
        flex-wrap: wrap;
      }

      .category-name {
        margin: 0;
        font-family: var(--hzt-font-display);
        font-size: var(--hzt-size-stamp);
        letter-spacing: var(--hzt-tracking-stamp);
        text-transform: uppercase;
      }

      .preview {
        display: inline-block;
        padding: 0.1rem 0.4rem;
        border: 2px solid var(--hzt-ink);
      }

      .row-label {
        display: block;
        margin: 0.35rem 0 0.25rem;
        font-size: var(--hzt-size-label);
        color: var(--hzt-muted);
        font-weight: 700;
      }

      .palette {
        display: flex;
        flex-wrap: wrap;
        gap: 0.4rem;
        align-items: center;
      }

      .swatch {
        width: 28px;
        height: 28px;
        border: 2px solid var(--hzt-ink);
        padding: 0;
        cursor: pointer;
        background: var(--hzt-panel);
        position: relative;
      }

      .swatch[aria-pressed='true'] {
        box-shadow: 0 0 0 2px #000000, 0 0 0 4px #ffffff;
        z-index: 1;
      }

      .swatch--none {
        background:
          linear-gradient(135deg, transparent 45%, var(--hzt-error) 45%, var(--hzt-error) 55%, transparent 55%),
          var(--hzt-panel);
      }

      .swatch--theme {
        background: linear-gradient(
          135deg,
          var(--hzt-swatch-theme-mark) 50%,
          var(--hzt-swatch-theme-opendata) 50%
        );
      }

      .style-toggles {
        display: flex;
        gap: 1rem;
        margin-top: 0.5rem;
        flex-wrap: wrap;
      }

      .toggle {
        display: inline-flex;
        align-items: center;
        gap: 0.4rem;
        font-size: var(--hzt-size-label);
        font-weight: 700;
        cursor: pointer;
      }

      .toggle input {
        width: 18px;
        height: 18px;
        accent-color: var(--hzt-accent);
      }

      .field {
        margin-bottom: 0.75rem;
      }

      .field label {
        display: block;
        margin-bottom: 0.25rem;
        font-size: var(--hzt-size-label);
        font-weight: 700;
        color: var(--hzt-muted);
        text-transform: uppercase;
        letter-spacing: var(--hzt-tracking-label);
      }

      .field select,
      .field input[type='number'] {
        font-family: var(--hzt-font-body);
        font-size: var(--hzt-size-body);
        color: var(--hzt-ink);
        background: var(--hzt-panel);
        border: var(--hzt-border-button) solid var(--hzt-ink);
        padding: 0.5rem 0.6rem;
        min-width: 220px;
      }

      .actions {
        display: flex;
        gap: 0.5rem;
        flex-wrap: wrap;
      }

      .font-preview {
        margin-top: 0.75rem;
        padding: 0.75rem;
        background: var(--hzt-well);
        border: 2px solid var(--hzt-ink);
        font-family: var(--hzt-font-body);
        font-size: var(--hzt-size-body);
      }
    `,
  ];

  @state()
  private settings: Settings = loadSettings();

  private updateSettings(next: Settings): void {
    this.settings = next;
    saveSettings(next);
    applySettings(next);
  }

  private onThemeChange(theme: ThemeName): void {
    this.updateSettings({ ...this.settings, theme });
  }

  private onFontFamilyChange(event: Event): void {
    const fontFamily = (event.target as HTMLSelectElement).value;
    this.updateSettings({ ...this.settings, fontFamily });
  }

  private onFontSizeChange(event: Event): void {
    const raw = Number((event.target as HTMLInputElement).value);
    if (!Number.isFinite(raw)) return;
    const fontSizePx = Math.min(28, Math.max(10, Math.round(raw)));
    this.updateSettings({ ...this.settings, fontSizePx });
  }

  private onColorChange(category: HighlightCategory, color: HighlightColor): void {
    this.updateSettings({
      ...this.settings,
      highlights: {
        ...this.settings.highlights,
        [category]: { ...this.settings.highlights[category], color },
      },
    });
  }

  private onStyleToggle(
    category: HighlightCategory,
    prop: 'bold' | 'italic' | 'underline',
    value: boolean
  ): void {
    this.updateSettings({
      ...this.settings,
      highlights: {
        ...this.settings.highlights,
        [category]: { ...this.settings.highlights[category], [prop]: value },
      },
    });
  }

  private onReset(): void {
    this.settings = resetSettings();
  }

  private previewStyle(category: HighlightCategory) {
    const varBg = category === 'known' ? 'var(--hzt-mark-known)' : category === 'unknown' ? 'var(--hzt-mark)' : category === 'opendata' ? 'var(--hzt-opendata)' : 'var(--hzt-verb)';
    const varOn = category === 'known' ? 'var(--hzt-on-mark-known)' : category === 'unknown' ? 'var(--hzt-on-mark)' : category === 'opendata' ? 'var(--hzt-on-opendata)' : 'var(--hzt-on-verb)';
    const varShadow = category === 'known' ? 'var(--hzt-mark-known-shadow)' : category === 'unknown' ? 'var(--hzt-mark-shadow)' : category === 'opendata' ? 'var(--hzt-opendata-shadow)' : 'var(--hzt-verb-shadow)';
    const varWeight = category === 'known' ? 'var(--hzt-known-weight)' : category === 'unknown' ? 'var(--hzt-unknown-weight)' : category === 'opendata' ? 'var(--hzt-opendata-weight)' : 'var(--hzt-verb-weight)';
    const varStyle = category === 'known' ? 'var(--hzt-known-style)' : category === 'unknown' ? 'var(--hzt-unknown-style)' : category === 'opendata' ? 'var(--hzt-opendata-style)' : 'var(--hzt-verb-style)';
    const varDecoration = category === 'known' ? 'var(--hzt-known-decoration)' : category === 'unknown' ? 'var(--hzt-unknown-decoration)' : category === 'opendata' ? 'var(--hzt-opendata-decoration)' : 'var(--hzt-verb-decoration)';
    return `background:${varBg};color:${varOn};font-weight:${varWeight};font-style:${varStyle};text-decoration:${varDecoration};box-shadow:${varShadow};`;
  }

  private renderCategory(meta: CategoryMeta) {
    const h = this.settings.highlights[meta.key];
    return html`
      <div class="category" data-category=${meta.key}>
        <div class="category-header">
          <div>
            <p class="category-name">${meta.label}</p>
            <span class="section-desc">${meta.description}</span>
          </div>
          <span class="preview" style=${this.previewStyle(meta.key)}>Adibidea</span>
        </div>

        <span class="row-label">Color</span>
        <div class="palette" role="group" aria-label=${`Color de ${meta.label}`}>
          <button
            class="swatch swatch--theme"
            aria-label="Por defecto del tema"
            aria-pressed=${h.color === 'theme'}
            title="Por defecto del tema"
            @click=${() => this.onColorChange(meta.key, 'theme')}
          ></button>
          <button
            class="swatch swatch--none"
            aria-label="Sin color"
            aria-pressed=${h.color === 'none'}
            title="Sin color"
            @click=${() => this.onColorChange(meta.key, 'none')}
          ></button>
          ${PALETTE_COLORS.map(
            c => html`
              <button
                class="swatch"
                style=${`background:${c.value}`}
                aria-label=${c.label}
                aria-pressed=${h.color.toLowerCase() === c.value.toLowerCase()}
                title=${c.label}
                @click=${() => this.onColorChange(meta.key, c.value)}
              ></button>
            `
          )}
        </div>

        <div class="style-toggles">
          <label class="toggle">
            <input
              type="checkbox"
              .checked=${h.bold}
              @change=${(e: Event) => this.onStyleToggle(meta.key, 'bold', (e.target as HTMLInputElement).checked)}
            />
            Negrita
          </label>
          <label class="toggle">
            <input
              type="checkbox"
              .checked=${h.italic}
              @change=${(e: Event) => this.onStyleToggle(meta.key, 'italic', (e.target as HTMLInputElement).checked)}
            />
            Cursiva
          </label>
          <label class="toggle">
            <input
              type="checkbox"
              .checked=${h.underline}
              @change=${(e: Event) => this.onStyleToggle(meta.key, 'underline', (e.target as HTMLInputElement).checked)}
            />
            Subrayado
          </label>
        </div>
      </div>
    `;
  }

  render() {
    return html`
      <div>
        <h1>Opciones</h1>

        <section class="hzt-card section" aria-labelledby="theme-heading">
          <h2 id="theme-heading">Tema</h2>
          <p class="section-desc">Elige la apariencia de la aplicación.</p>
          <div class="theme-options" role="group" aria-label="Tema">
            ${THEMES.map(
              t => html`
                <button
                  class="theme-option"
                  aria-pressed=${this.settings.theme === t.value}
                  @click=${() => this.onThemeChange(t.value)}
                >
                  ${t.label}
                </button>
              `
            )}
          </div>
        </section>

        <section class="hzt-card section" aria-labelledby="highlight-heading">
          <h2 id="highlight-heading">Resaltado de palabras</h2>
          <p class="section-desc">Personaliza el color y estilo de cada tipo de palabra.</p>
          ${CATEGORIES.map(c => this.renderCategory(c))}
        </section>

        <section class="hzt-card section" aria-labelledby="font-heading">
          <h2 id="font-heading">Fuente</h2>
          <p class="section-desc">Cambia la fuente y el tamaño base (en píxeles).</p>
          <div class="field">
            <label for="font-family">Familia de fuente</label>
            <select id="font-family" @change=${this.onFontFamilyChange}>
              ${FONT_OPTIONS.map(
                f => html`<option value=${f.value} ?selected=${this.settings.fontFamily === f.value}>${f.label}</option>`
              )}
            </select>
          </div>
          <div class="field">
            <label for="font-size">Tamaño base (px)</label>
            <input
              id="font-size"
              type="number"
              min="10"
              max="28"
              .value=${String(this.settings.fontSizePx)}
              @input=${this.onFontSizeChange}
            />
          </div>
          <p class="font-preview">Etxe handi batean bizi da familia. 123 Ñ ñ.</p>
        </section>

        <div class="actions">
          <button class="hzt-button" @click=${this.onReset}>Restablecer valores por defecto</button>
        </div>
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'page-options': PageOptions;
  }
}
