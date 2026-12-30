const fs = require('node:fs');
const path = require('node:path');
const { PNG } = require('pngjs');

const ROOT = path.resolve(__dirname, '..');
const RES_DIR = path.join(ROOT, 'android', 'app', 'src', 'main', 'res');
const SOURCE_ICON = path.join(ROOT, 'gh-pages', 'manifest', 'source-1024x1024.png');

const DENSITIES = [
  { name: 'mdpi', size: 48, splashLogo: 96 },
  { name: 'hdpi', size: 72, splashLogo: 144 },
  { name: 'xhdpi', size: 96, splashLogo: 192 },
  { name: 'xxhdpi', size: 144, splashLogo: 256 },
  { name: 'xxxhdpi', size: 192, splashLogo: 320 },
];

const resize = (src, width, height = width) => {
  const out = new PNG({ width, height });
  for (let y = 0; y < height; y++) {
    const syStart = Math.floor((y * src.height) / height);
    const syEnd = Math.max(syStart + 1, Math.floor(((y + 1) * src.height) / height));
    for (let x = 0; x < width; x++) {
      const sxStart = Math.floor((x * src.width) / width);
      const sxEnd = Math.max(sxStart + 1, Math.floor(((x + 1) * src.width) / width));
      let r = 0, g = 0, b = 0, a = 0, count = 0;
      for (let sy = syStart; sy < syEnd; sy++) {
        for (let sx = sxStart; sx < sxEnd; sx++) {
          const i = (sy * src.width + sx) << 2;
          r += src.data[i];
          g += src.data[i + 1];
          b += src.data[i + 2];
          a += src.data[i + 3];
          count++;
        }
      }
      const o = (y * width + x) << 2;
      out.data[o] = Math.round(r / count);
      out.data[o + 1] = Math.round(g / count);
      out.data[o + 2] = Math.round(b / count);
      out.data[o + 3] = Math.round(a / count);
    }
  }
  return out;
};

const applyCircleMask = png => {
  const cx = png.width / 2;
  const cy = png.height / 2;
  const radius = png.width / 2;
  for (let y = 0; y < png.height; y++) {
    for (let x = 0; x < png.width; x++) {
      const distance = Math.hypot(x + 0.5 - cx, y + 0.5 - cy);
      const coverage = Math.max(0, Math.min(1, radius - distance + 0.5));
      const o = (y * png.width + x) << 2;
      png.data[o + 3] = Math.round(png.data[o + 3] * coverage);
    }
  }
};

const compose = (width, height, background, layers) => {
  const canvas = new PNG({ width, height });
  for (let i = 0; i < width * height; i++) {
    const o = i << 2;
    canvas.data[o] = background[0];
    canvas.data[o + 1] = background[1];
    canvas.data[o + 2] = background[2];
    canvas.data[o + 3] = background[3];
  }

  for (const { png, x, y } of layers) {
    for (let py = 0; py < png.height; py++) {
      const dy = y + py;
      if (dy < 0 || dy >= height) continue;
      for (let px = 0; px < png.width; px++) {
        const dx = x + px;
        if (dx < 0 || dx >= width) continue;
        const s = (py * png.width + px) << 2;
        const sa = png.data[s + 3] / 255;
        if (sa === 0) continue;
        const d = (dy * width + dx) << 2;
        const da = canvas.data[d + 3] / 255;
        const outA = sa + da * (1 - sa);
        for (let c = 0; c < 3; c++) {
          canvas.data[d + c] = Math.round(
            (png.data[s + c] * sa + canvas.data[d + c] * da * (1 - sa)) / outA
          );
        }
        canvas.data[d + 3] = Math.round(outA * 255);
      }
    }
  }
  return canvas;
};

const writePng = (filePath, png) => {
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
  fs.writeFileSync(filePath, PNG.sync.write(png));
};

function generateAndroidIcons() {
  const source = PNG.sync.read(fs.readFileSync(SOURCE_ICON));
  const white = [255, 255, 255, 255];
  const transparent = [0, 0, 0, 0];

  for (const { name, size, splashLogo } of DENSITIES) {
    const mipmapDir = path.join(RES_DIR, `mipmap-${name}`);

    const launcher = resize(source, size);
    writePng(path.join(mipmapDir, 'ic_launcher.png'), launcher);

    const round = resize(source, size);
    applyCircleMask(round);
    writePng(path.join(mipmapDir, 'ic_launcher_round.png'), round);

    const foregroundSize = Math.round(size * 2.25);
    const innerSize = Math.round(foregroundSize * 0.66);
    const foreground = compose(
      foregroundSize,
      foregroundSize,
      transparent,
      [{ png: resize(source, innerSize), x: (foregroundSize - innerSize) >> 1, y: (foregroundSize - innerSize) >> 1 }]
    );
    writePng(path.join(mipmapDir, 'ic_launcher_foreground.png'), foreground);

    const drawableDirs = [`drawable-${name}`, `drawable-land-${name}`, `drawable-port-${name}`];
    if (name === 'mdpi') drawableDirs.push('drawable');

    for (const dirName of drawableDirs) {
      const splashPath = path.join(RES_DIR, dirName, 'splash.png');
      if (!fs.existsSync(splashPath)) continue;
      const splash = PNG.sync.read(fs.readFileSync(splashPath));
      const logoSize = Math.min(splashLogo, Math.round(Math.min(splash.width, splash.height) * 0.4));
      const icon = resize(source, logoSize);
      const updated = compose(
        splash.width,
        splash.height,
        white,
        [{ png: icon, x: (splash.width - logoSize) >> 1, y: (splash.height - logoSize) >> 1 }]
      );
      writePng(splashPath, updated);
    }
  }

  const backgroundPath = path.join(RES_DIR, 'values', 'ic_launcher_background.xml');
  const backgroundXml = '<?xml version="1.0" encoding="utf-8"?>\n<resources>\n    <color name="ic_launcher_background">#FFFFFF</color>\n</resources>\n';
  fs.writeFileSync(backgroundPath, backgroundXml);
  console.log('\x1b[32m[release]\x1b[0m Iconos de Android generados desde src/assets/hiztegi-icon.jpeg');
}

module.exports = { generateAndroidIcons };

if (require.main === module) {
  generateAndroidIcons();
}
