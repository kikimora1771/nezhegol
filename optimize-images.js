/**
 * Оптимизация изображений для веба
 * Запуск: node optimize-images.js
 * Требует: npm install sharp
 */

const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

const inputDir = path.join(__dirname, 'assets', 'images', 'products');
const outputDir = path.join(__dirname, 'assets', 'images', 'products', 'optimized');

const TARGET_WIDTH = 800; // макс. ширина для каталога
const HERO_WIDTH = 1200;  // для героя
const QUALITY = 80;       // JPEG quality
const AVIF_QUALITY = 50;  // AVIF quality

async function optimize() {
  if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
  }

  const files = fs.readdirSync(inputDir).filter(f => /\.(jpg|jpeg|png)$/i.test(f));

  console.log(`Найдено файлов: ${files.length}`);
  console.log('Оптимизация...\n');

  for (const file of files) {
    const inputPath = path.join(inputDir, file);
    const baseName = path.parse(file).name;

    try {
      // 1. WebP версия (основная для веба)
      await sharp(inputPath)
        .resize(TARGET_WIDTH, null, { withoutEnlargement: true })
        .webp({ quality: QUALITY })
        .toFile(path.join(outputDir, `${baseName}.webp`));

      // 2. AVIF версия (современный формат, меньше размер)
      await sharp(inputPath)
        .resize(TARGET_WIDTH, null, { withoutEnlargement: true })
        .avif({ quality: AVIF_QUALITY })
        .toFile(path.join(outputDir, `${baseName}.avif`));

      // 3. Оптимизированный JPEG (fallback)
      await sharp(inputPath)
        .resize(TARGET_WIDTH, null, { withoutEnlargement: true })
        .jpeg({ quality: QUALITY, progressive: true, mozjpeg: true })
        .toFile(path.join(outputDir, `${baseName}.jpg`));

      // 4. Версия для героя (больше)
      if (file === 'milk-25-1l.jpg') {
        await sharp(inputPath)
          .resize(HERO_WIDTH, null, { withoutEnlargement: true })
          .webp({ quality: 85 })
          .toFile(path.join(outputDir, `${baseName}-hero.webp`));
      }

      const originalSize = fs.statSync(inputPath).size;
      const optimizedSize = fs.statSync(path.join(outputDir, `${baseName}.webp`)).size;
      const savings = ((1 - optimizedSize / originalSize) * 100).toFixed(1);

      console.log(`✓ ${file}: ${(originalSize / 1024 / 1024).toFixed(2)} MB → ${(optimizedSize / 1024).toFixed(0)} KB (экономия ${savings}%)`);
    } catch (err) {
      console.error(`✗ ${file}: ${err.message}`);
    }
  }

  console.log('\nГотово! Оптимизированные изображения в:', outputDir);
  console.log('\nДля использования в HTML добавьте <picture> с source type="image/avif", type="image/webp", fallback img.');
}

optimize().catch(console.error);