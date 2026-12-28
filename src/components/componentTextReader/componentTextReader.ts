import { LitElement, css, html } from 'lit';
import { property } from 'lit/decorators.js';
import type { PropertyValues } from 'lit';
import { tokenize } from '../../shared/tokenizer';
import type { Token } from '../../shared/tokenizer';
import { paginateSegments, segmentsFromBlocks } from '../../shared/pagination';
import { detectSuffixes } from '../../shared/declensions';
import { styles } from '../../shared/styles';
import type { ChapterBlock, DictionaryEntry, WordStatus } from '../../shared/types';

export interface ComponentTextReaderInterface {
  text?: string;
  blocks?: ChapterBlock[];
  assets?: Record<string, string>;
  dictionary?: DictionaryEntry[];
  opendataIndex?: ReadonlySet<string>;
  verbIndex?: ReadonlySet<string>;
  pageSize?: number;
  pageIndex?: number;
  hasPreviousChapter?: boolean;
  hasNextChapter?: boolean;
}

interface WordResolution {
  status: WordStatus;
  baseForm?: string;
  suffix?: string;
  cases?: string[];
}

export default class ComponentTextReader extends LitElement {
  static styles = [
    styles.hostStyle,
    styles.designTokens,
    styles.themeTokens,
    styles.accentTokens,
    styles.buttonStyle,
    css`
      .reader-text {
        margin: 0 0 1rem;
        font-family: var(--hzt-font-body);
        font-size: var(--hzt-size-title);
        line-height: 1.8;
        white-space: pre-wrap;
        overflow-wrap: break-word;
      }

      .reader-figure {
        margin: 1rem 0;
        text-align: center;
      }

      .reader-image {
        display: block;
        max-width: 100%;
        max-height: 70vh;
        margin: 0 auto;
        border: 2px solid var(--hzt-ink);
        box-shadow: var(--hzt-shadow-button);
        object-fit: contain;
      }

      .word {
        cursor: pointer;
      }

      .word--known {
        background: var(--hzt-mark-known);
        color: var(--hzt-on-mark-known);
        box-shadow: var(--hzt-mark-known-shadow);
        font-weight: var(--hzt-known-weight);
        font-style: var(--hzt-known-style);
        text-decoration: var(--hzt-known-decoration);
      }

      .word--unknown {
        background: var(--hzt-mark);
        color: var(--hzt-on-mark);
        box-shadow: var(--hzt-mark-shadow);
        font-weight: var(--hzt-unknown-weight);
        font-style: var(--hzt-unknown-style);
        text-decoration: var(--hzt-unknown-decoration);
      }

      .word--opendata {
        background: var(--hzt-opendata);
        color: var(--hzt-on-opendata);
        box-shadow: var(--hzt-opendata-shadow);
        font-weight: var(--hzt-opendata-weight);
        font-style: var(--hzt-opendata-style);
        text-decoration: var(--hzt-opendata-decoration);
      }

      .word--verb {
        background: var(--hzt-verb);
        color: var(--hzt-on-verb);
        box-shadow: var(--hzt-verb-shadow);
        font-weight: var(--hzt-verb-weight);
        font-style: var(--hzt-verb-style);
        text-decoration: var(--hzt-verb-decoration);
      }

      .controls {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 0.5rem;
      }

      .page-info {
        font-family: var(--hzt-font-display);
        font-size: var(--hzt-size-stamp);
        letter-spacing: var(--hzt-tracking-stamp);
        text-transform: uppercase;
        color: var(--hzt-muted);
      }
    `,
  ];

  @property({ type: String })
  text = '';

  @property({ type: Array })
  blocks?: ChapterBlock[];

  @property({ type: Object })
  assets: Record<string, string> = {};

  @property({ type: Array })
  dictionary: DictionaryEntry[] = [];

  @property({ type: Object })
  opendataIndex: ReadonlySet<string> = new Set();

  @property({ type: Object })
  verbIndex: ReadonlySet<string> = new Set();

  @property({ type: Number })
  pageSize = 100;

  @property({ type: Number })
  pageIndex = 0;

  @property({ type: Boolean })
  hasPreviousChapter = false;

  @property({ type: Boolean })
  hasNextChapter = false;

  willUpdate(changed: PropertyValues<this>): void {
    if ((changed.has('text') || changed.has('blocks')) && !changed.has('pageIndex')) {
      this.pageIndex = 0;
    }
  }

  private get pages() {
    return paginateSegments(segmentsFromBlocks(this.blocks, this.text), this.pageSize);
  }

  private renderTokens(tokens: Token[], directMap: Map<string, WordStatus>) {
    return tokens.map(token => {
      if (token.type !== 'word') {
        return token.text;
      }
      const status = this.resolveWord(token.text, directMap).status;
      const className = status === 'none' ? 'word' : `word word--${status}`;
      return html`<span class=${className} @click=${(event: MouseEvent) => this.onWordClick(token.text, event)}>${token.text}</span>`;
    });
  }

