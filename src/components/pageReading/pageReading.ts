import { css, html } from 'lit';
import { property, state } from 'lit/decorators.js';
import type { PropertyValues } from 'lit';
import { api } from '../../shared/api.decorator';
import { getAssets, getBook, getChapters, getProgress, saveProgress } from '../../shared/bookStore';
import { getAllEntries, resolve, upsertEntry } from '../../shared/dictionaryStore';
import { loadOpenDataIndex, lookupOpenData } from '../../shared/openDataStore';
import { loadVerbIndex, lookupVerb } from '../../shared/verbStore';
import { countChapterPages } from '../../shared/pagination';
import { styles } from '../../shared/styles';
import type { Book, Chapter, DictionaryEntry, ImageAsset, OpenDataEntry, VerbEntry } from '../../shared/types';
import Page from '../../shared/page';
import '../componentTextReader/index';
import '../componentWordTooltip/index';
import '../componentDictionaryForm/index';
import '../componentIframePanel/index';

interface PageReadingApi {
  getBook: typeof getBook;
  getChapters: typeof getChapters;
  getAssets: typeof getAssets;
  getProgress: typeof getProgress;
  saveProgress: typeof saveProgress;
  getAllEntries: typeof getAllEntries;
  resolveWord: typeof resolve;
  loadOpenDataIndex: typeof loadOpenDataIndex;
  lookupOpenData: typeof lookupOpenData;
  loadVerbIndex: typeof loadVerbIndex;
  lookupVerb: typeof lookupVerb;
  upsertEntry: typeof upsertEntry;
}

interface WordTooltipData {
  word: string;
  x: number;
  y: number;
  baseForm?: string;
  suffix?: string;
  cases?: string[];
}

@api({
  getBook,
  getChapters,
  getAssets,
  getProgress,
  saveProgress,
  getAllEntries,
  resolveWord: resolve,
  loadOpenDataIndex,
  lookupOpenData,
  loadVerbIndex,
  lookupVerb,
  upsertEntry,
})
export default class PageReading extends Page<PageReadingApi> {
  static styles = [
    ...Page.styles,
    styles.headerStyle,
    styles.buttonStyle,
    css`
      :host {
        padding: 1rem;
      }

      header {
        margin-bottom: 1rem;
      }

      .toolbar {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 0.5rem;
        margin-bottom: 0.25rem;
      }

      .toolbar h1 {
        margin: 0;
      }

      .chapter-title {
        margin: 0 0 0.75rem;
        font-family: var(--hzt-font-display);
        font-size: var(--hzt-size-stamp);
        font-weight: 400;
        letter-spacing: var(--hzt-tracking-stamp);
        text-transform: uppercase;
        color: var(--hzt-muted);
      }

      .chapter-controls {
        display: flex;
        align-items: center;
        flex-wrap: wrap;
        gap: 0.5rem;
      }

      .chapter-info {
        font-family: var(--hzt-font-display);
        font-size: var(--hzt-size-stamp);
        letter-spacing: var(--hzt-tracking-stamp);
        text-transform: uppercase;
        color: var(--hzt-muted);
      }

      .reading-content {
        display: flex;
        gap: 1rem;
        min-height: 400px;
      }

      .reading-content > :first-child {
        flex: 1;
      }

      .reading-content > component-iframe-panel {
        width: 350px;
        flex-shrink: 0;
      }

      .empty {
        color: var(--hzt-muted);
      }

      .error {
        color: var(--hzt-error);
      }
    `,
  ];

  @property({ type: String })
  bookId = '';

  @state()
  private book?: Book;

  @state()
  private chapters: Chapter[] = [];

  @state()
  private chapterIndex = 0;

  @state()
  private pageIndex = 0;

  @state()
  private pageCount = 1;

  @state()
  private dictionary: DictionaryEntry[] = [];

  @state()
  private opendataIndex: ReadonlySet<string> = new Set();

