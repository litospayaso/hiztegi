import { expect } from '@esm-bundle/chai';
import JSZip from 'jszip';
import { expandImportFiles, MAX_ZIP_ENTRIES } from './zip';
import { parseBook } from './index';

const PNG_BYTES = new Uint8Array([137, 80, 78, 71, 1, 2]);

const makeZip = async (
  entries: Record<string, string | Uint8Array>,
  name = 'lote.zip'
): Promise<File> => {
  const zip = new JSZip();
  Object.entries(entries).forEach(([path, content]) => zip.file(path, content));
  const blob = await zip.generateAsync({ type: 'blob' });
  return new File([blob], name, { type: 'application/zip' });
};

const makeEpubBytes = async (): Promise<Uint8Array> => {
  const zip = new JSZip();
  zip.file(
    'META-INF/container.xml',
    `<container version="1.0" xmlns="urn:oasis:names:tc:opendocument:xmlns:container"><rootfiles><rootfile full-path="OEBPS/content.opf" media-type="application/oebps-package+xml"/></rootfiles></container>`
  );
  zip.file(
    'OEBPS/content.opf',
    `<package xmlns="http://www.idpf.org/2007/opf" version="2.0"><metadata xmlns:dc="http://purl.org/dc/elements/1.1/"><dc:title>Proba liburua</dc:title></metadata><manifest><item id="c1" href="at1.xhtml" media-type="application/xhtml+xml"/></manifest><spine><itemref idref="c1"/></spine></package>`
  );
  zip.file('OEBPS/at1.xhtml', `<html xmlns="http://www.w3.org/1999/xhtml"><body><p>Kaixo</p></body></html>`);
  return zip.generateAsync({ type: 'uint8array' });
};

describe('zip parser Spec:', () => {
  it('expands supported entries as independent book candidates and ignores system files', async () => {
    const zip = new JSZip();
    zip.file('liburuak/lehena.txt', 'Kaixo mundua!');
    zip.file('liburuak/bigarrena.md', 'Bigarren liburua');
    zip.file('web/orria.html', '<html><body><p>Orria</p></body></html>');
    zip.file('liburuak/proba.epub', await makeEpubBytes());
    zip.file('liburuak/irudi.png', PNG_BYTES);
    zip.folder('hutsa/');
    zip.file('__MACOSX/._lehena.txt', 'junk');
    zip.file('.DS_Store', 'junk');
    zip.file('docs/gida.pdf', 'pdf');
    const blob = await zip.generateAsync({ type: 'blob' });
    const result = await expandImportFiles([new File([blob], 'lote.zip')]);

    expect(result.errors).to.deep.equal([]);
    expect(result.candidates.map(candidate => candidate.format)).to.deep.equal([
      'txt',
      'md',
      'html',
      'epub',
    ]);
    expect(result.candidates.map(candidate => candidate.source)).to.deep.equal([
      'lote.zip/liburuak/lehena.txt',
      'lote.zip/liburuak/bigarrena.md',
      'lote.zip/web/orria.html',
      'lote.zip/liburuak/proba.epub',
    ]);
    expect(result.skipped).to.deep.equal(['lote.zip/docs/gida.pdf']);
    expect(result.candidates[0].siblings.map(file => file.name)).to.include('liburuak/lehena.txt');

    const txtBook = await parseBook(result.candidates[0].file, result.candidates[0].siblings);
    expect(txtBook.title).to.equal('lehena');
    const epubBook = await parseBook(result.candidates[3].file, result.candidates[3].siblings);
    expect(epubBook.title).to.equal('Proba liburua');
  });

  it('resolves images relative to the entry folder inside the zip', async () => {
    const zipFile = await makeZip({
      'kapitulu/irakurri.md': 'Aurretik\n\n![argazkia](irudiak/arg.png)\n\nOndoren',
      'kapitulu/irudiak/arg.png': PNG_BYTES,
    });
    const { candidates, skipped, errors } = await expandImportFiles([zipFile]);
    expect(errors).to.deep.equal([]);
    expect(skipped).to.deep.equal([]);
    expect(candidates).to.have.length(1);

    const book = await parseBook(candidates[0].file, candidates[0].siblings);
    expect(book.title).to.equal('irakurri');
    expect(book.assets).to.have.length(1);
    expect(book.assets?.[0].mimeType).to.equal('image/png');
    expect(book.chapters[0].blocks?.[1]).to.include({
      type: 'image',
      alt: 'argazkia',
      assetId: book.assets?.[0].id,
    });
  });

  it('keeps loose files and reports corrupt zips without aborting', async () => {
    const loose = new File(['Kaixo'], 'liburu.txt', { type: 'text/plain' });
    const broken = new File(['ez da zip bat'], 'txarra.zip');
    const result = await expandImportFiles([broken, loose]);

    expect(result.candidates).to.have.length(1);
    expect(result.candidates[0].source).to.equal('liburu.txt');
    expect(result.candidates[0].format).to.equal('txt');
    expect(result.skipped).to.deep.equal([]);
    expect(result.errors).to.have.length(1);
    expect(result.errors[0]).to.include('txarra.zip');
  });

  it('rejects zips with too many entries', async () => {
    const entries: Record<string, string> = {};
    for (let index = 0; index < MAX_ZIP_ENTRIES + 1; index += 1) {
      entries[`f${index}.txt`] = 'a';
    }
    const zipFile = await makeZip(entries, 'handia.zip');
    const result = await expandImportFiles([zipFile]);

    expect(result.candidates).to.deep.equal([]);
    expect(result.errors).to.have.length(1);
    expect(result.errors[0]).to.include('demasiados archivos');
  });
});
