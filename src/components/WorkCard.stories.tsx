import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import cover from "@/assets/cover-placeholder.png";
import { WorkCard } from "./WorkCard";

const meta = {
  title: "Components/WorkCard",
  component: WorkCard,
  tags: ["autodocs"],
  // Ширину картки задає сітка сторінки, а не сама картка.
  decorators: [
    (Story) => (
      <div className="grid gap-6 md:grid-cols-2">
        <Story />
      </div>
    ),
  ],
  parameters: {
    docs: {
      description: {
        component: `
_Картка одного кейсу: обкладинка, назва й короткий опис. Уся картка — одне посилання._

## Параметри

| Параметр | Значення | За замовчуванням |
| --- | --- | --- |
| \`title\` | назва роботи | обов'язковий |
| \`description\` | опис, одне-два речення | обов'язковий |
| \`image\` | обкладинка, імпортована з \`src/assets\` | обов'язковий |
| \`imageAlt\` | опис картинки для скрінрідера | порожній |
| \`href\` | адреса кейсу | обов'язковий |
| \`sizes\` | ширина картинки на екранах | половина екрана від \`lg:\` |
| \`disabled\` | кейс ще не готовий | \`false\` |
| \`disabledReason\` | пояснення під описом | немає |
| \`className\` | клас зовнішнього елемента | немає |

## Варіанти й стани

- Default: заливка \`surface\`, рамка \`line\`, назва \`ink\`, опис \`ink-muted\`.
- Hover: рамка й назва \`accent\`.
- Focus: контур \`accent\` навколо всієї картки.
- Disabled: \`aria-disabled\` без адреси, лишається у фокусі. Обкладинка сіра, назва \`ink-muted\`, під описом \`disabledReason\`.

## Токени

- Кольори: \`surface\`, \`line\`, \`accent\`, \`ink\`, \`ink-muted\`.
- Текст: \`text-title\`, \`text-body\`, \`text-caption\`.
- Радіус: \`rounded-card\`. Пропорція: \`aspect-cover\`.
- Відступи: \`p-6\`, \`gap-2\`.

## Коли використовувати

- Для списку кейсів, під заголовком секції \`h2\` (назва картки — \`h3\`).
- Інші посилання й кнопки всередину не став: уся картка вже посилання.
- Обкладинка в історії тимчасова, на сайті бери справжній екран продукту.

## Як брати в код

\`\`\`tsx
import cover from "@/assets/tachobook-cover.png";
import { WorkCard } from "@/components/WorkCard";

<WorkCard
  title="TachoBook"
  description="…"
  image={cover}
  imageAlt="…"
  href="/work/tachobook"
/>
\`\`\`
`,
      },
    },
  },
  argTypes: {
    title: { control: "text", description: "Назва роботи" },
    description: { control: "text", description: "Короткий опис" },
    image: { control: false, description: "Обкладинка з src/assets" },
    imageAlt: { control: "text", description: "Опис картинки для скрінрідера" },
    href: { control: "text", description: "Адреса кейсу" },
    sizes: { control: "text", description: "Ширина картинки на екранах" },
    disabled: { control: "boolean", description: "Кейс ще не готовий" },
    disabledReason: { control: "text", description: "Чому картка вимкнена" },
    className: { control: false },
  },
  args: {
    title: "Project name",
    description: "One or two sentences about the problem and the result.",
    image: cover,
    imageAlt: "",
    href: "#work",
    disabled: false,
    disabledReason: "This case study is coming soon.",
  },
} satisfies Meta<typeof WorkCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