  @state()
  private verbIndex: ReadonlySet<string> = new Set();

  @state()
  private tooltip?: WordTooltipData;

  @state()
  private tooltipEntry?: DictionaryEntry;

  @state()
  private tooltipOpenDataEntry?: OpenDataEntry;

  @state()
  private tooltipVerbEntry?: VerbEntry;

  @state()
  private loading = true;

  @state()
  private error = '';

  @state()
  private showDictForm = false;

  @state()
  private dictFormEntry?: DictionaryEntry;

  @state()
  private showItzuliPanel = false;

  @state()
  private selectedWord = '';

  @state()
  private assets: Record<string, string> = {};

  private assetUrls: string[] = [];

  private loadStarted = false;

  disconnectedCallback(): void {
    this.clearAssetUrls();
    super.disconnectedCallback();
  }

  private clearAssetUrls(): void {
    this.assetUrls.forEach(url => URL.revokeObjectURL(url));
    this.assetUrls = [];
    this.assets = {};
  }

  private setAssets(assets: ImageAsset[]): void {
    this.clearAssetUrls();
    this.assets = Object.fromEntries(
      assets.map(asset => {
        const url = URL.createObjectURL(asset.blob);
        this.assetUrls.push(url);
        return [asset.id, url];
      })
    );
  }

  protected willUpdate(changed: PropertyValues): void {
    if (changed.has('bookId') && this.bookId) {
      void this.ensureLoaded();
    }
  }

  async onPageInit(): Promise<void> {
    await this.ensureLoaded();
  }

  private async ensureLoaded(): Promise<void> {
    if (this.loadStarted) {
      return;
    }
    this.loadStarted = true;
    try {
      const id = this.bookId || this.getBookIdFromQuery();
      await this.loadBook(id);
    } finally {
      this.loadStarted = false;
    }
  }

  private getBookIdFromQuery(): string {
    return this.getQueryParamsURL().get('bookId') ?? '';
  }

  private computePageCount(blocks: Chapter['blocks'], text: string, pageSize = 100): number {
    return countChapterPages(blocks, text, pageSize);
  }

  private async loadBook(id: string): Promise<void> {
    if (!id) {
      this.error = 'No se ha indicado ningún libro.';
      this.loading = false;
      return;
    }
    this.loading = true;
    this.error = '';
    this.tooltip = undefined;
    this.tooltipEntry = undefined;
    this.tooltipOpenDataEntry = undefined;
    this.tooltipVerbEntry = undefined;
    this.showDictForm = false;
    this.dictFormEntry = undefined;
    const book = await this.api.getBook(id);
    if (!book) {
      this.error = 'Libro no encontrado.';
      this.loading = false;
      return;
    }
    const [chapters, progress, entries, opendataIndex, verbIndex, assets] = await Promise.all([
      this.api.getChapters(id),
      this.api.getProgress(id),
      this.api.getAllEntries(),
      this.api.loadOpenDataIndex(),
      this.api.loadVerbIndex(),
      this.api.getAssets(id),
    ]);
    const lastChapter = Math.max(0, chapters.length - 1);
    this.book = book;
    this.chapters = chapters;
    this.dictionary = entries;
    this.opendataIndex = opendataIndex;
    this.verbIndex = verbIndex;
    this.setAssets(assets);
    this.chapterIndex = Math.min(progress?.chapterIndex ?? 0, lastChapter);
    const chapter = this.chapters[this.chapterIndex];
    this.pageCount = this.computePageCount(chapter?.blocks, chapter?.text ?? '');
    this.pageIndex = Math.min(progress?.pageIndex ?? 0, Math.max(0, this.pageCount - 1));
    this.loading = false;
  }

  private async persistProgress(): Promise<void> {
    await this.api.saveProgress({
      bookId: this.bookId,
      chapterIndex: this.chapterIndex,
      pageIndex: this.pageIndex,
    });
  }

