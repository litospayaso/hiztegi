import PageLibrary from './pageLibrary';
import { accessibilityCheck, createComponent } from '../../shared/test-helper';
import { expect } from '@esm-bundle/chai';
import { expandImportFiles, getBookFormat, parseBook } from '../../shared/parsers';
import type { ExpandImportResult } from '../../shared/parsers';
import type { Book, BookFormat, ParsedBook } from '../../shared/types';

const sampleBook: Book = {
  id: 'b1',
  title: 'Euskal liburua',
  format: 'txt',
  addedAt: '2026-08-07T00:00:00.000Z',
  chapterIds: ['c1'],
};

interface PageLibraryApi {
  getBooks: () => Promise<Book[]>;
  getProgress: () => Promise<undefined>;
  importBook: (parsed: ParsedBook, format: BookFormat) => Promise<Book>;
  deleteBook: (id: string) => Promise<void>;
  parseBook: (file: File, siblings?: File[]) => Promise<ParsedBook>;
  expandImportFiles: (files: File[]) => Promise<ExpandImportResult>;
}

const defaultApi = (): PageLibraryApi => ({
  getBooks: async () => [],
  getProgress: async () => undefined,
  importBook: async (parsed: ParsedBook) => ({ ...sampleBook, title: parsed.title }),
  deleteBook: async () => undefined,
  parseBook: async () => ({ title: 'Fitxategia', chapters: [{ title: '1', text: 'Kaixo' }] }),
  expandImportFiles: async files => ({
    candidates: files.flatMap(file => {
      try {
        return [{ file, format: getBookFormat(file.name), siblings: files, source: file.name }];
      } catch {
        return [];
      }
    }),
    skipped: files.filter(file => {
      try {
        getBookFormat(file.name);
        return false;
      } catch {
        return true;
      }
    }).map(file => file.name),
    errors: [],
  }),
});

const waitFor = async (fn: () => boolean, timeout = 2000): Promise<void> => {
  const start = Date.now();
  while (!fn()) {
    if (Date.now() - start > timeout) {
      throw new Error('waitFor timed out');
    }
    await new Promise(resolve => setTimeout(resolve, 20));
  }
};

