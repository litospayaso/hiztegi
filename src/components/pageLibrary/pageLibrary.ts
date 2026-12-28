import { css, html } from 'lit';
import { state } from 'lit/decorators.js';
import { api } from '../../shared/api.decorator';
import { deleteBook, getBooks, getProgress, importBook } from '../../shared/bookStore';
import { expandImportFiles, parseBook } from '../../shared/parsers';
import { styles } from '../../shared/styles';
import type { Book, ReadingProgress } from '../../shared/types';
import Page from '../../shared/page';
import '../componentImportFile/index';
import '../componentLibraryBookCard/index';

interface PageLibraryApi {
  getBooks: typeof getBooks;
  importBook: typeof importBook;
  deleteBook: typeof deleteBook;
  getProgress: typeof getProgress;
  parseBook: typeof parseBook;
  expandImportFiles: typeof expandImportFiles;
}

@api({ getBooks, importBook, deleteBook, getProgress, parseBook, expandImportFiles })
export default class PageLibrary extends Page<PageLibraryApi> {
  static styles = [
    ...Page.styles,
    styles.headerStyle,
    css`
      :host {
        padding: 1rem;
      }

      h1 {
        margin-bottom: 0.75rem;
      }

      .books {
        display: grid;
        gap: 0.75rem;
        margin-top: 1rem;
      }

      .empty {
        color: var(--hzt-muted);
      }

      .errors {
        margin-top: 0.5rem;
        color: var(--hzt-muted);
      }

      .errors ul {
        padding-left: 1.25rem;
      }
    `,
  ];

  @state()
  private books: Book[] = [];

  @state()
  private progressByBook: Record<string, ReadingProgress | undefined> = {};

  @state()
  private importing = false;

  @state()
  private importSummary: { imported: number; skipped: number; errors: string[] } | null = null;

  async onPageInit(): Promise<void> {
    await this.loadBooks();
  }

  private async loadBooks(): Promise<void> {
    const books = await this.api.getBooks();
    const entries = await Promise.all(
      books.map(async book => [book.id, await this.api.getProgress(book.id)] as const)
    );
    this.books = books;
    this.progressByBook = Object.fromEntries(entries);
  }

  private async onFilesSelected(event: Event): Promise<void> {
    const { files } = (event as CustomEvent<{ files: File[] }>).detail;
    this.importing = true;
    this.importSummary = null;
    try {
      const { candidates, skipped, errors } = await this.api.expandImportFiles(files);
      let imported = 0;
      for (const candidate of candidates) {
        try {
          const parsed = await this.api.parseBook(candidate.file, candidate.siblings);
          await this.api.importBook(parsed, candidate.format);
          imported += 1;
        } catch (err) {
          errors.push(`${candidate.source}: ${err instanceof Error ? err.message : String(err)}`);
        }
      }
      this.importSummary = { imported, skipped: skipped.length, errors };
      await this.loadBooks();
    } finally {
      this.importing = false;
    }
  }

  private async onDeleteBook(event: Event): Promise<void> {
    const { id } = (event as CustomEvent<{ id: string }>).detail;
    if (!window.confirm('¿Seguro que quieres eliminar el libro?')) {
      return;
    }
    await this.api.deleteBook(id);
    await this.loadBooks();
  }

  private onReadBook(event: Event): void {
    const { id } = (event as CustomEvent<{ id: string }>).detail;
    this.triggerPageNavigation({ page: 'reading', bookId: id });
  }

  render() {
    const summary = this.importSummary;
    const errorCount = summary?.errors.length ?? 0;
    return html`
      <div aria-busy=${this.importing ? 'true' : 'false'}>
        <h1>Biblioteca</h1>
        <component-import-file @files-selected=${this.onFilesSelected}></component-import-file>
        ${this.importing ? html`<p class="empty" aria-live="polite">Importando...</p>` : ''}
        ${summary
          ? html`
              <p class="empty" aria-live="polite">
                ${summary.imported === 1 ? 'Importado' : 'Importados'} ${summary.imported} ${summary.imported === 1 ? 'libro' : 'libros'};
                ${summary.skipped === 1 ? 'omitido' : 'omitidos'} ${summary.skipped} ${summary.skipped === 1 ? 'archivo' : 'archivos'}${errorCount > 0 ? `; ${errorCount} ${errorCount === 1 ? 'error' : 'errores'}` : ''}.
              </p>
              ${errorCount > 0
                ? html`
                    <details class="errors">
                      <summary>Ver errores</summary>
                      <ul>
                        ${summary.errors.map(error => html`<li>${error}</li>`)}
                      </ul>
                    </details>
                  `
                : ''}
            `
          : ''}
        <div class="books">
          ${this.books.length === 0
            ? html`<p class="empty">Aún no hay ningún libro.</p>`
            : this.books.map(
                book => html`
                  <component-library-book-card
                    .book=${book}
                    .progress=${this.progressByBook[book.id]}
                    @read-book=${this.onReadBook}
                    @delete-book=${this.onDeleteBook}
                  ></component-library-book-card>
                `
              )}
        </div>
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'page-library': PageLibrary;
  }
}
