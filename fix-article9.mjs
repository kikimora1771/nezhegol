import fs from 'fs';

const filepath = 'C:/Users/kiril/OneDrive/Документы/nezhegol-new/catalog.html';
let html = fs.readFileSync(filepath, 'utf-8');

// Находим начало сломанной статьи
const startMarker = '<article class="card card--product" role="listitem" itemscope itemtype="https://schema.org/Product" data-category="curd" data-price="157"';
const start = html.indexOf(startMarker);
if (start === -1) {
  console.log('Start marker not found');
  process.exit(1);
}

// Находим конец статьи
const end = html.indexOf('</article>', start) + 10;
if (end <= 10) {
  console.log('End not found');
  process.exit(1);
}

console.log('Replacing from', start, 'to', end);

// Правильная статья
const correctArticle = `          <!-- 9. Творог 9% весовой 5 кг. пакет -->
          <article class="card card--product" role="listitem" itemscope itemtype="https://schema.org/Product" data-category="curd" data-price="157">
            <div class="card__image-wrapper">
              <picture>
                <source type="image/avif" srcset="assets/images/products/optimized/curd-5-5kg.avif">
                <source type="image/webp" srcset="assets/images/products/optimized/curd-5-5kg.webp">
                <img src="assets/images/products/optimized/curd-5-5kg.jpg" alt="Творог 9% весовой 5 кг пакет" loading="lazy" itemprop="image">
              </picture>
            </div>
            <div class="card__content">
              <span class="card__category">Творог</span>
              <h3 class="card__title" itemprop="name">Творог 9% весовой 5 кг пакет</h3>
              <p class="card__description" itemprop="description">Нормализованное молоко, закваска. ГОСТ 31453-2013. Закупочная цена за кг. Срок годности 7 суток.</p>
              <div class="card__footer">
                <span class="card__price" style="font-size: var(--text-xl); font-weight: var(--font-weight-semibold); color: var(--color-text-primary);" itemprop="offers" itemscope itemtype="https://schema.org/Offer"><meta itemprop="price" content="157"><meta itemprop="priceCurrency" content="RUB">157 ₽/кг</span>
                <button class="btn btn--primary btn--sm" data-add-to-cart="curd-9-5kg" data-product-name="Творог 9% 5кг">В корзину</button>
              </div>
            </div>
          </article>`;

const newHtml = html.substring(0, start) + correctArticle + html.substring(end);
fs.writeFileSync(filepath, newHtml, 'utf-8');
console.log('✓ Fixed article #9');