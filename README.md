# Нежеголь — Современный сайт молочного завода

Готовый к деплою сайт для **АО «Шебекинский маслодельный завод»** (бренд «Нежеголь»).

## 🎯 Особенности

- **19 реальных продуктов** из Excel-каталога с фото, ценами, ГОСТ, составом
- **Дизайн по методологии Unslop**: тихий хром, один акцент (золотистое масло), реальный продукт в визуале
- **Чистый стек**: HTML / CSS (Custom Properties) / Vanilla JS (ES Modules) — без фреймворков
- **Доступность (a11y)**: семантика, ARIA, focus-visible, skip-link, reduced-motion, high-contrast
- **SEO-ready**: sitemap.xml, robots.txt, meta-теги, Open Graph структура
- **PWA-ready**: manifest.json, иконки, офлайн-стратегия (добавить SW)
- **Адаптивность**: mobile-first, breakpoint 768px/900px/1024px

## 📁 Структура

```
nezhegol-new/
├── index.html              # Главная: герой, категории, хиты, партнёры, CTA
├── catalog.html            # Каталог 19 товаров: фильтры, сортировка, пагинация
├── about.html              # О заводе: история, ценности, таймлайн, миссия
├── production.html         # Производство: 6 этапов, качество (4 пункта), 6 сертификатов
├── partners.html           # Партнёры: федеральные сети, региональные, HoReCa
├── documents.html          # Документы: 5 вкладок (отчётность, собрания, дивиденды, сертификаты, учредительные)
├── contacts.html           # Контакты: адрес, телефоны, email, форма, карта, FAQ аккордеон
├── privacy.html            # Политика конфиденциальности (152-ФЗ)
├── terms.html              # Условия использования
├── 404.html                # Страница ошибки
├── favicon.svg             # SVG-иконка
├── manifest.json           # PWA манифест
├── robots.txt              # Для поисковиков
├── sitemap.xml             # Карта сайта
├── assets/
│   ├── css/
│   │   ├── tokens.css      # Design tokens (цвета, отступы, типографика, радиусы, тени, z-index)
│   │   ├── reset.css       # Сброс стилей
│   │   ├── components.css  # Кнопки, карточки, формы, модалки, табы, аккордеон, пагинация, тосты
│   │   ├── layout.css      # Сетки, контейнеры, хэдер/футер, герой, каталог, товар
│   │   ├── pages.css       # Стили конкретных страниц
│   │   └── main.css        # Объединяющий файл (@import)
│   ├── js/
│   │   ├── main.js         # Хэдер скролл, плавный скролл, scroll-spy, lazy images, тосты, модалки, валидация
│   │   ├── navigation.js   # Мобильное меню, дропдауны, клавиатурная навигация, кнопка «Наверх»
│   │   └── catalog.js      # Фильтры таблетками, сортировка, галерея товара, количество, корзина, избранное, поиск
│   └── images/
│       └── products/       # 20 уникальных фото продуктов (оригиналы)
│           └── optimized/  # (после запуска optimize-images.js) WebP, AVIF, JPEG
└── optimize-images.js      # Скрипт сжатия изображений (Sharp)
```

## 🎨 Дизайн-система (tokens.css)

| Категория | Значения |
|-----------|----------|
| **Нейтрали** | `--color-neutral-0`…`950` (тёплый графит, тинт под молоко/сливки) |
| **Акцент** | `--color-accent-500: #e6a21a` (золотистое масло) — только для главного действия, выделения, подписи |
| **Сетка** | 4px базовая единица (`--space-1`…`32`) |
| **Типографика** | Inter, clamp() флюидный масштаб, 2 веса (400/500/600) |
| **Радиусы** | `--radius-xs`…`xl`, вложенные = внешний - padding |
| **Тени** | Нейтральные, мягкие, без цветовых ореолов |
| **Анимации** | 1 easing (`cubic-bezier(0.2, 0.7, 0.3, 1)`), 3 длительности, prefers-reduced-motion |

## 🖼 Изображения — важно!

**Оригиналы весят 0.7–15 МБ**. Перед деплоем **обязательно оптимизируйте**:

```bash
cd nezhegol-new
npm install sharp
node optimize-images.js
```

Скрипт создаст в `assets/images/products/optimized/`:
- **WebP** (основной формат) ~80% экономии
- **AVIF** (для современных браузеров) ~90% экономии
- **JPEG** (fallback) прогрессивный, mozjpeg

Затем в HTML замените `<img src="...jpg">` на `<picture>`:
```html
<picture>
  <source type="image/avif" srcset="assets/images/products/optimized/milk-25-1l.avif">
  <source type="image/webp" srcset="assets/images/products/optimized/milk-25-1l.webp">
  <img src="assets/images/products/optimized/milk-25-1l.jpg" alt="..." loading="lazy">
</picture>
```

Для героя (`milk-25-1l.jpg`) есть версия `-hero.webp` (1200px), укажите `fetchpriority="high"`.

## 🚀 Деплой на `http://nezhegol.ru`

### 1. Загрузка файлов
Скопируйте **всё содержимое папки** `nezhegol-new/` в корень хостинга (`public_html`, `www`, `htdocs`).

### 2. Настройка веб-сервера (nginx пример)

```nginx
server {
    listen 80;
    server_name nezhegol.ru www.nezhegol.ru;
    root /var/www/nezhegol.ru;
    index index.html;

    # Gzip / Brotli
    gzip on;
    gzip_types text/css application/javascript image/svg+xml;
    brotli on;
    brotli_types text/css application/javascript image/svg+xml;

    # Кэш статики (с версионированием файлов)
    location ~* \.(css|js|svg|webp|avif|jpg|png|ico|woff2)$ {
        expires 1y;
        add_header Cache-Control "public, immutable";
    }

    # HTML не кэшировать долго
    location ~* \.html$ {
        expires -1;
        add_header Cache-Control "no-store, no-cache, must-revalidate";
    }

    # SPA-style fallback (если добавите роутинг)
    try_files $uri $uri/ /index.html;

    # Custom 404
    error_page 404 /404.html;

    # Security headers
    add_header X-Frame-Options "SAMEORIGIN";
    add_header X-Content-Type-Options "nosniff";
    add_header Referrer-Policy "strict-origin-when-cross-origin";
}
```

### 3. HTTPS (Let's Encrypt)
```bash
certbot --nginx -d nezhegol.ru -d www.nezhegol.ru
```

### 4. DNS
- A-запись `@` → IP сервера
- CNAME `www` → `@`

### 5. Проверка
- [PageSpeed Insights](https://pagespeed.web.dev/) — цель 90+
- [Validator.w3.org](https://validator.w3.org/) — 0 ошибок
- [WebPageTest](https://www.webpagetest.org/) — TTFB < 200ms

## 📝 Что можно доработать

1. **Service Worker** — офлайн-кэш, push-уведомления
2. **Яндекс.Метрика / GA4** — добавить в `<head>`
3. **Микроразметка Schema.org** — Product, Organization, BreadcrumbList
4. **Поиск по каталогу** — сейчас только фильтры, можно добавить полнотекстовый
5. **Корзина / Заказ** — интеграция с CRM/1С
6. **Мультиязычность** — en/ru версия
7. **Админка** — для редактирования цен/товаров без кода

## 📞 Контакты разработчика

Сайт создан по методологии **Unslop** (Damir Sokolovsky).
Стек: Vanilla HTML/CSS/JS, Design Tokens, доступность first.

---

**Готово к работе!** 🎉 Присылайте правки — интегрирую.#   n e z h e g o l  
 