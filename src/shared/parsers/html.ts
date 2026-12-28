import type { ChapterBlock, ParsedBook, ParsedChapter } from '../types';
import {
  AssetCollector,
  createSiblingResolver,
  resolveImageBlock,
  textFromBlocks,
} from './assets';
import { chaptersFromBlocks, titleFromFileName } from './txt';

const IGNORED_TAGS = new Set(['script', 'style', 'nav']);

const baseForFile = (name: string): string => {
  const dir = name.replace(/\\/g, '/').split('/').slice(0, -1).join('/');
  return `https://base.local/${dir}/`;
};

export const parseHtml = async (file: File, siblings: File[] = []): Promise<ParsedBook> => {
  const text = await file.text();
  const document = new DOMParser().parseFromString(text, 'text/html');
  const body = document.body;
  const collector = new AssetCollector();
  const options = {
    base: baseForFile(file.name),
    resolveLocal: createSiblingResolver(siblings),
    collector,
  };

  const collectNodeBlocks = async (root: Node): Promise<ChapterBlock[]> => {
    const blocks: ChapterBlock[] = [];
    let buffer: string[] = [];

    const flush = (): void => {
      const content = buffer.join('').replace(/\s*\n\s*/g, ' ').trim();
      if (content !== '') {
        blocks.push({ type: 'text', text: content });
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
      const tag = element.tagName.toLocaleLowerCase();
      if (IGNORED_TAGS.has(tag)) {
        return;
      }
      if (tag === 'img') {
        flush();
        const block = await resolveImageBlock(
          element.getAttribute('src') ?? '',
          element.getAttribute('alt') ?? '',
          options
        );
        if (block) {
          blocks.push(block);
        }
        return;
      }
      for (const child of Array.from(node.childNodes)) {
        await visit(child);
      }
    };

    await visit(root);
    flush();
    return blocks;
  };

  const chapters: ParsedChapter[] = [];
  let currentTitle: string | null = null;
  let blocks: ChapterBlock[] = [];

  const flushChapter = (): void => {
    if (currentTitle === null) {
      return;
    }
    chapters.push({
      title: currentTitle,
      text: textFromBlocks(blocks),
      blocks,
    });
    currentTitle = null;
    blocks = [];
  };

  const startChapter = (title: string): void => {
    if (currentTitle !== null) {
      flushChapter();
    }
    currentTitle = title;
  };

  for (const node of Array.from(body.childNodes)) {
    if (node.nodeType === Node.ELEMENT_NODE) {
      const element = node as HTMLElement;
      const tag = element.tagName.toLocaleLowerCase();
      if (tag === 'h1' || tag === 'h2') {
        startChapter(element.textContent?.trim() ?? '');
        continue;
      }
      blocks.push(...(await collectNodeBlocks(element)));
    } else if (node.nodeType === Node.TEXT_NODE) {
      const content = (node.textContent ?? '').replace(/\s*\n\s*/g, ' ').trim();
      if (content !== '') {
        blocks.push({ type: 'text', text: content });
      }
    }
  }

  flushChapter();

  return {
    title: titleFromFileName(file.name),
    chapters: chapters.length > 0 ? chapters : chaptersFromBlocks(blocks),
    assets: collector.assets,
  };
};
