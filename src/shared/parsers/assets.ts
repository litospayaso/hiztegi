import type { ChapterBlock, ParsedAsset } from '../types';

export const MAX_ASSET_BYTES = 10 * 1024 * 1024;
const MAX_DATA_URL_LENGTH = Math.ceil(MAX_ASSET_BYTES * 1.4);
const DATA_IMAGE_RE = /^data:image\/[a-z0-9.+-]+(?:;[^,]*)?,/i;
const BASE_HOST = 'base.local';

const MIME_BY_EXT: Record<string, string> = {
  png: 'image/png',
  jpg: 'image/jpeg',
  jpeg: 'image/jpeg',
  gif: 'image/gif',
  webp: 'image/webp',
  svg: 'image/svg+xml',
  bmp: 'image/bmp',
  avif: 'image/avif',
  ico: 'image/x-icon',
};

export const mimeFromPath = (path: string): string | undefined => {
  const ext = path.split('.').pop()?.toLocaleLowerCase() ?? '';
  return MIME_BY_EXT[ext];
};

export type NormalizedImage =
  | { kind: 'external'; value: string }
  | { kind: 'data'; value: string }
  | { kind: 'local'; value: string };

export const normalizeImageHref = (
  rawHref: string,
  base = `https://${BASE_HOST}/`
): NormalizedImage | undefined => {
  const href = rawHref.trim().replace(/^<|>$/g, '');
  if (href === '') {
    return undefined;
  }
  if (DATA_IMAGE_RE.test(href)) {
    return href.length <= MAX_DATA_URL_LENGTH ? { kind: 'data', value: href } : undefined;
  }
  let url: URL;
  try {
    url = new URL(href, base);
  } catch {
    return undefined;
  }
  if (url.host === BASE_HOST) {
    let path: string;
    try {
      path = decodeURIComponent(url.pathname).replace(/^\/+/, '');
    } catch {
      return undefined;
    }
    return path === '' ? undefined : { kind: 'local', value: path };
  }
  if (url.protocol === 'http:' || url.protocol === 'https:') {
    return { kind: 'external', value: url.href };
  }
  return undefined;
};

export class AssetCollector {
  readonly assets: ParsedAsset[] = [];
  private readonly byKey = new Map<string, string>();

  get(key: string): string | undefined {
    return this.byKey.get(key);
  }

  add(blob: Blob, key?: string): string | undefined {
    const cached = key ? this.byKey.get(key) : undefined;
    if (cached) {
      return cached;
    }
    if (blob.size === 0 || blob.size > MAX_ASSET_BYTES) {
      return undefined;
    }
    const mimeType = blob.type.startsWith('image/') ? blob.type : key ? mimeFromPath(key) : undefined;
    if (!mimeType) {
      return undefined;
    }
    const id = crypto.randomUUID();
    const normalizedBlob = blob.type === mimeType ? blob : new Blob([blob], { type: mimeType });
    this.assets.push({ id, mimeType, blob: normalizedBlob });
    if (key) {
      this.byKey.set(key, id);
    }
    return id;
  }
}

export interface ImageResolutionOptions {
  base?: string;
  resolveLocal?: (path: string) => Promise<Blob | undefined> | Blob | undefined;
  collector: AssetCollector;
}

export const resolveImageBlock = async (
  href: string,
  alt: string,
  options: ImageResolutionOptions
): Promise<ChapterBlock | undefined> => {
  const normalized = normalizeImageHref(href, options.base);
  if (!normalized) {
    return undefined;
  }
  if (normalized.kind !== 'local') {
    return { type: 'image', src: normalized.value, alt };
  }
  const existing = options.collector.get(normalized.value);
  if (existing) {
    return { type: 'image', assetId: existing, alt };
  }
  const blob = await options.resolveLocal?.(normalized.value);
  if (!blob) {
    return undefined;
  }
  const assetId = options.collector.add(blob, normalized.value);
  return assetId ? { type: 'image', assetId, alt } : undefined;
};

export const createSiblingResolver = (files: File[]): ((path: string) => File | undefined) => {
  const byPath = new Map<string, File>();
  for (const file of files) {
    const path = file.name.replace(/\\/g, '/').replace(/^\.\//, '');
    byPath.set(path, file);
    const baseName = path.split('/').pop();
    if (baseName && !byPath.has(baseName)) {
      byPath.set(baseName, file);
    }
  }
  return (path: string) => byPath.get(path) ?? byPath.get(path.split('/').pop() ?? '');
};

export const textFromBlocks = (blocks: ChapterBlock[]): string =>
  blocks
    .filter((block): block is Extract<ChapterBlock, { type: 'text' }> => block.type === 'text')
    .map(block => block.text)
    .filter(text => text !== '')
    .join('\n\n');
