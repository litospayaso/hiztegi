import PageOptions from './pageOptions';
import './index';
import { accessibilityCheck, createComponent } from '../../shared/test-helper';
import { expect } from '@esm-bundle/chai';
import { DEFAULT_SETTINGS, SETTINGS_STORAGE_KEY } from '../../shared/settings';

describe('page-options Component Spec:', () => {
  let element: HTMLElement;
  let shadow: ShadowRoot;

  const clearSettings = (): void => {
    localStorage.removeItem(SETTINGS_STORAGE_KEY);
    const root = document.documentElement;
    root.removeAttribute('data-theme');
    Array.from(root.style).forEach(prop => {
      if (prop.startsWith('--hzt-app-')) root.style.removeProperty(prop);
    });
  };

  beforeEach(() => {
    clearSettings();
  });

  afterEach(() => {
    if (element?.isConnected) {
      document.body.removeChild(element);
    }
    clearSettings();
  });

  const createPage = async (): Promise<void> => {
    const component = await createComponent({
      class: PageOptions,
      name: 'page-options',
    });
    shadow = component.shadow;
    element = component.element;
  };

  const buttons = (): HTMLButtonElement[] => Array.from(shadow.querySelectorAll('button'));
  const buttonByText = (text: string): HTMLButtonElement | undefined =>
    buttons().find(button => button.textContent?.trim() === text);

  it('should contain shadow root', async () => {
    await createPage();
    expect(shadow).to.not.be.undefined;
  });

  it('should be accessible', async () => {
    await createPage();
    const result = await accessibilityCheck(element);
    expect(result.length).to.be.equal(0);
  });

  it('renders theme options', async () => {
    await createPage();
    expect(buttonByText('Claro')).to.not.be.undefined;
    expect(buttonByText('Oscuro')).to.not.be.undefined;
    expect(buttonByText('Amoled')).to.not.be.undefined;
    expect(buttonByText('Nord')).to.not.be.undefined;
  });

  it('changes and persists theme', async () => {
    await createPage();
    buttonByText('Amoled')?.click();
    await (element as unknown as PageOptions).updateComplete;
    expect(document.documentElement.dataset.theme).to.equal('amoled');
    const stored = JSON.parse(localStorage.getItem(SETTINGS_STORAGE_KEY) ?? '{}');
    expect(stored.theme).to.equal('amoled');
  });

  it('changes font size and applies it', async () => {
    await createPage();
    const input = shadow.querySelector('#font-size') as HTMLInputElement;
    input.value = '18';
    input.dispatchEvent(new Event('input'));
    await (element as unknown as PageOptions).updateComplete;
    expect(document.documentElement.style.getPropertyValue('--hzt-app-size-body').trim()).to.equal('18px');
    const stored = JSON.parse(localStorage.getItem(SETTINGS_STORAGE_KEY) ?? '{}');
    expect(stored.fontSizePx).to.equal(18);
  });

  it('toggles underline for a category and applies it', async () => {
    await createPage();
    const unknownSection = shadow.querySelector('[data-category="unknown"]') as HTMLElement;
    const underlineToggle = Array.from(unknownSection.querySelectorAll('.toggle')).find(
      label => label.textContent?.trim() === 'Subrayado'
    )?.querySelector('input') as HTMLInputElement;
    underlineToggle.click();
    await (element as unknown as PageOptions).updateComplete;
    expect(document.documentElement.style.getPropertyValue('--hzt-app-unknown-decoration').trim()).to.equal('underline');
    const stored = JSON.parse(localStorage.getItem(SETTINGS_STORAGE_KEY) ?? '{}');
    expect(stored.highlights.unknown.underline).to.equal(true);
  });

  it('changes highlight color for a category', async () => {
    await createPage();
    const unknownSection = shadow.querySelector('[data-category="unknown"]') as HTMLElement;
    const redSwatch = Array.from(unknownSection.querySelectorAll('.swatch')).find(
      b => (b as HTMLButtonElement).getAttribute('aria-label') === 'Rojo'
    ) as HTMLButtonElement;
    redSwatch.click();
    await (element as unknown as PageOptions).updateComplete;
    expect(document.documentElement.style.getPropertyValue('--hzt-app-mark').trim()).to.equal('#d8202a');
    const stored = JSON.parse(localStorage.getItem(SETTINGS_STORAGE_KEY) ?? '{}');
    expect(stored.highlights.unknown.color).to.equal('#d8202a');
  });

  it('resets to defaults', async () => {
    await createPage();
    buttonByText('Nord')?.click();
    await (element as unknown as PageOptions).updateComplete;
    buttonByText('Restablecer valores por defecto')?.click();
    await (element as unknown as PageOptions).updateComplete;
    expect(document.documentElement.dataset.theme).to.equal(DEFAULT_SETTINGS.theme);
    const stored = JSON.parse(localStorage.getItem(SETTINGS_STORAGE_KEY) ?? '{}');
    expect(stored.theme).to.equal(DEFAULT_SETTINGS.theme);
  });

  it('matches word text color to the theme when Sin color is selected in dark themes', async () => {
    for (const theme of ['Oscuro', 'Amoled', 'Nord']) {
      await createPage();
      buttonByText(theme)?.click();
      await (element as unknown as PageOptions).updateComplete;
      for (const category of ['opendata', 'verb']) {
        const noneSwatch = shadow.querySelector(`[data-category="${category}"] .swatch--none`) as HTMLButtonElement;
        noneSwatch.click();
      }
      await (element as unknown as PageOptions).updateComplete;
      const root = document.documentElement;
      const ink = getComputedStyle(root).getPropertyValue('--hzt-app-ink').trim();
      expect(root.style.getPropertyValue('--hzt-app-on-opendata').trim()).to.equal('var(--hzt-app-ink)');
      expect(root.style.getPropertyValue('--hzt-app-on-verb').trim()).to.equal('var(--hzt-app-ink)');
      expect(getComputedStyle(root).getPropertyValue('--hzt-app-on-opendata').trim()).to.equal(ink);
      expect(getComputedStyle(root).getPropertyValue('--hzt-app-on-verb').trim()).to.equal(ink);
      const result = await accessibilityCheck(element);
      expect(result.length).to.equal(0);
      if (element?.isConnected) document.body.removeChild(element);
      clearSettings();
    }
  });

  it('keeps theme-default swatch independent of custom highlight colors', async () => {
    await createPage();
    const unknownSection = shadow.querySelector('[data-category="unknown"]') as HTMLElement;
    const redSwatch = Array.from(unknownSection.querySelectorAll('.swatch')).find(
      b => (b as HTMLButtonElement).getAttribute('aria-label') === 'Rojo'
    ) as HTMLButtonElement;
    redSwatch.click();
    await (element as unknown as PageOptions).updateComplete;
    const themeSwatch = unknownSection.querySelector('.swatch--theme') as HTMLButtonElement;
    const bg = getComputedStyle(themeSwatch).backgroundImage;
    expect(bg).to.include('rgb(255, 214, 10)');
    expect(bg).to.not.include('rgb(216, 32, 42)');
  });

  it('shows a contrast-independent ring on the selected swatch', async () => {
    await createPage();
    const selected = shadow.querySelector('[data-category="unknown"] .swatch[aria-pressed="true"]') as HTMLButtonElement;
    expect(selected).to.not.be.undefined;
    expect(getComputedStyle(selected).boxShadow).to.include('rgb(0, 0, 0)');
    expect(getComputedStyle(selected).boxShadow).to.include('rgb(255, 255, 255)');
  });
});
