import type { Preview } from "@storybook/nextjs-vite";
import { fontVariables } from "../src/app/fonts";
import { storybookCyrillic } from "./fonts";
import "../src/app/globals.css";

/*
 * Як і в src/app/layout.tsx, змінні шрифтів ставляться на <html>. Декоратор не підходить:
 * він не діє на сторінки docs (MDX).
 */
const root = document.documentElement;
root.classList.add(
  ...fontVariables.split(" "),
  ...storybookCyrillic.variable.split(" "),
);
root.style.setProperty(
  "--font-sans",
  "var(--font-space-grotesk-arrow), var(--font-space-grotesk), var(--font-storybook-cyrillic), system-ui, sans-serif",
);

const preview: Preview = {
  // Полотно Storybook біле, а сайт темний: під кожен компонент ставимо фон canvas.
  decorators: [
    (Story) => (
      <div className="bg-canvas p-8 font-sans text-body text-ink antialiased">
        <Story />
      </div>
    ),
  ],
  parameters: {
    layout: "fullscreen",
    options: { storySort: { order: ["Foundations", "Components"] } },
  },
};

export default preview;
