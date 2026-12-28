export type ThemeName = 'day' | 'night' | 'amoled' | 'nord';

export type HighlightCategory = 'known' | 'unknown' | 'opendata' | 'verb';

export type HighlightColor = 'theme' | 'none' | string;

export interface HighlightStyle {
  color: HighlightColor;
  bold: boolean;
  italic: boolean;
  underline: boolean;
}

export interface Settings {
  theme: ThemeName;
  highlights: Record<HighlightCategory, HighlightStyle>;
  fontFamily: string;
  fontSizePx: number;
}

export const SETTINGS_STORAGE_KEY = 'hiztegi-settings';

export const FONT_OPTIONS: { value: string; label: string }[] = [
  { value: "'Noto Sans', system-ui, -apple-system, 'Segoe UI', Arial, sans-serif", label: 'Noto Sans' },
  { value: "system-ui, -apple-system, 'Segoe UI', Arial, sans-serif", label: 'Sistema' },
  { value: "Georgia, 'Times New Roman', serif", label: 'Serif' },
  { value: "'JetBrains Mono', ui-monospace, 'SF Mono', Consolas, monospace", label: 'Monoespaciada' },
];

export const PALETTE_COLORS: { value: string; label: string; on: string }[] = [
  { value: '#ffd60a', label: 'Amarillo', on: '#1b150d' },
  { value: '#f28c28', label: 'Naranja', on: '#1b150d' },
  { value: '#2f8f83', label: 'Verde azulado', on: '#1b150d' },
  { value: '#4ec9b0', label: 'Menta', on: '#0c0a07' },
  { value: '#1f4ed8', label: 'Azul', on: '#ffffff' },
  { value: '#d8202a', label: 'Rojo', on: '#ffffff' },
  { value: '#b86bff', label: 'Violeta', on: '#1b150d' },
  { value: '#7a7a7a', label: 'Gris', on: '#000000' },
];

export const DEFAULT_SETTINGS: Settings = {
  theme: 'day',
  highlights: {
    known: { color: 'none', bold: true, italic: false, underline: false },
    unknown: { color: 'theme', bold: false, italic: false, underline: false },
    opendata: { color: 'theme', bold: false, italic: false, underline: false },
    verb: { color: 'theme', bold: false, italic: false, underline: false },
  },
  fontFamily: FONT_OPTIONS[0].value,
  fontSizePx: 14,
};

const isObject = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null;

const isTheme = (value: unknown): value is ThemeName =>
  value === 'day' || value === 'night' || value === 'amoled' || value === 'nord';

const sanitizeHighlight = (value: unknown, fallback: HighlightStyle): HighlightStyle => {
  if (!isObject(value)) return { ...fallback };
  const color = typeof value.color === 'string' ? value.color : fallback.color;
  const bold = typeof value.bold === 'boolean' ? value.bold : fallback.bold;
  const italic = typeof value.italic === 'boolean' ? value.italic : fallback.italic;
  const underline = typeof value.underline === 'boolean' ? value.underline : fallback.underline;
  return { color, bold, italic, underline };
};

export const sanitizeSettings = (value: unknown): Settings => {
  if (!isObject(value)) return structuredClone(DEFAULT_SETTINGS);
  const highlightsValue = isObject(value.highlights) ? value.highlights : {};
  return {
    theme: isTheme(value.theme) ? value.theme : DEFAULT_SETTINGS.theme,
    highlights: {
      known: sanitizeHighlight(highlightsValue.known, DEFAULT_SETTINGS.highlights.known),
      unknown: sanitizeHighlight(highlightsValue.unknown, DEFAULT_SETTINGS.highlights.unknown),
      opendata: sanitizeHighlight(highlightsValue.opendata, DEFAULT_SETTINGS.highlights.opendata),
      verb: sanitizeHighlight(highlightsValue.verb, DEFAULT_SETTINGS.highlights.verb),
    },
    fontFamily:
      typeof value.fontFamily === 'string' && value.fontFamily.length > 0
        ? value.fontFamily
        : DEFAULT_SETTINGS.fontFamily,
    fontSizePx:
      typeof value.fontSizePx === 'number' && Number.isFinite(value.fontSizePx)
        ? Math.min(28, Math.max(10, Math.round(value.fontSizePx)))
        : DEFAULT_SETTINGS.fontSizePx,
  };
};

export const loadSettings = (): Settings => {
  try {
    const raw = localStorage.getItem(SETTINGS_STORAGE_KEY);
    if (!raw) return structuredClone(DEFAULT_SETTINGS);
    return sanitizeSettings(JSON.parse(raw));
  } catch {
    return structuredClone(DEFAULT_SETTINGS);
  }
};

export const saveSettings = (settings: Settings): void => {
  localStorage.setItem(SETTINGS_STORAGE_KEY, JSON.stringify(settings));
};

const paletteOnColor = (color: string): string => {
  const found = PALETTE_COLORS.find(c => c.value.toLowerCase() === color.toLowerCase());
  if (found) return found.on;
  const hex = color.replace('#', '');
  if (hex.length === 6) {
    const r = parseInt(hex.slice(0, 2), 16);
    const g = parseInt(hex.slice(2, 4), 16);
    const b = parseInt(hex.slice(4, 6), 16);
    const luma = 0.299 * r + 0.587 * g + 0.114 * b;
    return luma > 150 ? '#1b150d' : '#ffffff';
  }
  return '#1b150d';
};

