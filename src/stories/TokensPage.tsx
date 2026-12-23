/*
 * Сторінка «Токени» для Storybook. Значень тут немає: усе береться з класів Tailwind,
 * які будуються зі змінних @theme у src/app/globals.css.
 * Імена класів записані повністю (не склеюються), щоб Tailwind їх знайшов.
 */
import type { ReactNode } from "react";

const colors = [
  { name: "canvas", swatch: "bg-canvas", note: "фон сторінки" },
  { name: "surface", swatch: "bg-surface", note: "картки, chips, hover без заливки, вимкнені елементи" },
  { name: "line", swatch: "bg-line", note: "лише декор: розділювачі, рамки карток, підкладка фото" },
  { name: "accent", swatch: "bg-accent", note: "акцентний текст, посилання, фокус-кільце" },
  { name: "accent-fill", swatch: "bg-accent-fill", note: "заливка основної кнопки й міток, текст на ній ink" },
  { name: "ink", swatch: "bg-ink", note: "основний текст" },
  { name: "ink-muted", swatch: "bg-ink-muted", note: "другорядний текст, межі полів і кнопок без заливки" },
  { name: "danger", swatch: "bg-danger", note: "помилка: текст і межа поля" },
  { name: "frame", swatch: "bg-frame", note: "лише ілюстрація: рамка виділення на фото" },
];

const textSizes = [
  { className: "text-display", note: "головний заголовок (h1)" },
  { className: "text-heading", note: "заголовок секції (h2), пункти відкритого меню" },
  { className: "text-title", note: "назва в картці (h3)" },
  { className: "text-lead", note: "лід під заголовком" },
  { className: "text-body", note: "основний текст" },
  { className: "text-button", note: "кнопка, пункт меню, підпис поля, лого" },
  { className: "text-caption", note: "підказка, помилка, пояснення" },
  { className: "text-label", note: "технічні мітки, разом із font-mono uppercase" },
];

const fonts = [
  { className: "font-sans", note: "Space Grotesk: заголовки, текст, кнопки" },
  { className: "font-mono", note: "JetBrains Mono: лого, мітки, рядок ролі, Menu" },
];

const radii = [
  { className: "rounded-control", note: "кнопки, поля, chips, мітки, фото" },
  { className: "rounded-card", note: "картки" },
];

const aspects = [
  { className: "aspect-portrait", note: "портрет" },
  { className: "aspect-cover", note: "обкладинка роботи" },
];

const spacing = [
  { name: "2", className: "size-2" },
  { name: "3", className: "size-3" },
  { name: "4", className: "size-4" },
  { name: "6", className: "size-6" },
  { name: "8", className: "size-8" },
];

const breakpoints = [
  { name: "без префікса", note: "телефон, перевіряємо на 375" },
  { name: "md:", note: "планшет, перевіряємо на 768" },
  { name: "lg:", note: "невеликий ноутбук, перевіряємо на 1024" },
  { name: "xl:", note: "широкий екран, перевіряємо на 1440" },
];

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="flex flex-col gap-4">
      <h2 className="text-heading">{title}</h2>
      {children}
    </section>
  );
}

function Name({ children }: { children: ReactNode }) {
  return <code className="font-mono text-button">{children}</code>;
}

function Note({ children }: { children: ReactNode }) {
  return <span className="text-caption text-ink-muted italic">{children}</span>;
}

export function TokensPage() {
  return (
    <div className="flex flex-col gap-8 rounded-card bg-canvas p-8 font-sans text-body text-ink antialiased">
      <header className="flex flex-col gap-2">
        <p className="font-mono text-label text-accent uppercase">Foundations</p>
        <h1 className="text-display">Токени</h1>
        <p className="text-lead text-ink-muted italic">
          Сторінка читає змінні з @theme, тож після зміни токена оновлюється сама.
        </p>
      </header>

      <Section title="Кольори">
        <ul className="grid gap-4 md:grid-cols-2">
          {colors.map((color) => (
            <li key={color.name} className="flex items-center gap-4">
              <span
                className={`${color.swatch} size-16 shrink-0 rounded-card border border-line`}
              />
              <span className="flex flex-col">
                <Name>{color.name}</Name>
                <Note>{color.note}</Note>
              </span>
            </li>
          ))}
        </ul>
      </Section>

      <Section title="Розміри тексту">
        <ul className="flex flex-col">
          {textSizes.map((size) => (
            <li
              key={size.className}
              className="flex flex-col gap-2 border-t border-line py-4"
            >
              <span className="flex flex-wrap gap-2">
                <Name>{size.className}</Name>
                <Note>{size.note}</Note>
              </span>
              <span className={size.className}>Test ideas with real users</span>
            </li>
          ))}
        </ul>
      </Section>

      <Section title="Шрифти">
        <ul className="flex flex-col gap-4">
          {fonts.map((font) => (
            <li key={font.className} className="flex flex-col gap-2">
              <span className="flex flex-wrap gap-2">
                <Name>{font.className}</Name>
                <Note>{font.note}</Note>
              </span>
              <span className={`${font.className} text-heading`}>
                Figma → prototype
              </span>
            </li>
          ))}
        </ul>
      </Section>

      <Section title="Радіуси">
        <ul className="flex flex-wrap gap-6">
          {radii.map((radius) => (
            <li key={radius.className} className="flex w-48 flex-col gap-3">
              <span
                className={`${radius.className} h-16 border border-line bg-surface`}
              />
              <Name>{radius.className}</Name>
              <Note>{radius.note}</Note>
            </li>
          ))}
        </ul>
      </Section>

      <Section title="Пропорції картинок">
        <ul className="flex flex-wrap items-end gap-6">
          {aspects.map((aspect) => (
            <li key={aspect.className} className="flex w-48 flex-col gap-3">
              <span
                className={`${aspect.className} rounded-card border border-line bg-surface`}
              />
              <Name>{aspect.className}</Name>
              <Note>{aspect.note}</Note>
            </li>
          ))}
        </ul>
      </Section>

      <Section title="Відступи">
        <Note>У компонентах лише ці кроки шкали Tailwind: p-4, gap-6.</Note>
        <ul className="flex flex-wrap items-end gap-6">
          {spacing.map((step) => (
            <li key={step.name} className="flex flex-col items-center gap-2">
              <span className={`${step.className} bg-accent-fill`} />
              <Name>{step.name}</Name>
            </li>
          ))}
        </ul>
      </Section>

      <Section title="Брейкпоінти">
        <ul className="flex flex-col">
          {breakpoints.map((point) => (
            <li
              key={point.name}
              className="flex flex-wrap gap-4 border-t border-line py-4"
            >
              <Name>{point.name}</Name>
              <Note>{point.note}</Note>
            </li>
          ))}
        </ul>
      </Section>
    </div>
  );
}
