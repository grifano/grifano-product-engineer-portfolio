import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Chip } from "./Chip";

const meta = {
  title: "Components/Chip",
  component: Chip,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component: `
_Коротка позначка: статус, платформа, тип роботи. Не натискається._

## Параметри

| Параметр | Значення | За замовчуванням |
| --- | --- | --- |
| \`children\` | текст, два-три слова | обов'язковий |
| \`dot\` | крапка «відбувається зараз» | \`false\` |
| \`className\` | положення й видимість | немає |

## Варіанти й стани

Станів немає: елемент неінтерактивний. Варіант один, із крапкою або без.

## Токени

- Кольори: \`surface\`, \`line\`, \`ink-muted\`, \`accent-fill\` (крапка).
- Текст: \`font-mono text-label uppercase\`.
- Радіус: \`rounded-control\`. Відступи: \`px-3 py-2\`, \`gap-2\`.

## Коли використовувати

- Для статусу чи мітки біля заголовка або в шапці.
- Для дії бери \`Button\`.

## Як брати в код

\`\`\`tsx
import { Chip } from "@/components/Chip";

<Chip dot>Now building: TachoBook</Chip>
\`\`\`
`,
      },
    },
  },
  argTypes: {
    children: { control: "text", description: "Текст" },
    dot: { control: "boolean", description: "Крапка-індикатор" },
    className: { control: false },
  },
  args: { children: "Now building: TachoBook", dot: true },
} satisfies Meta<typeof Chip>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