const setOrClear = (root: HTMLElement, name: string, value: string | null): void => {
  if (value === null) {
    root.style.removeProperty(name);
  } else {
    root.style.setProperty(name, value);
  }
};

type CategoryVars = { bg: string; on: string; shadow: string; weight: string; style: string; decoration: string };

const categoryVarNames = (category: HighlightCategory): CategoryVars => {
  switch (category) {
    case 'known':
      return {
        bg: '--hzt-app-mark-known',
        on: '--hzt-app-on-mark-known',
        shadow: '--hzt-app-mark-known-shadow',
        weight: '--hzt-app-known-weight',
        style: '--hzt-app-known-style',
        decoration: '--hzt-app-known-decoration',
      };
    case 'unknown':
      return {
        bg: '--hzt-app-mark',
        on: '--hzt-app-on-mark',
        shadow: '--hzt-app-mark-shadow',
        weight: '--hzt-app-unknown-weight',
        style: '--hzt-app-unknown-style',
        decoration: '--hzt-app-unknown-decoration',
      };
    case 'opendata':
      return {
        bg: '--hzt-app-opendata',
        on: '--hzt-app-on-opendata',
        shadow: '--hzt-app-opendata-shadow',
        weight: '--hzt-app-opendata-weight',
        style: '--hzt-app-opendata-style',
        decoration: '--hzt-app-opendata-decoration',
      };
    case 'verb':
      return {
        bg: '--hzt-app-verb',
        on: '--hzt-app-on-verb',
        shadow: '--hzt-app-verb-shadow',
        weight: '--hzt-app-verb-weight',
        style: '--hzt-app-verb-style',
        decoration: '--hzt-app-verb-decoration',
      };
  }
};

const applyHighlight = (root: HTMLElement, category: HighlightCategory, style: HighlightStyle): void => {
  const vars = categoryVarNames(category);

  if (style.color === 'theme') {
    setOrClear(root, vars.bg, null);
    setOrClear(root, vars.on, null);
    setOrClear(root, vars.shadow, null);
  } else if (style.color === 'none') {
    setOrClear(root, vars.bg, 'transparent');
    setOrClear(root, vars.on, 'var(--hzt-app-ink)');
    setOrClear(root, vars.shadow, 'none');
  } else {
    setOrClear(root, vars.bg, style.color);
    setOrClear(root, vars.on, paletteOnColor(style.color));
    setOrClear(root, vars.shadow, '2px 2px 0 var(--hzt-shadow)');
  }

  setOrClear(root, vars.weight, style.bold ? '700' : '400');
  setOrClear(root, vars.style, style.italic ? 'italic' : 'normal');
  setOrClear(root, vars.decoration, style.underline ? 'underline' : 'none');
};

export const applySettings = (settings: Settings): void => {
  const root = document.documentElement;
  root.dataset.theme = settings.theme;

  root.style.setProperty('--hzt-app-font-body', settings.fontFamily);
  root.style.setProperty('--hzt-app-size-body', `${settings.fontSizePx}px`);
  const titleSize = Math.max(16, Math.round(settings.fontSizePx * 1.57));
  const displaySize = Math.max(20, Math.round(settings.fontSizePx * 2));
  root.style.setProperty('--hzt-app-size-title', `${titleSize}px`);
  root.style.setProperty('--hzt-app-size-display', `${displaySize}px`);

  (['known', 'unknown', 'opendata', 'verb'] as HighlightCategory[]).forEach(category => {
    applyHighlight(root, category, settings.highlights[category]);
  });
};

export const initSettings = (): Settings => {
  const settings = loadSettings();
  applySettings(settings);
  return settings;
};

export const resetSettings = (): Settings => {
  const settings = structuredClone(DEFAULT_SETTINGS);
  saveSettings(settings);
  // Clear any inline overrides we may have set.
  const root = document.documentElement;
  const props = [
    '--hzt-app-font-body', '--hzt-app-size-body', '--hzt-app-size-title', '--hzt-app-size-display',
    '--hzt-app-mark', '--hzt-app-on-mark', '--hzt-app-mark-shadow', '--hzt-app-unknown-weight', '--hzt-app-unknown-style', '--hzt-app-unknown-decoration',
    '--hzt-app-mark-known', '--hzt-app-on-mark-known', '--hzt-app-mark-known-shadow', '--hzt-app-known-weight', '--hzt-app-known-style', '--hzt-app-known-decoration',
    '--hzt-app-opendata', '--hzt-app-on-opendata', '--hzt-app-opendata-shadow', '--hzt-app-opendata-weight', '--hzt-app-opendata-style', '--hzt-app-opendata-decoration',
    '--hzt-app-verb', '--hzt-app-on-verb', '--hzt-app-verb-shadow', '--hzt-app-verb-weight', '--hzt-app-verb-style', '--hzt-app-verb-decoration',
  ];
  props.forEach(p => root.style.removeProperty(p));
  applySettings(settings);
  return settings;
};
