# Головна сторінка: опис

Тексти затверджено 23 грудня 2026. Беремо їх у код дослівно; якщо текст змінюється, правимо спершу тут.

Джерела: `docs/site-plan.md` (склад блоків) і Figma «PDE Design», концепт B2 (лише перший екран). Меню й решту секцій у Figma не малюємо: будуємо їх за цим описом, у тому самому стилі з компонентів системи.

**Загальне для всіх ширин**

- Префікси: 375 без префікса, 768 `md:`, 1024 `lg:`, 1440 `xl:` (діє від 1280).
- Ширина контенту `max-w-page` (1312 px), бокові поля `px-gutter` (20–64 px).
- Між секціями `pt-section`: 64 px на 375, 96 px від 768.
- Горизонтальної прокрутки немає на жодній ширині.
- Кожна секція лежить окремим файлом у `src/components/sections`.

## 1. Навігація · id: `nav`

**Зміст:** `serhii.orlenko` (веде на початок сторінки), плашка «Now building: TachoBook», меню.

**Пункти меню:** About → `#about` · Contact → `#contact`. Пункт CV додамо, коли буде оновлений файл.

- **375:** ім'я зліва, «Menu» справа. Меню відкривається на весь екран поверх сторінки: пункти зверху, контакти внизу (пошта, LinkedIn і кнопка «Talk about your team →»). Закривається кнопкою, Escape або вибором пункту. Плашка «Building TachoBook» стоїть не в шапці, а над заголовком першого екрана.
- **768:** ім'я, плашка і «Menu» в один рядок. Меню відкривається так само.
- **1024:** ім'я, плашка і пункти меню в один рядок, кнопки «Menu» немає.
- **1440:** як 1024, вміст не ширший за сторінку.
- **Прокрутка, усі ширини:** угорі сторінки шапка прозора, після прокрутки плавно стає плаваючою плашкою й лишається зверху.

**Компоненти:** Navigation, Chip.

## 2. Перший екран · id: `hero`

**Рядок ролі:** [ prototype with AI ] / [ mobile & web apps ]

**H1:** I help product teams test ideas with real users before months of building.

**Підзаголовок:** I design mobile and web apps and use AI to turn them into working prototypes fast.

**Головна кнопка:** Talk about your team → `#contact`

**Фото:** Serhii Orlenko · Product Design Engineer, поруч декоративна куля.

**Нижня смуга:** 01 Mobile + web · 02 Figma → prototype · 03 Built with AI · Scroll ↓

