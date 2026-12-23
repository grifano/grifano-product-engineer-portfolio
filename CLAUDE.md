@AGENTS.md

# Портфоліо Serhii Orlenko

## Проєкт і стек

Сайт-портфоліо для вакансій Product Design Engineer у продуктових командах. Тексти сайту англійською, коментарі в коді й документація в Storybook українською.

- Next.js (App Router), React, TypeScript, Tailwind CSS v4 (плагін `@tailwindcss/turbopack` у `next.config.ts`).
- Сторінки й стилі: `src/app`. Токени: блок `@theme` у `src/app/globals.css`. Шрифти: `src/app/fonts.ts`. Компоненти: `src/components`. Картинки: `src/assets`.
- Скрипти: `npm run dev -- --port 3100` (розробка), `npm run lint`, `npm run storybook` (порт 6006), `npm run build` (Storybook у `public/storybook`, потім сайт).
- Візуал: Figma «PDE Design», концепт B2 (макет 1440 — 20:8, макет 393 — 20:69, UI kit — 20:112). Значення в коді беремо з `@theme`.

## Робота з Git

- Постійна гілка одна: `main`. Нових гілок не створюй, поки Сергій прямо не попросить. Гілку pull request після злиття видаляємо.
- Пуш у `main` публікує сайт, тому перед пушем питай Сергія.
- Файли `.env*` не відкривай і не коміть. Ключі Сергій вставляє сам.

## Кольори

Імена з `@theme` (`--color-*`), тема одна, темна. Класи: `bg-canvas`, `text-ink-muted`, `border-line`.

- `canvas` — фон сторінки.
- `surface` — картки, chips, hover без заливки, вимкнені елементи.
- `line` — лише декор: розділювачі, рамки карток, підкладка фото.
- `accent` — акцентний текст, посилання, фокус-кільце.
- `accent-fill` — заливка основної кнопки й міток; текст на ній `ink`.
- `ink` — основний текст.
- `ink-muted` — другорядний текст; межі полів і кнопок без заливки.
- `danger` — помилка: текст і межа поля.
- `frame` — лише ілюстрація: рамка виділення на фото першого екрана.

## Типографіка

Шрифти: `font-sans` (Space Grotesk) і `font-mono` (JetBrains Mono: лого, мітки, рядок ролі, Menu). Один клас `text-*` задає розмір, висоту рядка, трекінг і жирність.

- `text-display` — `h1`, масштабується за вікном.
- `text-heading` — заголовок секції (`h2`), пункти відкритого меню.
- `text-title` — назва в картці (`h3`).
- `text-lead` — лід під заголовком.
- `text-body` — основний текст.
- `text-button` — кнопка, пункт меню, підпис поля, лого.
- `text-caption` — підказка, помилка, пояснення.
- `text-label` — технічні мітки, разом із `font-mono uppercase`.

## Відступи й розкладка

- У компонентах лише кроки 8, 12, 16, 24, 32 px: `2`, `3`, `4`, `6`, `8` (`p-4`, `gap-6`).
- Лише для сторінок і секцій: `max-w-page`, `max-w-headline`, `max-w-reading`, `w-portrait`, `w-globe`, `px-gutter` (бокові поля), `py-section` (між секціями).
- Фон першого екрана: утиліти `blueprint-grid` і `crosshair-<номер лінії>` з `globals.css`.
- Брейкпоінти: база без префікса (перевіряємо на 375), `md:` (768), `lg:` (1024), `xl:` (від 1280, перевіряємо на 1440). `sm:` і `2xl:` немає.

## Радіуси й пропорції

- `rounded-control` — кнопки, поля, chips, мітки, фото. `rounded-card` — картки.
- `aspect-portrait` — портрет. `aspect-cover` — обкладинка роботи.
- Тіней у системі немає.

## Компоненти

Лежать у `src/components`, поруч `<Компонент>.stories.tsx`. Параметри, стани й приклади — у Storybook.

- **Button** — дія або перехід (з `href` стає посиланням). `variant`: `primary`, `secondary`, `quiet`; `size`: `md`, `lg`; `disabled` з `disabledReason`, `hideReason` лишає пояснення тільки скрінрідеру.
- **FormField** — поле з підписом: `label`, `hint`, `error`, `multiline`, `disabled` з `disabledReason`.
- **WorkCard** — картка кейсу, вся картка — одне посилання: `title`, `description`, `image`, `href`, `disabled` з `disabledReason`.
- **Navigation** — меню: `items`, `activeHref`. До 1024 px згортається в кнопку «Menu», панель виїжджає справа.
- **Chip** — неінтерактивна позначка, `dot` додає крапку «зараз».
- Допоміжний без історії: `MenuIcon` (значок меню).

## Правила

- Кольори, розміри тексту, радіуси й пропорції лише з `@theme`. Нових кольорів не додавай.
- Стандартні палітру, розміри, радіуси й тіні Tailwind скинуто: `text-white`, `bg-black`, `text-sm`, `rounded-lg`, `shadow-md` мовчки не працюють.
- Hex, rgb і значення в квадратних дужках (`p-[13px]`) поза `globals.css` заборонені.
- Бери готові компоненти замість нових.
- Кожен інтерактивний елемент має hover, видимий focus і disabled; поле форми ще й помилку.
- Вимкнене робимо через `aria-disabled` з поясненням в `aria-describedby`, а не атрибутом `disabled`.
- Анімації вимикаються при `prefers-reduced-motion` (`motion-reduce:`). Крива для панелей: `ease-panel`.
- Перший екран (`src/components/hero`) ще на CSS Modules зі старими назвами змінних. Новий код так не пиши.
- Картинки лежать у `src/assets` і імпортуються, не з `public`.
- Змінив компонент або токен — у тому ж кроці онови історію, docs, цей файл і розділ «Токени системи» у скілі `storybook`.

## Посилання

- План сайту: `docs/site-plan.md`
- Storybook: `npm run storybook` (http://localhost:6006), на сайті за адресою `/storybook/`
