import { tokenize } from './tokenizer';
import type { ChapterBlock } from './types';

export type ImageBlock = Extract<ChapterBlock, { type: 'image' }>;

export type ReaderSegment =
  | { kind: 'text'; text: string }
  | { kind: 'image'; block: ImageBlock };

export const segmentsFromBlocks = (blocks?: ChapterBlock[], text = ''): ReaderSegment[] => {
  if (!blocks || blocks.length === 0) {
    return text === '' ? [] : [{ kind: 'text', text }];
  }
  const segments: ReaderSegment[] = [];
  for (const block of blocks) {
    if (block.type === 'text') {
      if (block.text !== '') {
        segments.push({ kind: 'text', text: block.text });
      }
    } else {
      segments.push({ kind: 'image', block });
    }
  }
  return segments;
};

export const paginateSegments = (segments: ReaderSegment[], pageSize = 100): ReaderSegment[][] => {
  const size = Math.max(1, Math.floor(pageSize));
  const pages: ReaderSegment[][] = [];
  let page: ReaderSegment[] = [];
  let wordCount = 0;

  for (const segment of segments) {
    if (segment.kind === 'image') {
      if (wordCount >= size && page.length > 0) {
        pages.push(page);
        page = [];
        wordCount = 0;
      }
      page.push(segment);
      continue;
    }
    const tokens = tokenize(segment.text);
    let start = 0;
    for (let index = 0; index < tokens.length; index += 1) {
      if (tokens[index].type === 'word') {
        wordCount += 1;
        if (wordCount >= size) {
          const chunk = tokens.slice(start, index + 1).map(token => token.text).join('');
          if (chunk !== '') {
            page.push({ kind: 'text', text: chunk });
          }
          pages.push(page);
          page = [];
          wordCount = 0;
          start = index + 1;
        }
      }
    }
    if (start < tokens.length) {
      page.push({ kind: 'text', text: tokens.slice(start).map(token => token.text).join('') });
    }
  }

  if (page.length > 0) {
    pages.push(page);
  }
  return pages.length > 0 ? pages : [[]];
};

export const countChapterPages = (
  blocks: ChapterBlock[] | undefined,
  text: string,
  pageSize = 100
): number => paginateSegments(segmentsFromBlocks(blocks, text), pageSize).length;
