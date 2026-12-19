import fs from 'fs';

const filepath = 'C:/Users/kiril/OneDrive/Документы/nezhegol-new/catalog.html';
let html = fs.readFileSync(filepath, 'utf-8');

// Находим комментарий для товара #6
const startMarker = '<!-- 6. Творог 9% 400 гр. п/контейнер -->';
const start = html.indexOf(startMarker);
if (start === -1) {
  console.log('Start marker not found');
  process.exit(1);
}

// Находим конец следующей статьи (товар #7 начинается после)
const nextMarker = '<!-- 7. Творог 18% 200 гр. п/контейнер';
const end = html.indexOf(nextMarker, start);
if (end === -1) {
  console.log('End marker not found');
  process.exit(1);
}

console.log('Replacing from', start, 'to', end);

// Правильные статьи #6 и #7
const correctArticles = `          <!-- 6. Творог 9% 400 гр. п/контейнер -->
          <article class="card card--product" role="listitem" itemscope itemtype="https://schema.org/Product" data-category="curd" data-price="157">
            <div class="card__image-wrapper">
              <picture>
                <source type="image/avif" srcset="assets/images/products/optimized/curd-9-400.avif">
                <source type="image/webp" srcset="assets/images/products/optimized/curd-9-400.webp">
                <img src="assets/images/products/optimized/curd-9-400.jpg" alt="Творог 9% 400 гр п/контейнер" loading="lazy" itemprop="image">
              </picture>
            </div>
            <div class="card__content">
              <span class="card__category">Творог</span>
              <h3 class="card__title" itemprop="name">Творог 9% 400 гр п/контейнер</h3>
              <p class="card__description" itemprop="description">Нормализованное молоко, закваска. ГОСТ 31453-2013. Белки 16г, жиры 9г на 100г.</p>
              <div class="card__footer">
                <span class="card__price" style="font-size: var(--text-xl); font-weight: var(--font-weight-semibold); color: var(--color-text-primary);" itemprop="offers" itemscope itemtype="https://schema.org/Offer"><meta itemprop="price" content="157"><meta itemprop="priceCurrency" content="RUB">157 ₽</span>
                <button class="btn btn--primary btn--sm" data-add-to-cart="curd-9-400" data-product-name="Творог 9% 400г">В корзину</button>
              </div>
            </div>
          </article>

          <!-- 7. Творог 18% 200 гр. п/контейнер "Утро в Шебекино" -->
          <article class="card card--product" role="listitem" itemscope itemtype="https://schema.org/Product" data-category="curd" data-price="229">
            <div class="card__image-wrapper">
              <picture>
                <source type="image/avif" srcset="assets/images/products/optimized/curd-18-200.avif">
                <source type="image/webp" srcset="assets/images/products/optimized/curd-18-200.webp">
                <img src="assets/images/products/optimized/curd-18-200.jpg" alt="Творог 18% 200 гр «Утро в Шебекино»" loading="lazy" itemprop="image">
              </picture>
            </div>
            <div class="card__content">
              <span class="card__category">Творог</span>
              <h3 class="card__title" itemprop="name">Творог 18% 200 гр «Утро в Шебекино»</h3>
              <p class="card__description" itemprop="description">Нормализованное молоко, закваска. ГОСТ 31453-2013. Белки 14г, жиры 18г на 100г.</p>
              <div class="card__footer">
                <span class="card__price" style="font-size: var(--text-xl); font-weight: var(--font-weight-semibold); color: var(--color-text-primary);" itemprop="offers" itemscope itemtype="https://schema.org/Offer"><meta itemprop="price" content="229"><meta itemprop="priceCurrency" content="RUB">229 ₽</span>
                <button class="btn btn--primary btn--sm" data-add-to-cart="curd-18-200" data-product-name="Творог 18% 200г">В корзину</button>
              </div>
            </div>
          </article>`;

const newHtml = html.substring(0, start) + correctArticles + html.substring(end);
fs.writeFileSync(filepath, newHtml, 'utf-8');
console.log('✓ Fixed articles #6 and #7');