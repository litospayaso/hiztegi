import type { ParsedBook } from '../types';
import { parseEpub } from './epub';
import { parseHtml } from './html';
import { parseMarkdown } from './markdown';
import { parseTxt } from './txt';

export { getBookFormat } from './format';
export { expandImportFiles } from './zip';
export type { ExpandImportResult, ImportCandidate } from './zip';

const getExtension = (name: string): string => name.split('.').pop()?.toLocaleLowerCase() ?? '';

export const parseBook = async (file: File, siblings: File[] = []): Promise<ParsedBook> => {
  const extension = getExtension(file.name);
  switch (extension) {
    case 'txt':
      return parseTxt(file);
    case 'md':
    case 'markdown':
      return parseMarkdown(file, siblings);
    case 'html':
    case 'htm':
      return parseHtml(file, siblings);
    case 'epub':
      return parseEpub(file);
    case 'pdf':
      throw new Error(`Parser for "${extension}" is not implemented yet`);
    default:
      throw new Error(`Unsupported file format: "${extension}"`);
  }
};