describe('page-library Component Spec:', () => {
  let element: HTMLElement;
  let shadow: ShadowRoot;
  let originalConfirm: () => boolean;

  beforeEach(() => {
    originalConfirm = window.confirm;
  });

  afterEach(() => {
    if (element?.isConnected) {
      document.body.removeChild(element);
    }
    window.confirm = originalConfirm;
    window.location.hash = '';
  });

  const createPage = async (api: PageLibraryApi = defaultApi()): Promise<void> => {
    const component = await createComponent({
      class: PageLibrary,
      name: 'page-library',
      api,
    });
    shadow = component.shadow;
    element = component.element;
  };

  const cardShadow = (): ShadowRoot | undefined => {
    const card = shadow.querySelector('component-library-book-card') as HTMLElement | null;
    return card?.shadowRoot ?? undefined;
  };

  const cardButtons = (): HTMLButtonElement[] => {
    return [...(cardShadow()?.querySelectorAll('button') ?? [])] as HTMLButtonElement[];
  };

  it('should contain shadow root', async () => {
    await createPage();
    expect(shadow).to.not.be.undefined;
  });

  it('should be accessible', async () => {
    await createPage(defaultApi());
    await waitFor(() => shadow.querySelector('.empty') !== null);
    const result = await accessibilityCheck(element);
    expect(result.length).to.be.equal(0);
  });

  it('renders the empty state when there are no books', async () => {
    await createPage();
    await waitFor(() => (shadow.querySelector('.empty')?.textContent ?? '').includes('Aún no hay'));
    expect(shadow.querySelector('.empty')?.textContent).to.include('Aún no hay');
  });

  it('paints the paper background and ink title', async () => {
    await createPage();
    await waitFor(() => shadow.querySelector('h1') !== null);
    expect(getComputedStyle(element).backgroundColor).to.equal('rgb(241, 234, 220)');
    const title = shadow.querySelector('h1') as HTMLElement;
    expect(getComputedStyle(title).color).to.equal('rgb(27, 21, 13)');
  });

  it('renders a card for every book', async () => {
    await createPage({ ...defaultApi(), getBooks: async () => [sampleBook] });
    await waitFor(() => shadow.querySelector('component-library-book-card') !== null);
    expect(cardShadow()?.querySelector('h2')?.textContent).to.equal('Euskal liburua');
  });

  it('imports txt files and refreshes the list', async () => {
    const store: Book[] = [];
    let importedFormat: BookFormat | undefined;
    const api: PageLibraryApi = {
      ...defaultApi(),
      getBooks: async () => [...store],
      importBook: async (parsed, format) => {
        importedFormat = format;
        const book: Book = { ...sampleBook, id: 'new', title: parsed.title };
        store.push(book);
        return book;
      },
    };
    await createPage(api);

    const file = new File(['Kaixo'], 'liburu.txt', { type: 'text/plain' });
    const importZone = shadow.querySelector('component-import-file') as HTMLElement;
    importZone.dispatchEvent(
      new CustomEvent('files-selected', { detail: { files: [file] }, bubbles: true, composed: true })
    );

    await waitFor(() => shadow.querySelectorAll('component-library-book-card').length === 1);
    expect(importedFormat).to.equal('txt');
    expect(cardShadow()?.querySelector('h2')?.textContent).to.equal('Fitxategia');
  });

  it('imports markdown files with the md format', async () => {
    const store: Book[] = [];
    let importedFormat: BookFormat | undefined;
    const api: PageLibraryApi = {
      ...defaultApi(),
      getBooks: async () => [...store],
      importBook: async (parsed, format) => {
        importedFormat = format;
        const book: Book = { ...sampleBook, id: 'new', title: parsed.title };
        store.push(book);
        return book;
      },
    };
    await createPage(api);

    const file = new File(['# Kapitulua\n\nKaixo'], 'liburu.md', { type: 'text/markdown' });
    const importZone = shadow.querySelector('component-import-file') as HTMLElement;
    importZone.dispatchEvent(
      new CustomEvent('files-selected', { detail: { files: [file] }, bubbles: true, composed: true })
    );

    await waitFor(() => shadow.querySelectorAll('component-library-book-card').length === 1);
    expect(importedFormat).to.equal('md');
    expect(cardShadow()?.querySelector('h2')?.textContent).to.equal('Fitxategia');
  });

  it('passes sibling files to parseBook and imports epub books', async () => {
    const store: Book[] = [];
    let importedFormat: BookFormat | undefined;
    let receivedSiblings: File[] | undefined;
    const api: PageLibraryApi = {
      ...defaultApi(),
      getBooks: async () => [...store],
      parseBook: async (_file, siblings) => {
        receivedSiblings = siblings;
        return { title: 'Epub liburua', chapters: [{ title: '1', text: 'Kaixo' }] };
      },
      importBook: async (parsed, format) => {
        importedFormat = format;
        const book: Book = { ...sampleBook, id: 'new', title: parsed.title, format };
        store.push(book);
        return book;
      },
    };
    await createPage(api);

    const epub = new File(['epub'], 'liburua.epub', { type: 'application/epub+zip' });
    const image = new File(['png'], 'irudi.png', { type: 'image/png' });
    const importZone = shadow.querySelector('component-import-file') as HTMLElement;
    importZone.dispatchEvent(
      new CustomEvent('files-selected', {
        detail: { files: [epub, image] },
        bubbles: true,
        composed: true,
      })
    );

    await waitFor(() => shadow.querySelectorAll('component-library-book-card').length === 1);
    expect(importedFormat).to.equal('epub');
    expect(receivedSiblings).to.have.length(2);
  });

  it('imports a bulk zip as multiple books and shows a summary', async () => {
    const { default: JSZip } = await import('jszip');
    const zip = new JSZip();
    zip.file('lehena.txt', 'Kaixo mundua!');
    zip.file('bigarrena.md', '# Bigarrena\n\nEuskaraz');
    zip.file('gida.pdf', 'pdf');
    const blob = await zip.generateAsync({ type: 'blob' });
    const zipFile = new File([blob], 'lote.zip', { type: 'application/zip' });

    const store: Book[] = [];
    const api: PageLibraryApi = {
      ...defaultApi(),
      expandImportFiles,
      parseBook,
      getBooks: async () => [...store],
      importBook: async (parsed, format) => {
        const book: Book = { ...sampleBook, id: `b${store.length + 1}`, title: parsed.title, format };
        store.push(book);
        return book;
      },
    };
    await createPage(api);

    const importZone = shadow.querySelector('component-import-file') as HTMLElement;
    importZone.dispatchEvent(
      new CustomEvent('files-selected', {
        detail: { files: [zipFile] },
        bubbles: true,
        composed: true,
      })
    );

    await waitFor(() => shadow.querySelectorAll('component-library-book-card').length === 2);
    const summary = shadow.querySelector('p[aria-live="polite"]')?.textContent ?? '';
    expect(summary).to.include('Importados 2 libros');
    expect(summary).to.include('omitido 1 archivo');
    expect(cardShadow()?.querySelector('h2')?.textContent).to.equal('lehena');
  });

  it('isolates per-book parse errors and reports them', async () => {
    const store: Book[] = [];
    const api: PageLibraryApi = {
      ...defaultApi(),
      getBooks: async () => [...store],
      importBook: async (parsed, format) => {
        const book: Book = { ...sampleBook, id: 'b-ona', title: parsed.title, format };
        store.push(book);
        return book;
      },
      parseBook: async file => {
        if (file.name.endsWith('txarra.md')) {
          throw new Error('Ezin da irakurri');
        }
        return { title: file.name, chapters: [{ title: '1', text: 'Kaixo' }] };
      },
    };
    await createPage(api);

    const files = [new File(['Kaixo'], 'ona.txt'), new File(['txarra'], 'txarra.md')];
    const importZone = shadow.querySelector('component-import-file') as HTMLElement;
    importZone.dispatchEvent(
      new CustomEvent('files-selected', {
        detail: { files },
        bubbles: true,
        composed: true,
      })
    );

    await waitFor(() => (shadow.querySelector('p[aria-live="polite"]')?.textContent ?? '').includes('1 error'));
    const details = shadow.querySelector('details.errors') as HTMLDetailsElement;
    expect(details).to.not.be.null;
    expect(details.textContent).to.include('txarra.md: Ezin da irakurri');
    expect(shadow.querySelectorAll('component-library-book-card')).to.have.length(1);
  });

  it('deletes a book after confirmation', async () => {
    window.confirm = () => true;
    let deleted: string | undefined;
    const api: PageLibraryApi = {
      ...defaultApi(),
      getBooks: async () => [sampleBook],
      deleteBook: async id => {
        deleted = id;
      },
    };
    await createPage(api);
    await waitFor(() => shadow.querySelector('component-library-book-card') !== null);

    const deleteButton = cardButtons().find(button => button.textContent?.includes('Eliminar')) as HTMLButtonElement;
    deleteButton.click();

    await waitFor(() => deleted !== undefined);
    expect(deleted).to.equal('b1');
  });

  it('does not delete when confirmation is cancelled', async () => {
    window.confirm = () => false;
    let deleted = false;
    const api: PageLibraryApi = {
      ...defaultApi(),
      getBooks: async () => [sampleBook],
      deleteBook: async () => {
        deleted = true;
      },
    };
    await createPage(api);
    await waitFor(() => shadow.querySelector('component-library-book-card') !== null);

    const deleteButton = cardButtons().find(button => button.textContent?.includes('Eliminar')) as HTMLButtonElement;
    deleteButton.click();

    await new Promise(resolve => setTimeout(resolve, 50));
    expect(deleted).to.equal(false);
  });

  it('navigates to the reader on read-book', async () => {
    const api: PageLibraryApi = {
      ...defaultApi(),
      getBooks: async () => [sampleBook],
    };
    await createPage(api);
    await waitFor(() => shadow.querySelector('component-library-book-card') !== null);

    let navigation: { page: string; bookId: string } | undefined;
    element.addEventListener('page-navigation', (event: Event) => {
      navigation = (event as CustomEvent<{ page: string; bookId: string }>).detail;
    });

    const readButton = cardButtons().find(button => button.textContent?.includes('Leer')) as HTMLButtonElement;
    readButton.click();

    expect(navigation).to.deep.equal({ page: 'reading', bookId: 'b1' });
  });
});
