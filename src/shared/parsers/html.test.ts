import { expect } from '@esm-bundle/chai';
import { parseHtml } from './html';
import { normalizeImageHref } from './assets';

const FIXTURE_URL = new URL('./__fixtures__/sample.html', import.meta.url);

const makeFile = (name: string, text: string): File =>
  new File([text], name, { type: 'text/html' });

const loadFixture = async (): Promise<string> => {
  const response = await fetch(FIXTURE_URL);
  expect(response.ok).to.equal(true);
  return response.text();
};

describe('html parser Spec:', () => {
  it('splits the sample fixture into chapters from h1/h2 headings', async () => {
    const text = await loadFixture();
    const book = await parseHtml(makeFile('sample.html', text));

    expect(book.chapters.map(chapter => chapter.title)).to.deep.equal([
      'Lehenengo kapitulua',
      'Bigarren kapitulua',
      'Hirugarren kapitulua',
    ]);
  });

  it('preserves paragraphs and strips tags from the text', async () => {
    const text = await loadFixture();
    const book = await parseHtml(makeFile('sample.html', text));

    expect(book.chapters[0].text.split('\n\n')).to.deep.equal([
      'Paragrafoa bat da.',
      'Bigarren paragrafoa.',
    ]);
    expect(book.chapters[2].text).to.include('Laugarren paragrafoa.');
  });

  it('flattens inline tags to plain text', async () => {
    const book = await parseHtml(
      makeFile('inline.html', '<html><body><p>Kaixo <b>mundua</b> <i>handia</i></p></body></html>')
    );

    expect(book.chapters[0].text).to.equal('Kaixo mundua handia');
  });

  it('falls back to 15-paragraph chapters when there are no headings', async () => {
    const paragraphs = Array.from(
      { length: 32 },
      (_, index) => `<p>Paragrafoa ${String(index + 1).padStart(2, '0')}</p>`
    );
    const book = await parseHtml(makeFile('plano.html', `<html><body>${paragraphs.join('')}</body></html>`));

    expect(book.chapters).to.have.length(3);
    expect(book.chapters[0].text.split('\n\n')).to.have.length(15);
    expect(book.chapters[2].text.split('\n\n')).to.have.length(2);
  });

  it('derives the title from the file name without the extension', async () => {
    const book = await parseHtml(makeFile('Nire Liburua.html', '<html><body><p>Kaixo</p></body></html>'));
    expect(book.title).to.equal('Nire Liburua');
  });

  it('handles an empty file as a single empty chapter', async () => {
    const book = await parseHtml(makeFile('hutsa.html', ''));
    expect(book.chapters).to.have.length(1);
    expect(book.chapters[0].text).to.equal('');
  });

  it('collects inline images and resolves local files from siblings', async () => {
    const image = new File([new Uint8Array([137, 80, 78, 71])], 'irudi.png', { type: 'image/png' });
    const book = await parseHtml(
      makeFile(
        'liburua.html',
        '<html><body><h1>Lehena</h1><p>Aurrekoa <img src="irudi.png" alt="irudi polita"> Ondorengoa</p></body></html>'
      ),
      [image]
    );

    const blocks = book.chapters[0].blocks ?? [];
    expect(blocks).to.have.length(3);
    expect(blocks[0]).to.deep.equal({ type: 'text', text: 'Aurrekoa' });
    expect(blocks[1].type).to.equal('image');
    expect(blocks[1]).to.include({ alt: 'irudi polita' });
    expect(blocks[2]).to.deep.equal({ type: 'text', text: 'Ondorengoa' });
    expect(book.assets).to.have.length(1);
    expect(book.assets?.[0].mimeType).to.equal('image/png');
    expect(book.assets?.[0].blob.size).to.equal(4);
    expect((blocks[1] as { assetId?: string }).assetId).to.equal(book.assets?.[0].id);
  });

  it('keeps external and data image urls without storing assets', async () => {
    const dataUrl = 'data:image/png;base64,iVBORw0KGgo=';
    const book = await parseHtml(
      makeFile(
        'irudiak.html',
        `<html><body><h1>Lehena</h1><img src="https://adibide.eus/argazkia.jpg" alt="kanpokoa"><img src="${dataUrl}" alt="barnekoa"></body></html>`
      )
    );

    const blocks = book.chapters[0].blocks ?? [];
    expect(blocks).to.deep.equal([
      { type: 'image', src: 'https://adibide.eus/argazkia.jpg', alt: 'kanpokoa' },
      { type: 'image', src: dataUrl, alt: 'barnekoa' },
    ]);
    expect(book.assets ?? []).to.have.length(0);
  });

  it('rejects unsafe image hrefs', () => {
    expect(normalizeImageHref('javascript:alert(1)')).to.be.equal(undefined);
    expect(normalizeImageHref('data:text/html,<script>alert(1)</script>')).to.be.equal(undefined);
  });
});
