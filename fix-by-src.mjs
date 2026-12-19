/**
 * Замена по src атрибуту (независимо от alt)
 */
import fs from 'fs';
import path from 'path';

const html = fs.readFileSync(path.join('C:/Users/kiril/OneDrive/Документы/nezhegol-new', 'catalog.html'), 'utf-8');

// Маппинг src filename -> {alt, оптимизированный путь}
const IMAGE_MAP = {
  'smetana-15-500': { alt: 'Сметана 15% поли-пак 0,5 кг' },
  'smetana-20-500': { alt: 'Сметана 20% поли-пак 0,5 кг' },
  'smetana-15-300': { alt: 'Сметана 15% ПС 300 гр «Утро в Шебекино»' },
  'smetana-20-300': { alt: 'Сметана 20% ПС 300 гр «Утро в Шебекино»' },
  'curd-5-400': { alt: 'Творог 5% 400г п/контейнер' },
  'curd-9-400': { alt: 'Творог 9% 400г п/контейнер' },
  'curd-18-200': { alt: 'Творог 18% 200г «Утро в Шебекино»' },
  'curd-5-5kg': { alt: 'Творог 5% весовой пакет 5 кг' },
  'curd-9-5kg': { alt: 'Творог 9% весовой 5 кг пакет' },
  'curd-18-10kg': { alt: 'Творог 18% весовой 10 кг пакет' },
  'butter-72-180': { alt: 'Масло крестьянское 72,5% 180г' },
  'butter-72-5kg': { alt: 'Масло 72,5% 5 кг монолит' },
  'butter-82-10kg': { alt: 'Масло 82,5% 10 кг монолит' },
  'kefir-25-1kg': { alt: 'Кефир 2,5% поли-пак 1кг' },
  'kefir-iodine-1kg': { alt: 'Кефир йод 2,5% 1кг «Утро в Шебекино»' },
  'kefir-35-1kg': { alt: 'Кефир 3,5% поли-пак 1кг' },
  'milk-25-1l': { alt: 'Молоко 2,5% поли-пак 1 л' },
  'milk-iodine-1l': { alt: 'Молоко йод 2,5% 1л «Утро в Шебекино»' },
  'milk-25-500ml': { alt: 'Молоко 2,5% поли-пак 0,5 л' },
  'smetana-20-plate': { alt: 'Сметана 20% пластинка' }
};

let newHtml = html;
let replaced = 0;

// Проходим по всем ключам
Object.entries(IMAGE_MAP).forEach(([filename, { alt }]) => {
  const srcPattern = `assets/images/products/${filename}.jpg`;
  
  // Регулярка: <img ... src="этот_путь" ...>
  const regex = new RegExp(
    `<img([^>]*?)src="${srcPattern.replace('.', '\\.')}"([^>]*?)>`,
    'g'
  );
  
  const pictureTag = `<picture>
  <source type="image/avif" srcset="assets/images/products/optimized/${filename}.avif">
  <source type="image/webp" srcset="assets/images/products/optimized/${filename}.webp">
  <img src="assets/images/products/optimized/${filename}.jpg" alt="${alt}" loading="lazy"$1$2>
</picture>`;
  
  const before = newHtml;
  newHtml = newHtml.replace(regex, pictureTag);
  if (newHtml !== before) {
    const count = (before.match(regex) || []).length;
    replaced += count;
    console.log(`  ✓ ${filename}: ${count} замена`);
  }
});

// Также обрабатываем уже оптимизированные пути
Object.keys(IMAGE_MAP).forEach(filename => {
  const srcPattern = `assets/images/products/optimized/${filename}.jpg`;
  const regex = new RegExp(
    `<img([^>]*?)src="${srcPattern.replace('.', '\\.')}"([^>]*?)>`,
    'g'
  );
  const alt = IMAGE_MAP[filename].alt;
  const pictureTag = `<picture>
  <source type="image/avif" srcset="assets/images/products/optimized/${filename}.avif">
  <source type="image/webp" srcset="assets/images/products/optimized/${filename}.webp">
  <img src="assets/images/products/optimized/${filename}.jpg" alt="${alt}" loading="lazy"$1$2>
</picture>`;
  newHtml = newHtml.replace(regex, pictureTag);
});

fs.writeFileSync(path.join('C:/Users/kiril/OneDrive/Документы/nezhegol-new', 'catalog.html'), newHtml, 'utf-8');
console.log(`\nГотово. Всего заменено: ${replaced} (по оригинальным путям) + оптимизированные пути`);