import fs from 'fs';

const index = fs.readFileSync('index.html', 'utf-8');
console.log('=== index.html ===');
console.log('CSS version:', index.includes('main.css?v=20250115') ? '✓' : '✗');
console.log('JS version:', index.includes('main.js?v=20250115') ? '✓' : '✗');
console.log('Metrika:', index.includes('mc.yandex.ru/metrika/tag.js') ? '✓' : '✗');
console.log('Org Schema:', index.includes('"@type": "Organization"') ? '✓' : '✗');
console.log('Hero picture:', index.includes('<picture>') && index.includes('milk-25-1l.avif') ? '✓' : '✗');
console.log('Featured picture:', index.includes('kefir-25-1kg.avif') ? '✓' : '✗');

const catalog = fs.readFileSync('catalog.html', 'utf-8');
console.log('\n=== catalog.html ===');
console.log('CSS version:', catalog.includes('main.css?v=20250115') ? '✓' : '✗');
console.log('Metrika:', catalog.includes('mc.yandex.ru/metrika/tag.js') ? '✓' : '✗');
console.log('Org Schema:', catalog.includes('"@type": "Organization"') ? '✓' : '✗');
console.log('Product itemscope:', catalog.includes('itemscope itemtype="https://schema.org/Product"') ? '✓' : '✗');
console.log('itemprop name:', catalog.includes('itemprop="name"') ? '✓' : '✗');
console.log('itemprop price:', catalog.includes('itemprop="price"') ? '✓' : '✗');
console.log('Smetana picture:', catalog.includes('smetana-15-500.avif') ? '✓' : '✗');

const about = fs.readFileSync('about.html', 'utf-8');
console.log('\n=== about.html ===');
console.log('CSS version:', about.includes('main.css?v=20250115') ? '✓' : '✗');
console.log('Metrika:', about.includes('mc.yandex.ru/metrika/tag.js') ? '✓' : '✗');
console.log('Org Schema:', about.includes('"@type": "Organization"') ? '✓' : '✗');