  private get directMap(): Map<string, WordStatus> {
    return new Map(this.dictionary.map(entry => [entry.word.toLocaleLowerCase(), entry.status]));
  }

  private resolveWord(word: string, directMap = this.directMap): WordResolution {
    const lower = word.toLocaleLowerCase();
    const personal = directMap.get(lower);
    if (personal) {
      return { status: personal };
    }

    if (this.verbIndex.has(lower)) {
      return { status: 'verb' };
    }

    if (this.opendataIndex.has(lower)) {
      return { status: 'opendata' };
    }

    const matches = detectSuffixes(lower);
    for (const match of matches) {
      const status = directMap.get(match.baseForm);
      if (status) {
        return {
          status,
          baseForm: match.baseForm,
          suffix: match.suffix,
          cases: match.cases.map(c => c.caseName),
        };
      }
    }

    for (const match of matches) {
      if (this.opendataIndex.has(match.baseForm)) {
        return {
          status: 'opendata',
          baseForm: match.baseForm,
          suffix: match.suffix,
          cases: match.cases.map(c => c.caseName),
        };
      }
    }

    return { status: 'none' };
  }

  private onPrevious(): void {
    if (this.pageIndex > 0) {
      this.pageIndex -= 1;
      this.emitPageChange();
      return;
    }
    if (this.hasPreviousChapter) {
      this.emitChapterNavigation('previous');
    }
  }

  private onNext(): void {
    if (this.pageIndex < this.pages.length - 1) {
      this.pageIndex += 1;
      this.emitPageChange();
      return;
    }
    if (this.hasNextChapter) {
      this.emitChapterNavigation('next');
    }
  }

  private emitChapterNavigation(direction: 'previous' | 'next'): void {
    this.dispatchEvent(
      new CustomEvent<{ direction: 'previous' | 'next' }>('chapter-navigation', {
        detail: { direction },
        bubbles: true,
        composed: true,
      })
    );
  }

  private emitPageChange(): void {
    this.dispatchEvent(
      new CustomEvent<{ pageIndex: number; pageCount: number }>('page-change', {
        detail: { pageIndex: this.pageIndex, pageCount: this.pages.length },
        bubbles: true,
        composed: true,
      })
    );
  }

  private onWordClick(word: string, event: MouseEvent): void {
    const rect = (event.currentTarget as HTMLElement).getBoundingClientRect();
    const { baseForm, suffix, cases } = this.resolveWord(word);
    this.dispatchEvent(
      new CustomEvent<{ word: string; x: number; y: number; baseForm?: string; suffix?: string; cases?: string[] }>('word-click', {
        detail: {
          word,
          x: rect.left + rect.width / 2,
          y: rect.bottom,
          ...(baseForm ? { baseForm, suffix, cases } : {}),
        },
        bubbles: true,
        composed: true,
      })
    );
  }

  render() {
    const pages = this.pages;
    const pageCount = pages.length;
    const currentIndex = Math.min(this.pageIndex, pageCount - 1);
    const current = pages[currentIndex] ?? [];
    const directMap = this.directMap;
    const isFirstPage = currentIndex === 0;
    const isLastPage = currentIndex === pageCount - 1;
    const showPreviousChapter = isFirstPage && this.hasPreviousChapter;
    const showNextChapter = isLastPage && this.hasNextChapter;

    return html`
      <div class="reader">
        <div class="reader-text">${current.map(segment => {
          if (segment.kind === 'text') {
            return this.renderTokens(tokenize(segment.text), directMap);
          }
          const src = segment.block.assetId
            ? this.assets[segment.block.assetId]
            : segment.block.src;
          if (!src) {
            return '';
          }
          return html`
            <figure class="reader-figure">
              <img class="reader-image" src=${src} alt=${segment.block.alt} loading="lazy" />
            </figure>
          `;
        })}</div>
        <div class="controls">
          ${showPreviousChapter
            ? html`<button class="hzt-button" @click=${this.onPrevious}>Capítulo anterior</button>`
            : html`<button class="hzt-button" ?disabled=${isFirstPage} @click=${this.onPrevious}>Anterior</button>`}
          <span class="page-info">Página ${currentIndex + 1} de ${pageCount}</span>
          ${showNextChapter
            ? html`<button class="hzt-button hzt-button--primary" @click=${this.onNext}>Capítulo siguiente</button>`
            : html`<button class="hzt-button hzt-button--primary" ?disabled=${isLastPage} @click=${this.onNext}>Siguiente</button>`}
        </div>
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'component-text-reader': ComponentTextReader;
  }
}
