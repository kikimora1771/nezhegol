/**
 * Замена оставшихся <img src="assets/images/products/..."> на <picture>
 */
import fs from 'fs';

const PROJECT_DIR = 'C:/Users/kiril/OneDrive/Документы/nezhegol-new';
const FILES = ['catalog.html', 'index.html', 'about.html'];

const PRODUCT_IMAGES = {
  'smetana-15-500': 'Сметана 15% поли-пак 0,5 кг',
  'smetana-20-500': 'Сметана 20% поли-пак 0,5 кг',
  'smetana-15-300': 'Сметана 15% ПС 300 гр «Утро в Шебекино»',
  'smetana-20-300': 'Сметана 20% ПС 300 гр «Утро в Шебекино»',
  'curd-5-400': 'Творог 5% фас. 400 гр п/контейнер',
  'curd-9-400': 'Творог 9% 400 гр п/контейнер',
  'curd-18-200': 'Творог 18% 200 гр «Утро в Шебекино»',
  'curd-5-5kg': 'Творог 5% весовой пакет 5 кг',
  'curd-9-5kg': 'Творог 9% весовой 5 кг пакет',
  'curd-18-10kg': 'Творог 18% весовой 10 кг пакет',
  'butter-72-180': 'Масло крестьянское 72,5% 180г',
  'butter-72-5kg': 'Масло 72,5% 5 кг монолит',
  'butter-82-10kg': 'Масло 82,5% 10 кг монолит',
  'kefir-25-1kg': 'Кефир 2,5% поли-пак 1кг',
  'kefir-iodine-1kg': 'Кефир йод 2,5% 1кг «Утро в Шебекино»',
  'kefir-35-1kg': 'Кефир 3,5% поли-пак 1кг',
  'milk-25-1l': 'Молоко 2,5% поли-пак 1 л',
  'milk-iodine-1l': 'Молоко йод 2,5% 1л «Утро в Шебекино»',
  'milk-25-500ml': 'Молоко 2,5% поли-пак 0,5 л',
  'smetana-20-plate': 'Сметана 20% пластинка'
};

function createPictureTag(filename, alt, loading = 'lazy', extraAttrs = '') {
  const base = `assets/images/products/optimized/${filename}`;
  return `<picture>
  <source type="image/avif" srcset="${base}.avif">
  <source type="image/webp" srcset="${base}.webp">
  <img src="${base}.jpg" alt="${alt}" loading="${loading}"${extraAttrs}>
</picture>`;
}

function processFile(filepath) {
  let html = fs.readFileSync(filepath, 'utf-8');
  let changed = 0;

  // Заменяем все оставшиеся <img src="assets/images/products/..."> на <picture>
  Object.entries(PRODUCT_IMAGES).forEach(([filename, alt]) => {
    const oldSrc = `assets/images/products/${filename}.jpg`;
    const optimizedSrc = `assets/images/products/optimized/${filename}.jpg`;
    
    // Паттерн 1: src="assets/images/products/filename.jpg" (оригинал)
    const regex1 = new RegExp(
      `<img([^>]*?)src="${oldSrc.replace('.', '\\.')}"([^>]*?)alt="${alt.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}"([^>]*?)>`,
      'g'
    );
    
    // Паттерн 2: src="assets/images/products/optimized/filename.jpg" (уже оптимизированный, но без picture)
    const regex2 = new RegExp(
      `<img([^>]*?)src="${optimizedSrc.replace('.', '\\.')}"([^>]*?)alt="${alt.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}"([^>]*?)>`,
      'g'
    );

    const pictureTag = createPictureTag(filename, alt, 'lazy', '$1$2$3');
    
    const before1 = html;
    html = html.replace(regex1, pictureTag);
    if (html !== before1) changed++;
    
    const before2 = html;
    html = html.replace(regex2, pictureTag);
    if (html !== before2) changed++;
  });

  if (changed > 0) {
    fs.writeFileSync(filepath, html, 'utf-8');
    console.log(`  ✓ ${path.basename(filepath)}: заменено ${changed} изображений`);
  } else {
    console.log(`  - ${path.basename(filepath)}: изменений нет`);
  }
}

import path from 'path';

console.log('=== Замена оставшихся <img> на <picture> ===\n');
FILES.forEach(f => processFile(path.join(PROJECT_DIR, f)));
console.log('\n=== Готово ===');