import { expect } from '@esm-bundle/chai';
import { countChapterPages, paginateSegments, segmentsFromBlocks } from './pagination';

describe('pagination Spec:', () => {
  it('falls back to text when no blocks are provided', () => {
    expect(segmentsFromBlocks(undefined, 'etxe liburu')).to.deep.equal([
      { kind: 'text', text: 'etxe liburu' },
    ]);
  });

  it('splits text and images across pages using word count', () => {
    const blocks = [
      { type: 'text' as const, text: 'etxe liburu' },
      { type: 'image' as const, src: 'https://x.eus/a.png', alt: 'a' },
      { type: 'text' as const, text: 'ura mendi' },
    ];
    const pages = paginateSegments(segmentsFromBlocks(blocks), 2);
    expect(pages).to.have.length(2);
    expect(pages[0]).to.deep.equal([{ kind: 'text', text: 'etxe liburu' }]);
    expect(pages[1]).to.deep.equal([
      { kind: 'image', block: blocks[1] },
      { kind: 'text', text: 'ura mendi' },
    ]);
  });

  it('counts pages consistently with chapter blocks', () => {
    const blocks = [
      { type: 'text' as const, text: 'etxe liburu ura mendi' },
      { type: 'image' as const, src: 'https://x.eus/a.png', alt: 'a' },
    ];
    expect(countChapterPages(blocks, 'etxe liburu ura mendi', 2)).to.equal(3);
  });
});
