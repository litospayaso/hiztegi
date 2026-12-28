import type { BookFormat } from '../types';

const getExtension = (name: string): string => name.split('.').pop()?.toLocaleLowerCase() ?? '';

export const getBookFormat = (fileName: string): BookFormat => {
  const extension = getExtension(fileName);
  switch (extension) {
    case 'txt':
      return 'txt';
    case 'md':
    case 'markdown':
      return 'md';
    case 'html':
    case 'htm':
      return 'html';
    case 'epub':
      return 'epub';
    case 'pdf':
      return 'pdf';
    default:
      throw new Error(`Unsupported file format: "${extension}"`);
  }
};
