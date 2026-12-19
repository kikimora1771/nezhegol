/**
 * Полная замена ВСЕХ <img class="card__image" src="assets/images/products/..."> на <picture>
 */
import fs from 'fs';
import path from 'path';

const html = fs.readFileSync(path.join('C:/Users/kiril/OneDrive/Документы/nezhegol-new', 'catalog.html'), 'utf-8');

// Маппинг filename -> alt (из Excel)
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

// Проходим по всем товарам и заменяем
let newHtml = html;
let totalReplaced = 0;

Object.entries(PRODUCT_IMAGES).forEach(([filename, alt]) => {
  const oldSrc = `assets/images/products/${filename}.jpg`;
  const newSrc = `assets/images/products/optimized/${filename}.jpg`;
  
  // Ищем точный <img> с этим src
  const escapedSrc = oldSrc.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const escapedAlt = alt.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  
  // Регулярка для <img ... src="..." ... alt="...">
  const regex = new RegExp(
    `<img([^>]*?)src="${escapedSrc}"([^>]*?)alt="${escapedAlt}"([^>]*?)>`,
    'g'
  );
  
  const pictureTag = `<picture>
  <source type="image/avif" srcset="assets/images/products/optimized/${filename}.avif">
  <source type="image/webp" srcset="assets/images/products/optimized/${filename}.webp">
  <img src="assets/images/products/optimized/${filename}.jpg" alt="${alt}" loading="lazy"$1$2$3>
</picture>`;
  
  const before = newHtml;
  newHtml = newHtml.replace(regex, pictureTag);
  const count = (before.match(regex) || []).length;
  if (count > 0) {
    totalReplaced += count;
    console.log(`  ✓ ${filename}: ${count} замена`);
  }
});

// Также заменяем уже оптимизированные пути без picture
Object.keys(PRODUCT_IMAGES).forEach(filename => {
  const optimizedSrc = `assets/images/products/optimized/${filename}.jpg`;
  const escapedSrc = optimizedSrc.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const regex = new RegExp(
    `<img([^>]*?)src="${escapedSrc}"([^>]*?)>`,
    'g'
  );
  const pictureTag = `<picture>
  <source type="image/avif" srcset="assets/images/products/optimized/${filename}.avif">
  <source type="image/webp" srcset="assets/images/products/optimized/${filename}.webp">
  <img src="assets/images/products/optimized/${filename}.jpg" alt="${PRODUCT_IMAGES[filename]}" loading="lazy"$1$2>
</picture>`;
  newHtml = newHtml.replace(regex, pictureTag);
});

fs.writeFileSync(path.join('C:/Users/kiril/OneDrive/Документы/nezhegol-new', 'catalog.html'), newHtml, 'utf-8');
console.log(`\nВсего заменено: ${totalReplaced} + оптимизированные пути`);