- **375:** фото вгорі праворуч, куля прив'язана до фото. Під ним плашка, роль, заголовок, підзаголовок. Кнопка на всю ширину. Нижню смугу сховано.
- **768:** текст ліворуч, фото праворуч. Кнопка за шириною тексту. Підпис під фото короткий (лише ім'я). Нижня смуга видима.
- **1024:** як 768.
- **1440:** як 768, підпис під фото повний (ім'я і роль).

**Компоненти:** Button (`primary`), Chip, RoleLine.

## 3. Як я працюю · id: `process`

**H2:** How I work

1. **Talk to users.** I start with the people who have the problem. For TachoBook I interviewed a driver and used what I know from my own years behind the wheel.
2. **Design in Figma.** I draw the user flows and screens and build a small design system, so the team can see the whole idea before anyone writes code.
3. **Build a prototype with AI.** I use Claude Code to turn the design into a working app. People can try it on their own phone, so the feedback is about the real thing.
4. **Test and improve.** Real use shows what to fix before the team spends months on it. I use TachoBook myself now, and a beta with 10 drivers is planned for February 2027.

- **375:** кроки один під одним, номер над назвою.
- **768:** два в ряд, два ряди.
- **1024:** як 768.
- **1440:** чотири в ряд, однакової висоти.

**Компоненти:** нових не потрібно, список кроків верстаємо в секції.

## 4. Про мене · id: `about`

**H2:** I know my users because I'm one of them

**Абзац 1:** I drive trucks across Europe and design digital products. TachoBook comes from my own days on the road. I've also worked as a freelance designer and finished 39 projects on Upwork with a 100% Job Success Score.

**Абзац 2:** As a freelancer I mostly worked alone, so I learned to take an idea from the first conversation to a working result. Now I'd like to do this in a product team, share ideas and help one product grow.

**Посилання:** See my Upwork profile ↗ → https://www.upwork.com/freelancers/~018d80f89cc75022e7 (нова вкладка)

**Тимчасове посилання на роботу, до ДЗ6:** See the TachoBook design on Behance ↗ → https://www.behance.net/gallery/249899839/iOS-App-for-EU-Truck-Drivers-UXUI-Case-Study (нова вкладка)

- **375:** заголовок, під ним текст на всю ширину.
- **768:** як 375, текст не ширший за 576 px.
- **1024:** заголовок ліворуч, текст праворуч.
- **1440:** як 1024.

**Компоненти:** Button (`quiet`) для посилань.

## 5. Інструменти · id: `tools`

**H2:** Tools I use

**Список:** Figma · SwiftUI · Next.js · Claude Code · Notion · Slack · GitHub

- **375:** заголовок, під ним плашки з переносом на новий рядок.
- **768:** як 375.
- **1024:** заголовок ліворуч, плашки праворуч в один рядок.
- **1440:** як 1024.

**Компоненти:** Chip.

## 6. Контакт і форма · id: `contact`

**H2:** Let's talk about your team

**Лід:** Tell me about your product and who you're looking for. A few sentences are enough.

**Поруч із формою:** LinkedIn ↗ і пошта.

**Форма:** тексти в таблиці нижче.

- **375:** одна колонка: заголовок, лід, форма, контакти. Поля й кнопка на всю ширину.
- **768:** одна колонка, форма не ширша за 576 px, кнопка за шириною тексту.
- **1024:** заголовок, лід і контакти ліворуч, форма праворуч.
- **1440:** як 1024.

### Тексти форми

| Поле або ситуація | Текст |
|---|---|
| Мітка: ім'я | Your name |
| Мітка: пошта | Your email |
| Мітка: повідомлення | Your message |
| Підказка під повідомленням | Up to 1000 characters |
| Кнопка | Send message |
| Кнопка під час надсилання | Sending… |
| Рядок під кнопкою | I reply within 24 hours. I only use your details to answer you. |
| Зведення помилок, заголовок | Fix these fields to send your message |
| Ім'я порожнє | Enter your name |
| Пошта порожня | Enter your email |
| Пошта в іншому форматі | Enter your email in the format name@example.com |
| Повідомлення порожнє | Enter your message |
| Повідомлення задовге | Your message must be 1000 characters or fewer |
| Успіх | Thank you, I got your message. I'll reply to your email within 24 hours. |
| Прихований префікс помилки (лише скрінрідер) | Error: |
| Мітка поля-пастки (на екрані не видно) | Leave this field empty |
| Збій | Your message wasn't sent. Try again or email me at [пошта]. |

### Поведінка форми

- Помилки з'являються після натискання кнопки: зведення над формою і той самий текст біля поля. Введене не зникає.
- Підказка про 1000 символів стоїть під полем і видима, поки в полі немає помилки.
- Сервер повторює ті самі перевірки. Поле-пастка для ботів має нейтральну назву й не отримує фокус.
- Якщо пастка заповнена, сервер відповідає як на успіх, але листа не надсилає.
- Подвійне натискання надсилає один лист.
- Лист приходить через Resend з темою «Заявка з сайту від …» (так вимагає ДЗ), адреса для відповіді береться з форми.

**Компоненти:** FormField, Button. Прихований префікс «Error:» у FormField уже є. Підказка зараз над полем і лишається під час помилки: змінимо сам компонент перед формою.

**Ще відкрито:** пошта для повідомлення про збій.

## 7. Футер · id: `footer`

**Зміст:** © 2026 Serhii Orlenko · LinkedIn ↗ · Behance ↗ · GitHub ↗

- **375:** усе одне під одним.
- **768:** в один рядок: © ліворуч, посилання праворуч.
- **1024:** як 768.
- **1440:** як 768, вміст не ширший за сторінку.

**Компоненти:** Button (`quiet`) для посилань.

## Відкладено до ДЗ6: роботи · id: `work`

На сторінці цього блоку поки немає (рішення Сергія, 26 грудня 2026): за курсом роботи з'являються на головній разом із кейсами. У ДЗ6 повертаємо блок між першим екраном і «Як я працюю», пункт меню Work і кнопку View work на першому екрані.

**H2:** Selected work

**Картка TachoBook**

- **Назва:** TachoBook
- **Текст:** Truck drivers in the EU have strict limits on driving and rest, and it's hard to keep them all in your head during a shift. TachoBook is an iPhone app that helps drivers log their day and see how much time they have left.
- **Мітки:** iOS · Own product · SwiftUI
- **Статус:** Beta for 10 drivers, Feb 2027
- **Посилання:** See the design on Behance ↗ → https://www.behance.net/gallery/249899839/iOS-App-for-EU-Truck-Drivers-UXUI-Case-Study (нова вкладка). Коли з'явиться сторінка кейсу, замінимо на «Read case».

- **375:** зображення, під ним текст, мітки, статус і посилання. Усе в одну колонку.
- **768:** як 375, текст не ширший за 576 px.
- **1024:** зображення ліворуч, текст праворуч, одна велика картка на всю ширину контенту.
- **1440:** як 1024.

**Компоненти:** WorkCard, Chip. У WorkCard бракує місця для міток і статусу та варіанта «зображення ліворуч»: розширимо наявний компонент.
