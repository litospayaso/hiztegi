import { expect } from '@esm-bundle/chai';
import JSZip from 'jszip';
import { parseEpub } from './epub';

const CONTAINER_XML = `<?xml version="1.0"?>
<container version="1.0" xmlns="urn:oasis:names:tc:opendocument:xmlns:container">
  <rootfiles>
    <rootfile full-path="OEBPS/content.opf" media-type="application/oebps-package+xml"/>
  </rootfiles>
</container>`;

const OPF_XML = `<?xml version="1.0"?>
<package xmlns="http://www.idpf.org/2007/opf" version="2.0">
  <metadata xmlns:dc="http://purl.org/dc/elements/1.1/"><dc:title>Proba liburua</dc:title></metadata>
  <manifest>
    <item id="c1" href="text/at1.xhtml" media-type="application/xhtml+xml"/>
    <item id="img1" href="images/irudi.png" media-type="image/png"/>
  </manifest>
  <spine><itemref idref="c1"/></spine>
</package>`;

const CHAPTER_XHTML = `<?xml version="1.0"?>
<html xmlns="http://www.w3.org/1999/xhtml">
  <body>
    <h1>Lehen kapitulua</h1>
    <p>Aurrekoa <img src="../images/irudi.png" alt="irudi polita"/> Ondorengoa</p>
  </body>
</html>`;

const makeEpub = async (): Promise<File> => {
  const zip = new JSZip();
  zip.file('META-INF/container.xml', CONTAINER_XML);
  zip.file('OEBPS/content.opf', OPF_XML);
  zip.file('OEBPS/text/at1.xhtml', CHAPTER_XHTML);
  zip.file('OEBPS/images/irudi.png', new Uint8Array([137, 80, 78, 71, 1, 2]));
  const blob = await zip.generateAsync({ type: 'blob' });
  return new File([blob], 'proba.epub', { type: 'application/epub+zip' });
};

describe('epub parser Spec:', () => {
  it('extracts chapters and embedded images with their relative paths resolved', async () => {
    const book = await parseEpub(await makeEpub());

    expect(book.title).to.equal('Proba liburua');
    expect(book.chapters).to.have.length(1);
    expect(book.chapters[0].title).to.equal('Lehen kapitulua');
    expect(book.chapters[0].text).to.equal('Aurrekoa\n\nOndorengoa');

    const blocks = book.chapters[0].blocks ?? [];
    expect(blocks).to.have.length(3);
    expect(blocks[0]).to.deep.equal({ type: 'text', text: 'Aurrekoa' });
    expect(blocks[1]).to.include({ type: 'image', alt: 'irudi polita' });
    expect(blocks[2]).to.deep.equal({ type: 'text', text: 'Ondorengoa' });

    expect(book.assets).to.have.length(1);
    expect(book.assets?.[0].mimeType).to.equal('image/png');
    expect(book.assets?.[0].blob.size).to.equal(6);
    expect((blocks[1] as { assetId?: string }).assetId).to.equal(book.assets?.[0].id);
  });

  it('rejects files without META-INF/container.xml', async () => {
    const zip = new JSZip();
    zip.file('OEBPS/content.opf', OPF_XML);
    const blob = await zip.generateAsync({ type: 'blob' });
    let error: Error | undefined;
    try {
      await parseEpub(new File([blob], 'txarra.epub'));
    } catch (err) {
      error = err as Error;
    }
    expect(error?.message).to.include('container.xml');
  });
});