  private async onPageChange(event: Event): Promise<void> {
    const { pageIndex, pageCount } = (event as CustomEvent<{ pageIndex: number; pageCount: number }>).detail;
    this.pageIndex = pageIndex;
    if (pageCount) {
      this.pageCount = pageCount;
    }
    await this.persistProgress();
  }

  private async onPreviousChapter(): Promise<void> {
    if (this.chapterIndex > 0) {
      await this.loadChapter(this.chapterIndex - 1);
    }
  }

  private async onPreviousChapterEnd(): Promise<void> {
    if (this.chapterIndex > 0) {
      const previousChapter = this.chapters[this.chapterIndex - 1];
      const lastPage = Math.max(0, this.computePageCount(previousChapter?.blocks, previousChapter?.text ?? '') - 1);
      await this.loadChapter(this.chapterIndex - 1, lastPage);
    }
  }

  private async onNextChapter(): Promise<void> {
    if (this.chapterIndex < this.chapters.length - 1) {
      await this.loadChapter(this.chapterIndex + 1);
    }
  }

  private async onChapterNavigation(event: Event): Promise<void> {
    const { direction } = (event as CustomEvent<{ direction: 'previous' | 'next' }>).detail;
    if (direction === 'previous') {
      await this.onPreviousChapterEnd();
      return;
    }
    await this.onNextChapter();
  }

  private async loadChapter(index: number, pageIndex = 0): Promise<void> {
    this.chapterIndex = index;
    const chapter = this.chapters[index];
    this.pageCount = this.computePageCount(chapter?.blocks, chapter?.text ?? '');
    const lastPage = Math.max(0, this.pageCount - 1);
    this.pageIndex = Math.min(Math.max(0, pageIndex), lastPage);
    await this.persistProgress();
  }

  private async onWordClick(event: Event): Promise<void> {
    const { word, x, y, baseForm, suffix, cases } = (event as CustomEvent<{ word: string; x: number; y: number; baseForm?: string; suffix?: string; cases?: string[] }>).detail;
    const lookupWord = baseForm ?? word;
    const entry = await this.api.resolveWord(lookupWord);
    const verbEntry = entry ? undefined : await this.api.lookupVerb(lookupWord);
    const openDataEntry = entry || verbEntry ? undefined : await this.api.lookupOpenData(lookupWord);
    this.tooltip = { word, x, y, baseForm, suffix, cases };
    this.tooltipEntry = entry;
    this.tooltipVerbEntry = verbEntry;
    this.tooltipOpenDataEntry = openDataEntry;
    this.selectedWord = word;
  }

  private onTooltipClose(): void {
    this.tooltip = undefined;
    this.tooltipEntry = undefined;
    this.tooltipOpenDataEntry = undefined;
    this.tooltipVerbEntry = undefined;
  }

  private async onTooltipSave(event: Event): Promise<void> {
    const { entry } = (event as CustomEvent<{ entry: DictionaryEntry }>).detail;
    const saved = await this.api.upsertEntry(entry);
    this.tooltipEntry = saved;
    this.tooltipOpenDataEntry = undefined;
    this.tooltipVerbEntry = undefined;
    this.dictionary = await this.api.getAllEntries();
  }

  private onOpenAddModal(event: Event): void {
    const { word, translation } = (event as CustomEvent<{ word: string; translation?: string }>).detail;
    this.tooltip = undefined;
    this.tooltipEntry = undefined;
    this.tooltipOpenDataEntry = undefined;
    this.tooltipVerbEntry = undefined;
    this.dictFormEntry = {
      word,
      status: 'unknown',
      ...(translation ? { translation } : {}),
    };
    this.showDictForm = true;
  }

  private async onDictFormSave(event: Event): Promise<void> {
    const { entry } = (event as CustomEvent<{ entry: DictionaryEntry }>).detail;
    const saved = await this.api.upsertEntry(entry);
    this.showDictForm = false;
    this.dictFormEntry = undefined;
    this.dictionary = await this.api.getAllEntries();
    this.tooltipEntry = saved;
  }

