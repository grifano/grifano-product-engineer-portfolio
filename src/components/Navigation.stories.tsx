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
      <header className="relative z-10 flex items-center justify-between border-b border-line pb-4">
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
| \`footer\` | вміст унизу відкритого меню, наприклад контакти | немає |
| \`className\` | клас зовнішнього \`nav\` | немає |

## Варіанти й стани

- Default: текст \`ink-muted\`, у відкритому меню \`ink\`.
- Hover: напівпрозора заливка \`ink\`, текст \`ink\`.
- Focus: контур \`accent\` з відступом.
- Активний: текст \`ink\` і підкреслення \`accent\`, на посиланні \`aria-current="page"\`.
- Disabled: пункт без адреси з \`aria-disabled\`, лишається у фокусі, текст закреслений. Пояснення читає скрінрідер.
- Вузький екран (до \`lg:\`): кнопка «Menu» з \`aria-expanded\`. Меню на фоні \`canvas\` плавно проявляється на весь екран: картка з пунктами зверху, \`footer\` унизу, пункти з'являються один за одним, лінії значка складаються в хрестик. Закривається все разом. Із системним «зменшити рух» з'являється одразу. Сторінка під ним не прокручується. Закривають його кнопка «Close», Escape (фокус повертається на кнопку), вибір посилання, натиск поза меню або вихід клавішею Tab.

Вузький екран дивись через Viewport у тулбарі Storybook.

## Токени

- Кольори: \`canvas\`, \`surface\`, \`ink\`, \`ink-muted\`, \`accent\`, розділювачі \`line\`.
- Текст: \`text-button\` (ряд), \`text-heading\` (відкрите меню).
- Радіус: \`rounded-control\`, картка пунктів \`rounded-card\`.
- Відступи: \`px-4 py-3\`, \`gap-2\`, \`p-4\`.
- Рух: \`ease-panel\`.

## Коли використовувати

- Одна в шапці сайту, до п'яти-шести пунктів.
- Шапка має створювати власний шар (\`fixed\` або \`relative\` разом із \`z-*\`) без \`transform\`: відкрите меню лягає під неї, і лого лишається видимим.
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
  footer={<MenuContacts />}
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
    footer: {
      control: "boolean",
      mapping: {
        true: (
          <p className="rounded-card bg-surface p-4 text-body">
            name@example.com
          </p>
        ),
        false: undefined,
      },
      description: "Вміст унизу відкритого меню",
    },
    className: { control: false },
  },
  args: {
    items,
    activeHref: "#work",
    disabledHref: "",
    label: "Main",
    footer: true,
  },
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
