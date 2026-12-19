import fs from 'fs';
import path from 'path';

const filepath = path.join('C:/Users/kiril/OneDrive/Документы/nezhegol-new', 'catalog.html');
let html = fs.readFileSync(filepath, 'utf-8');

// Находим статью для Творог 9% весовой 5 кг и заменяем src на curd-5-5kg
const oldArticle = 'Творог 9% весовой 5 кг пакет';
const idx = html.indexOf(oldArticle);
if (idx === -1) {
  console.log('Article not found');
  process.exit(1);
}

// Ищем ближайший <img> перед этим текстом (в пределах 500 символов)
const searchStart = Math.max(0, idx - 500);
const beforeText = html.substring(searchStart, idx);
const imgIdx = beforeText.lastIndexOf('<img');
if (imgIdx === -1) {
  console.log('img tag not found');
  process.exit(1);
}

const absoluteImgIdx = searchStart + imgIdx;
// Находим конец тега img
const imgEnd = html.indexOf('>', absoluteImgIdx);
if (imgEnd === -1) {
  console.log('img end not found');
  process.exit(1);
}

const imgTag = html.substring(absoluteImgIdx, imgEnd + 1);
console.log('Found img:', imgTag);

// Заменяем src на curd-5-5kg
const newImgTag = imgTag.replace(
  /src="assets\/images\/products\/optimized\/curd-9-5kg\.jpg"/,
  'src="assets/images/products/optimized/curd-5-5kg.jpg"'
).replace(
  /src="assets\/images\/products\/curd-9-5kg\.jpg"/,
  'src="assets/images/products/optimized/curd-5-5kg.jpg"'
);

console.log('New img:', newImgTag);

// Заменяем в полном HTML
html = html.substring(0, absoluteImgIdx) + newImgTag + html.substring(imgEnd + 1);

// Также нужно обновить picture если он есть
html = html.replace(
  /srcset="assets\/images\/products\/optimized\/curd-9-5kg\.(avif|webp)"/g,
  'srcset="assets/images/products/optimized/curd-5-5kg.$1"'
);

fs.writeFileSync(filepath, html, 'utf-8');
console.log('✓ Fixed curd-9-5kg to use curd-5-5kg image');