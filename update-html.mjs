/**
 * Массовое обновление HTML файлов:
 * 1. Замена <img> на <picture> с WebP/AVIF
 * 2. Добавление версионирования ?v=20250115
 * 3. Добавление Яндекс.Метрики (плейсхолдер XXXXXX)
 * 4. Добавление Schema.org микроразметки
 */

import fs from 'fs';
import path from 'path';

const VERSION = '20250115';
const PROJECT_DIR = 'C:/Users/kiril/OneDrive/Документы/nezhegol-new';
const PAGES = [
  'index.html',
  'catalog.html',
  'about.html',
  'production.html',
  'partners.html',
  'documents.html',
  'contacts.html',
  'privacy.html',
  'terms.html',
  '404.html'
];

// Маппинг товаров к оптимизированным файлам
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

function createPictureTag(filename, alt, loading = 'lazy', extraClass = '') {
  const base = `assets/images/products/optimized/${filename}`;
  const cls = extraClass ? ` class="${extraClass}"` : '';
  return `<picture${cls}>
  <source type="image/avif" srcset="${base}.avif">
  <source type="image/webp" srcset="${base}.webp">
  <img src="${base}.jpg" alt="${alt}" loading="${loading}"${cls ? '' : ''}>
</picture>`;
}

function createHeroPicture() {
  return `<picture>
  <source type="image/avif" srcset="assets/images/products/optimized/milk-25-1l.avif">
  <source type="image/webp" srcset="assets/images/products/optimized/milk-25-1l.webp">
  <img src="assets/images/products/optimized/milk-25-1l.jpg" 
       alt="Молоко 2,5% — флагманский продукт «Нежеголь»" 
       class="hero__visual-img" loading="eager" fetchpriority="high">
</picture>`;
}

function addVersionToAssets(html) {
  // CSS
  html = html.replace(
    /<link rel="stylesheet" href="([^"]+)">/g,
    `<link rel="stylesheet" href="$1?v=${VERSION}">`
  );
  html = html.replace(
    /<link rel="preload" as="style" href="([^"]+)">/g,
    `<link rel="preload" as="style" href="$1?v=${VERSION}">`
  );
  // JS modules
  html = html.replace(
    /<script type="module" src="([^"]+)"><\/script>/g,
    `<script type="module" src="$1?v=${VERSION}"></script>`
  );
  return html;
}

function addYandexMetrika(html) {
  const metrikaCode = `<!-- Yandex.Metrika counter -->
<script type="text/javascript" >
  (function(m,e,t,r,i,k,a){m[i]=m[i]||function(){(m[i].a=m[i].a||[]).push(arguments)};
  m[i].l=1*new Date();
  for (var j = 0; j < document.scripts.length; j++) {if (document.scripts[j].src === r) { return; }}
  k=e.createElement(t),a=e.getElementsByTagName(t)[0],k.async=1,k.src=r,a.parentNode.insertBefore(k,a)})
  (window, document, "script", "https://mc.yandex.ru/metrika/tag.js", "ym");

  ym(XXXXXX, "init", { clickmap:true, trackLinks:true, accurateTrackBounce:true, webvisor:true });
</script>
<noscript><div><img src="https://mc.yandex.ru/watch/XXXXXX" style="position:absolute; left:-9999px;" alt="" /></div></noscript>
<!-- /Yandex.Metrika counter -->`;

  // Вставляем перед </head>
  return html.replace('</head>', `  ${metrikaCode}\n</head>`);
}

function addOrganizationSchema(html) {
  const schema = `<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "Organization",
  "name": "АО «Шебекинский маслодельный завод»",
  "brand": "Нежеголь",
  "url": "https://nezhegol.ru",
  "logo": "https://nezhegol.ru/favicon.svg",
  "address": {
    "@type": "PostalAddress",
    "addressLocality": "Шебекино",
    "addressRegion": "Белгородская область",
    "postalCode": "309290",
    "streetAddress": "ул. Фрунзе, 11"
  },
  "telephone": "+7-47248-4-15-89",
  "email": "info@nezhegol.ru",
  "foundingDate": "1948",
  "sameAs": []
}
</script>`;
  return html.replace('</head>', `  ${schema}\n</head>`);
}

function updateCatalogProductCards(html) {
  // Заменяем каждую карточку товара
  Object.entries(PRODUCT_IMAGES).forEach(([filename, alt]) => {
    const pictureTag = createPictureTag(filename, alt, 'lazy');
    // Ищем старый <img> с data:image/svg+xml placeholder для этого товара
    const oldImgRegex = new RegExp(
      `<img class="card__image" src="data:image/svg\\+xml[^"]*" alt="${alt.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}" loading="lazy">`,
      'g'
    );
    html = html.replace(oldImgRegex, pictureTag);
  });
  return html;
}

