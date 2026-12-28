import type { ChapterBlock, ParsedBook, ParsedChapter } from '../types';
import {
  AssetCollector,
  createSiblingResolver,
  resolveImageBlock,
  textFromBlocks,
} from './assets';
import { chaptersFromBlocks, titleFromFileName } from './txt';

const HEADING_RE = /^(#{1,6})\s+(.*)$/;
const FENCE_RE = /^(?:```|~~~)/;
const BLOCKQUOTE_RE = /^>\s?/;
const LIST_MARKER_RE = /^\s*(?:[-*+]|\d+[.)])\s+/;
const HR_RE = /^\s*(?:-{3,}|\*{3,}|_{3,})\s*$/;
const IMAGE_INLINE_RE = /!\[([^\]]*)\]\((<[^>]+>|[^)\s]+)(?:\s+"[^"]*")?\)/g;

const stripInline = (line: string): string =>
  line
    .replace(/!\[[^\]]*\]\([^)]*\)/g, '')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/`([^`]+)`/g, '$1')
    .replace(/\*\*([^*]+)\*\*/g, '$1')
    .replace(/__([^_]+)__/g, '$1')
    .replace(/\*([^*]+)\*/g, '$1')
    .replace(/_([^_]+)_/g, '$1')
    .replace(/~~([^~]+)~~/g, '$1')
    .trim();

const baseForFile = (name: string): string => {
  const dir = name.replace(/\\/g, '/').split('/').slice(0, -1).join('/');
  return `https://base.local/${dir}/`;
};

export const parseMarkdown = async (file: File, siblings: File[] = []): Promise<ParsedBook> => {
  const text = await file.text();
  const lines = text.split('\n');
  const collector = new AssetCollector();
  const options = {
    base: baseForFile(file.name),
    resolveLocal: createSiblingResolver(siblings),
    collector,
  };

  const chapters: ParsedChapter[] = [];
  let currentTitle: string | null = null;
  let blocks: ChapterBlock[] = [];
  let inFence = false;
  let breakParagraph = false;

  const appendLine = (lineBlocks: ChapterBlock[]): void => {
    for (const block of lineBlocks) {
      const last = blocks[blocks.length - 1];
      if (!breakParagraph && block.type === 'text' && last?.type === 'text') {
        blocks[blocks.length - 1] = { type: 'text', text: `${last.text}\n${block.text}` };
      } else {
        blocks.push(block);
      }
      breakParagraph = false;
    }
  };

  const parseLine = async (rawLine: string): Promise<ChapterBlock[]> => {
    const result: ChapterBlock[] = [];
    const cleaned = rawLine.replace(BLOCKQUOTE_RE, '').replace(LIST_MARKER_RE, '');
    let lastIndex = 0;
    IMAGE_INLINE_RE.lastIndex = 0;
    let match: RegExpExecArray | null;
    while ((match = IMAGE_INLINE_RE.exec(cleaned)) !== null) {
      const before = stripInline(cleaned.slice(lastIndex, match.index));
      if (before !== '') {
        result.push({ type: 'text', text: before });
      }
      const alt = match[1] ?? '';
      const href = (match[2] ?? '').replace(/^<|>$/g, '');
      const image = await resolveImageBlock(href, alt, options);
      if (image) {
        result.push(image);
      }
      lastIndex = match.index + match[0].length;
    }
    const after = stripInline(cleaned.slice(lastIndex));
    if (after !== '') {
      result.push({ type: 'text', text: after });
    }
    return result;
  };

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

  for (const rawLine of lines) {
    const trimmed = rawLine.trim();

    if (!inFence && FENCE_RE.test(trimmed)) {
      inFence = true;
      continue;
    }
    if (inFence) {
      if (FENCE_RE.test(trimmed)) {
        inFence = false;
      } else {
        appendLine([{ type: 'text', text: rawLine }]);
      }
      continue;
    }

    if (trimmed === '') {
      breakParagraph = true;
      continue;
    }

    const heading = HEADING_RE.exec(rawLine);
    if (heading !== null) {
      const level = heading[1].length;
      if (level <= 2) {
        startChapter(stripInline(heading[2]));
      } else {
        const content = stripInline(heading[2]);
        if (content !== '') {
          appendLine([{ type: 'text', text: content }]);
        }
      }
      continue;
    }

    if (HR_RE.test(trimmed)) {
      continue;
    }

    appendLine(await parseLine(rawLine));
  }

  flushChapter();

  return {
    title: titleFromFileName(file.name),
    chapters: chapters.length > 0 ? chapters : chaptersFromBlocks(blocks),
    assets: collector.assets,
  };
};
