import JSZip from 'jszip';
import type { ChapterBlock, ParsedBook, ParsedChapter } from '../types';
import { AssetCollector, resolveImageBlock, textFromBlocks } from './assets';

const CONTENT_MEDIA_TYPES = new Set(['application/xhtml+xml', 'text/html', 'text/xml', 'application/xml']);
const BLOCK_TAGS = new Set([
  'P',
  'DIV',
  'H1',
  'H2',
  'H3',
  'H4',
  'H5',
  'H6',
  'LI',
  'BLOCKQUOTE',
  'SECTION',
  'ARTICLE',
  'BR',
  'UL',
  'OL',
  'TABLE',
  'TR',
]);
const IGNORED_TAGS = new Set(['SCRIPT', 'STYLE', 'NAV']);

const resolveZipPath = (baseDir: string, href: string): string => {
  const url = new URL(href, `https://base.local/${baseDir}/`);
  return decodeURIComponent(url.pathname).replace(/^\/+/, '');
};

const isContentDocument = (mediaType: string, href: string): boolean =>
  CONTENT_MEDIA_TYPES.has(mediaType) || /\.(x?html?|xml)$/i.test(href);

interface ContentParseOptions {
  base: string;
  resolveLocal: (path: string) => Promise<Blob | undefined>;
  collector: AssetCollector;
}

const parseContentDocument = async (
  content: string,
  options: ContentParseOptions
): Promise<{ title: string; blocks: ChapterBlock[] }> => {
  const doc = new DOMParser().parseFromString(content, 'text/html');
  const body = doc.body;
  if (!body) {
    return { title: '', blocks: content.trim() ? [{ type: 'text', text: content.trim() }] : [] };
  }

  const headingElement = body.querySelector('h1, h2, h3');
  const heading = headingElement?.textContent?.trim() ?? '';
  headingElement?.remove();
  const blocks: ChapterBlock[] = [];
  let buffer: string[] = [];

  const flush = (): void => {
    const text = buffer.join('').replace(/[ \t]+/g, ' ').replace(/\s*\n\s*/g, '\n').trim();
    if (text !== '') {
      blocks.push({ type: 'text', text });
    }
    buffer = [];
  };

  const visit = async (node: Node): Promise<void> => {
    if (node.nodeType === Node.TEXT_NODE) {
      buffer.push(node.textContent ?? '');
      return;
    }
    if (node.nodeType !== Node.ELEMENT_NODE) {
      return;
    }
    const element = node as HTMLElement;
    const tag = element.tagName.toLocaleUpperCase();
    if (IGNORED_TAGS.has(tag)) {
      return;
    }
    if (tag === 'IMG' || tag === 'IMAGE') {
      flush();
      const href =
        element.getAttribute('src') ??
        element.getAttribute('xlink:href') ??
        element.getAttribute('href') ??
        '';
      const block = await resolveImageBlock(href, element.getAttribute('alt') ?? '', options);
      if (block) {
        blocks.push(block);
      }
      return;
    }
    for (const child of Array.from(node.childNodes)) {
      await visit(child);
    }
    if (BLOCK_TAGS.has(tag)) {
      flush();
    }
  };

  await visit(body);
  flush();

  return { title: heading, blocks };
};

export const parseEpub = async (file: File): Promise<ParsedBook> => {
  const zip = await JSZip.loadAsync(await file.arrayBuffer());

  const containerXml = await zip.file('META-INF/container.xml')?.async('string');
  if (!containerXml) {
    throw new Error('Invalid EPUB: missing META-INF/container.xml');
  }
  const containerDoc = new DOMParser().parseFromString(containerXml, 'application/xml');
  const rootfilePath = Array.from(containerDoc.getElementsByTagName('rootfile'))
    .map(rootfile => rootfile.getAttribute('full-path'))
    .find(Boolean);
  if (!rootfilePath) {
    throw new Error('Invalid EPUB: no rootfile found in container.xml');
  }

  const opfXml = await zip.file(rootfilePath)?.async('string');
  if (!opfXml) {
    throw new Error(`Invalid EPUB: missing OPF file "${rootfilePath}"`);
  }
  const opfDoc = new DOMParser().parseFromString(opfXml, 'application/xml');
  const opfDir = rootfilePath.split('/').slice(0, -1).join('/');

  const title =
    opfDoc.getElementsByTagNameNS('http://purl.org/dc/elements/1.1/', 'title')[0]?.textContent?.trim() ||
    file.name.replace(/\.[^.]+$/, '').trim() ||
    'Untitled';

  const manifest = new Map<string, { href: string; mediaType: string }>();
  Array.from(opfDoc.getElementsByTagName('item')).forEach(item => {
    const id = item.getAttribute('id');
    const href = item.getAttribute('href');
    const mediaType = item.getAttribute('media-type') ?? '';
    if (id && href) {
      manifest.set(id, { href, mediaType });
    }
  });

  const spine: { href: string; mediaType: string }[] = [];
  Array.from(opfDoc.getElementsByTagName('itemref')).forEach(itemref => {
    const idref = itemref.getAttribute('idref');
    const item = idref ? manifest.get(idref) : undefined;
    if (item) {
      spine.push(item);
    }
  });

  const collector = new AssetCollector();
  const chapters: ParsedChapter[] = [];
  for (const { href, mediaType } of spine) {
    if (!isContentDocument(mediaType, href)) {
      continue;
    }
    const path = resolveZipPath(opfDir, href);
    const content = await zip.file(path)?.async('string');
    if (content === undefined) {
      continue;
    }
    const parsed = await parseContentDocument(content, {
      base: `https://base.local/${path}`,
      resolveLocal: async localPath => zip.file(localPath)?.async('blob'),
      collector,
    });
    chapters.push({
      title: parsed.title || String(chapters.length + 1),
      text: textFromBlocks(parsed.blocks),
      blocks: parsed.blocks,
    });
  }

  return { title, chapters, assets: collector.assets };
};