  private onDictFormClose(): void {
    this.showDictForm = false;
    this.dictFormEntry = undefined;
  }

  private onItzuliToggle(event: Event): void {
    const { open } = (event as CustomEvent<{ open: boolean }>).detail;
    this.showItzuliPanel = open;
  }

  private renderChapterControls(isFirst: boolean, isLast: boolean) {
    return html`
      <div class="chapter-controls">
        <button class="hzt-button" ?disabled=${isFirst} @click=${this.onPreviousChapter}>
          Capítulo anterior
        </button>
        <span class="chapter-info"
          >Capítulo ${this.chapterIndex + 1} de ${this.chapters.length}</span
        >
        <button
          class="hzt-button hzt-button--primary"
          ?disabled=${isLast}
          @click=${this.onNextChapter}
        >
          Capítulo siguiente
        </button>
      </div>
    `;
  }

  render() {
    if (this.error) {
      return html`
        <div>
          <p class="error" role="alert">${this.error}</p>
          <button class="hzt-button" @click=${() => this.triggerPageNavigation({ page: 'library' })}>
            Volver a la biblioteca
          </button>
        </div>
      `;
    }
    if (this.loading) {
      return html`<p class="empty" aria-live="polite">Cargando...</p>`;
    }
    const chapter = this.chapters[this.chapterIndex];
    if (!this.book || this.chapters.length === 0 || !chapter) {
      return html`<p class="empty">Este libro no tiene capítulos.</p>`;
    }
    const isFirst = this.chapterIndex === 0;
    const isLast = this.chapterIndex === this.chapters.length - 1;

    return html`
      <div>
        <header>
          <div class="toolbar">
            <h1>${this.book.title}</h1>
          <button class="hzt-button hzt-button--outline" @click=${() => this.triggerPageNavigation({ page: 'library' })}>
              Volver a la biblioteca
            </button>
          </div>
          <p class="chapter-title">${chapter.title}</p>
          ${this.renderChapterControls(isFirst, isLast)}
        </header>

        <div class="reading-content">
          <component-text-reader
            .text=${chapter.text}
            .blocks=${chapter.blocks}
            .assets=${this.assets}
            .dictionary=${this.dictionary}
            .opendataIndex=${this.opendataIndex}
            .verbIndex=${this.verbIndex}
            .pageIndex=${this.pageIndex}
            .hasPreviousChapter=${!isFirst}
            .hasNextChapter=${!isLast}
            @page-change=${this.onPageChange}
            @chapter-navigation=${this.onChapterNavigation}
            @word-click=${this.onWordClick}
          ></component-text-reader>

          ${this.showItzuliPanel
            ? html`
                <component-iframe-panel
                  .open=${this.showItzuliPanel}
                  .word=${this.selectedWord}
                  @toggle=${this.onItzuliToggle}
                ></component-iframe-panel>
              `
            : ''}
        </div>



        ${this.tooltip
          ? html`
              <component-word-tooltip
                .word=${this.tooltip.word}
                .entry=${this.tooltipEntry}
                .openDataEntry=${this.tooltipOpenDataEntry}
                .verbEntry=${this.tooltipVerbEntry}
                .x=${this.tooltip.x}
                .y=${this.tooltip.y}
                .baseForm=${this.tooltip.baseForm}
                .suffix=${this.tooltip.suffix}
                .cases=${this.tooltip.cases}
                @save-entry=${this.onTooltipSave}
                @open-add-modal=${this.onOpenAddModal}
                @close=${this.onTooltipClose}
              ></component-word-tooltip>
            `
          : ''}

        <component-dictionary-form
          .open=${this.showDictForm}
          .entry=${this.dictFormEntry}
          @save-entry=${this.onDictFormSave}
          @close=${this.onDictFormClose}
        ></component-dictionary-form>
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'page-reading': PageReading;
  }
}