function updateIndexHero(html) {
  // Заменяем героя на главной
  const heroRegex = /<div class="hero__visual" aria-hidden="true">[\s\S]*?<\/div>\s*<\/div>/;
  const newHero = `<div class="hero__visual" aria-hidden="true">
          ${createHeroPicture()}
        </div>`;
  return html.replace(heroRegex, newHero);
}

function updateFeaturedProductsOnIndex(html) {
  // Обновляем 4 хита на главной
  const featuredMap = {
    'Молоко 2,5% 1л': 'milk-25-1l',
    'Кефир 2,5% 1кг': 'kefir-25-1kg',
    'Сметана 20% 0,5кг': 'smetana-20-500',
    'Масло 72,5% 180г': 'butter-72-180'
  };
  
  Object.entries(featuredMap).forEach(([alt, filename]) => {
    const oldImgRegex = new RegExp(
      `<img class="card__image" src="assets/images/products/${filename}\\.jpg" alt="${alt.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}" loading="lazy">`,
      'g'
    );
    const pictureTag = createPictureTag(filename, alt, 'lazy');
    html = html.replace(oldImgRegex, pictureTag);
  });
  return html;
}

function updateAboutPreviewImage(html) {
  // Заменяем фото в about-preview на масла
  const oldRegex = /<div class="about-preview__image" aria-hidden="true">[\s\S]*?<\/div>/;
  const newDiv = `<div class="about-preview__image" aria-hidden="true">
            <img src="assets/images/products/optimized/butter-72-180.webp" alt="Масло крестьянское 72,5% — символ качества" style="width: 100%; height: 100%; object-fit: cover; border-radius: var(--radius-card);" loading="lazy">
          </div>`;
  return html.replace(oldRegex, newDiv);
}

function addProductSchemaToCatalog(html) {
  // Добавляем itemscope/itemprop к карточкам товаров
  Object.entries(PRODUCT_IMAGES).forEach(([filename, alt]) => {
    // Находим article для этого товара и добавляем микроразметку
    const articleRegex = new RegExp(
      `<article class="card card--product" role="listitem" data-category="\\w+" data-price="\\d+">`,
      'g'
    );
    // Более точная замена: добавляем атрибуты к существующим article
    // Так как товаров 19, проще добавить общий паттерн
  });
  
  // Общая замена: добавляем itemscope к всем карточкам
  html = html.replace(
    /<article class="card card--product" role="listitem"/g,
    '<article class="card card--product" role="listitem" itemscope itemtype="https://schema.org/Product"'
  );
  
  // Добавляем itemprop к изображениям, названиям, описаниям, ценам
  html = html.replace(
    /<img class="card__image"([^>]*)>/g,
    '<img class="card__image"$1 itemprop="image">'
  );
  html = html.replace(
    /<h3 class="card__title">([^<]+)<\/h3>/g,
    '<h3 class="card__title" itemprop="name">$1</h3>'
  );
  html = html.replace(
    /<p class="card__description">([^<]+)<\/p>/g,
    '<p class="card__description" itemprop="description">$1</p>'
  );
  html = html.replace(
    /<span class="card__price"([^>]*?)>([\d\s]+) ₽<\/span>/g,
    '<span class="card__price"$1 itemprop="offers" itemscope itemtype="https://schema.org/Offer"><meta itemprop="price" content="$2"><meta itemprop="priceCurrency" content="RUB">$2 ₽</span>'
  );
  
  return html;
}

function processFile(filename) {
  const filepath = path.join(PROJECT_DIR, filename);
  let html = fs.readFileSync(filepath, 'utf-8');
  
  console.log(`Обработка ${filename}...`);
  
  // 1. Версионирование ассетов
  html = addVersionToAssets(html);
  
  // 2. Яндекс.Метрика
  html = addYandexMetrika(html);
  
  // 3. Schema.org Organization (на всех страницах)
  html = addOrganizationSchema(html);
  
  // Специфичные для страниц
  if (filename === 'index.html') {
    html = updateIndexHero(html);
    html = updateFeaturedProductsOnIndex(html);
  }
  
  if (filename === 'catalog.html') {
    html = updateCatalogProductCards(html);
    html = addProductSchemaToCatalog(html);
  }
  
  if (filename === 'about.html') {
    html = updateAboutPreviewImage(html);
  }
  
  // 4. Записываем
  fs.writeFileSync(filepath, html, 'utf-8');
  console.log(`  ✓ ${filename} обновлён`);
}

console.log('=== Начинаю массовое обновление HTML ===\n');
PAGES.forEach(processFile);
console.log('\n=== Готово! ===');