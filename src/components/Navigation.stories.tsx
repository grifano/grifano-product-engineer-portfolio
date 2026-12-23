import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Navigation, type NavigationProps } from "./Navigation";

// disabledHref є лише в історії: у коді disabled стоїть на самому пункті в items.
type StoryArgs = NavigationProps & { disabledHref: string };

const items = [
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "CV", href: "#cv" },
  { label: "Contact", href: "#contact" },
];
const hrefs = ["", ...items.map((item) => item.href)];

const meta = {
  title: "Components/Navigation",
  component: Navigation as React.ComponentType<StoryArgs>,
  tags: ["autodocs"],
  // Місце меню задає шапка сторінки, а не сам компонент: показуємо його в шапці, справа, як на сайті.
  decorators: [
    (Story) => (
      <header className="flex items-center justify-between border-b border-line pb-4">
        <span className="font-mono text-button">serhii.orlenko</span>
        <Story />
      </header>
    ),
  ],
  parameters: {
    docs: {
      story: { inline: false, height: "28rem" },
      description: {
        component: `
_Меню сайту. На широкому екрані пункти стоять у ряд, на телефоні й планшеті їх відкриває кнопка «Menu» на весь екран._

## Параметри

| Параметр | Значення | За замовчуванням |
| --- | --- | --- |
| \`items\` | пункти \`{ label, href, disabled?, disabledReason? }\` | обов'язковий |
| \`activeHref\` | адреса поточної сторінки | немає |
| \`label\` | назва навігації для скрінрідера | \`Main\` |
| \`className\` | клас зовнішнього \`nav\` | немає |

## Варіанти й стани

- Default: текст \`ink-muted\`.
- Hover: заливка \`surface\`, текст \`ink\`.
- Focus: контур \`accent\` з відступом.
- Активний: текст \`ink\` і підкреслення \`accent\`, на посиланні \`aria-current="page"\`.
- Disabled: пункт без адреси з \`aria-disabled\`, лишається у фокусі, текст закреслений. Пояснення читає скрінрідер.
- Вузький екран (до \`lg:\`): кнопка «Menu» з \`aria-expanded\`. Панель на фоні \`canvas\` виїжджає справа за пів секунди й займає весь екран, закривається тим самим рухом назад. Із системним «зменшити рух» з'являється одразу. Сторінка під ним не прокручується. Закривають його кнопка «Close», Escape (фокус повертається на кнопку), вибір пункту або вихід клавішею Tab.

Вузький екран дивись через Viewport у тулбарі Storybook.

## Токени

- Кольори: \`canvas\`, \`surface\`, \`ink\`, \`ink-muted\`, \`accent\`.
- Текст: \`text-button\` (ряд), \`text-heading\` (відкрите меню).
- Радіус: \`rounded-control\`.
- Відступи: \`px-4 py-3\`, \`gap-2\`, \`p-4\`.
- Рух: \`ease-panel\`.

## Коли використовувати

- Одна в шапці сайту, до п'яти-шести пунктів.
- Місце в шапці задає сторінка: постав меню в \`flex justify-between\` поруч із лого, і воно стане справа.
- Для дії на сторінці бери \`Button\`.

## Як брати в код

\`\`\`tsx
import { Navigation } from "@/components/Navigation";

<Navigation
  items={[
    { label: "Work", href: "/work" },
    { label: "Contact", href: "/contact" },
  ]}
  activeHref="/work"
/>
\`\`\`
`,
      },
    },
  },
  argTypes: {
    items: { control: "object", description: "Пункти меню" },
    activeHref: {
      control: "select",
      options: hrefs,
      description: "Активний пункт",
    },
    disabledHref: {
      control: "select",
      options: hrefs,
      description: "Вимкнений пункт (лише в історії)",
    },
    label: { control: "text", description: "Назва для скрінрідера" },
    className: { control: false },
  },
  args: { items, activeHref: "#work", disabledHref: "", label: "Main" },
  render: ({ disabledHref, ...args }) => (
    <Navigation
      {...args}
      items={args.items.map((item) =>
        item.href === disabledHref
          ? { ...item, disabled: true, disabledReason: "Coming soon." }
          : item,
      )}
    />
  ),
} satisfies Meta<StoryArgs>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
