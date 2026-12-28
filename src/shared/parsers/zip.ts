import JSZip from 'jszip';
import type { BookFormat } from '../types';
import { mimeFromPath } from './assets';
import { getBookFormat } from './format';

export const MAX_ZIP_BYTES = 100 * 1024 * 1024;
export const MAX_ZIP_ENTRIES = 2000;
export const MAX_ZIP_TOTAL_UNCOMPRESSED_BYTES = 100 * 1024 * 1024;
export const MAX_BOOK_ENTRY_BYTES = 25 * 1024 * 1024;

export interface ImportCandidate {
  file: File;
  format: BookFormat;
  siblings: File[];
  source: string;
}

export interface ExpandImportResult {
  candidates: ImportCandidate[];
  skipped: string[];
  errors: string[];
}

interface ZipEntryLike {
  _data?: { uncompressedSize?: number };
}

const SUPPORTED_BOOK_FORMATS = new Set<BookFormat>(['txt', 'md', 'html', 'epub']);

const normalizePath = (path: string): string => path.replace(/\\/g, '/').replace(/^\.\//, '');

const isIgnoredPath = (path: string): boolean =>
  path.startsWith('__MACOSX/') || path.split('/').some(part => part.startsWith('.'));

const isZipFile = (name: string): boolean => name.split('.').pop()?.toLocaleLowerCase() === 'zip';

const isResourceFile = (path: string): boolean => mimeFromPath(path) !== undefined;

const messageFrom = (err: unknown): string => (err instanceof Error ? err.message : String(err));

export const expandImportFiles = async (files: File[]): Promise<ExpandImportResult> => {
  const looseFiles = files.filter(file => !isZipFile(file.name));
  const candidates: ImportCandidate[] = [];
  const skipped: string[] = [];
  const errors: string[] = [];
  const zipPools: (File[] | undefined)[] = [];
  const found: { file: File; format: BookFormat; source: string; zipIndex: number }[] = [];

  for (const [order, file] of files.entries()) {
    if (!isZipFile(file.name)) {
      if (isResourceFile(file.name)) {
        continue;
      }
      let format: BookFormat | undefined;
      try {
        format = getBookFormat(file.name);
      } catch {
        skipped.push(file.name);
        continue;
      }
      if (!format || !SUPPORTED_BOOK_FORMATS.has(format)) {
        skipped.push(file.name);
        continue;
      }
      found.push({ file, format, source: file.name, zipIndex: -1 });
      continue;
    }

    const label = file.name;
    if (file.size > MAX_ZIP_BYTES) {
      errors.push(`${label}: ZIP demasiado grande`);
      continue;
    }
    let zip: JSZip;
    try {
      zip = await JSZip.loadAsync(await file.arrayBuffer());
    } catch (err) {
      errors.push(`${label}: ${messageFrom(err)}`);
      continue;
    }

    const entries = Object.values(zip.files).filter(entry => !entry.dir && !isIgnoredPath(entry.name));
    if (entries.length > MAX_ZIP_ENTRIES) {
      errors.push(`${label}: demasiados archivos (máximo ${MAX_ZIP_ENTRIES})`);
      continue;
    }

    const declaredTotal = entries.reduce(
      (total, entry) => total + ((entry as unknown as ZipEntryLike)._data?.uncompressedSize ?? 0),
      0
    );
    if (declaredTotal > MAX_ZIP_TOTAL_UNCOMPRESSED_BYTES) {
      errors.push(`${label}: contenido descomprimido demasiado grande`);
      continue;
    }

    const pool: File[] = [];
    let actualTotal = 0;
    let exceeded = false;
    for (const entry of entries) {
      const path = normalizePath(entry.name);
      const resource = isResourceFile(path);
      let format: BookFormat | undefined;
      if (!resource) {
        try {
          format = getBookFormat(path);
        } catch {
          skipped.push(`${label}/${path}`);
          continue;
        }
        if (!format || !SUPPORTED_BOOK_FORMATS.has(format)) {
          skipped.push(`${label}/${path}`);
          continue;
        }
      }

      const blob = await entry.async('blob');
      actualTotal += blob.size;
      if (actualTotal > MAX_ZIP_TOTAL_UNCOMPRESSED_BYTES) {
        exceeded = true;
        break;
      }
      const entryFile = new File([blob], path, { type: blob.type || undefined });
      pool.push(entryFile);
      if (!resource && format && blob.size <= MAX_BOOK_ENTRY_BYTES) {
        found.push({ file: entryFile, format, source: `${label}/${path}`, zipIndex: order });
      } else if (!resource && format) {
        errors.push(`${label}/${path}: archivo demasiado grande`);
      }
    }

    if (exceeded) {
      errors.push(`${label}: contenido descomprimido demasiado grande`);
      continue;
    }
    zipPools[order] = pool;
  }

  for (const item of found) {
    const ownPool = item.zipIndex >= 0 ? (zipPools[item.zipIndex] ?? []) : [];
    const otherPools = zipPools
      .filter((pool, index): pool is File[] => pool !== undefined && index !== item.zipIndex)
      .flat();
    const loosePool = item.zipIndex >= 0 ? looseFiles : [];
    candidates.push({
      file: item.file,
      format: item.format,
      siblings: [...ownPool, ...loosePool, ...otherPools],
      source: item.source,
    });
  }

  return { candidates, skipped, errors };
};
