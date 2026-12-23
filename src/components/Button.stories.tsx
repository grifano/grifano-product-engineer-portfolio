import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Button, type ButtonProps } from "./Button";

// Перемикач asLink є лише в історії: у коді посилання вмикає наявність href.
type StoryArgs = Pick<
  ButtonProps,
  "variant" | "size" | "disabled" | "disabledReason" | "hideReason"
> & { children: string; asLink: boolean };

const meta = {
  title: "Components/Button",
  component: Button as React.ComponentType<StoryArgs>,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component: `
_Кнопка для дії або переходу. Одна кнопка — одна дія. Основна виділяє головну дію екрана, другорядна стоїть поруч, тиха живе в шапці._

## Параметри

| Параметр | Значення | За замовчуванням |
| --- | --- | --- |
| \`variant\` | \`primary\`, \`secondary\`, \`quiet\` | \`primary\` |
| \`size\` | \`md\`, \`lg\` | \`md\` |
| \`href\` | сторінка, якір або \`https://…\`; з ним кнопка стає посиланням \`<a>\` | немає |
| \`disabled\` | \`true\`, \`false\` | \`false\` |
| \`disabledReason\` | пояснення, чому кнопка недоступна | немає |
| \`hideReason\` | сховати пояснення з екрана, лишити скрінрідеру | \`false\` |
| \`type\`, \`onClick\`, \`children\` та інші атрибути | як у звичайної кнопки чи посилання | \`type="button"\` |

## Варіанти й стани

- \`primary\`: заливка \`accent-fill\`, текст \`ink\`. Hover: заливка темнішає.
- \`secondary\`: без заливки, межа \`ink-muted\`. Hover: межа \`ink\`, заливка \`surface\`.
- \`quiet\`: лише текст \`ink\`. Hover: текст \`accent\`.
- Focus (Tab): контур \`accent\` з відступом, видно лише з клавіатури.
- Disabled: текст \`ink-muted\`, у \`primary\` і \`secondary\` ще заливка \`surface\` і межа \`line\`. Робиться через \`aria-disabled\`, тож кнопка лишається у фокусі, а клік і Enter нічого не роблять. Кнопка з \`href\` втрачає адресу.
- Пояснення \`disabledReason\` зв'язане через \`aria-describedby\`.
- Зміна кольору плавна; із системним «зменшити рух» миттєва.

## Токени

- Кольори: \`accent-fill\`, \`accent\`, \`ink\`, \`ink-muted\`, \`surface\`, \`line\`.
- Текст: \`text-button\`, пояснення \`text-caption\`.
- Радіус: \`rounded-control\`.
- Відступи: \`px-4 py-3\` (\`md\`), \`px-6 py-4\` (\`lg\`), \`gap-2\`.

## Коли використовувати

- \`primary\` — одна на екран або блок. Дві основні поруч не став.
- Дія на сторінці (надіслати, відкрити) — без \`href\`. Перехід — з \`href\`.
- Вимкнену кнопку лишай, коли дія тимчасово недоступна, і завжди пояснюй чому.
- Для посилання всередині тексту кнопка не підходить.

## Як брати в код

\`\`\`tsx
import { Button } from "@/components/Button";

<Button href="#work" size="lg">View work</Button>
<Button type="submit">Send message</Button>
<Button variant="secondary" href="/cv.pdf" disabled disabledReason="CV is being updated.">
  Download CV
</Button>
\`\`\`
`,
      },
    },
  },
  argTypes: {
    variant: {
      control: "select",
      options: ["primary", "secondary", "quiet"],
      description: "Вигляд кнопки",
    },
    size: { control: "select", options: ["md", "lg"], description: "Розмір" },
    disabled: { control: "boolean", description: "Вимкнена кнопка" },
    disabledReason: { control: "text", description: "Чому кнопка недоступна" },
    hideReason: {
      control: "boolean",
      description: "Лишити пояснення тільки скрінрідеру",
    },
    asLink: {
      control: "boolean",
      description: "Показати як посилання (лише в історії; у коді передай href)",
    },
    children: { control: "text", description: "Текст кнопки" },
  },
  args: {
    children: "View work",
    variant: "primary",
    size: "lg",
    disabled: false,
    disabledReason: "This page is not ready yet.",
    hideReason: false,
    asLink: false,
  },
  render: ({ asLink, ...args }) =>
    asLink ? <Button {...args} href="#work" /> : <Button {...args} />,
} satisfies Meta<StoryArgs>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
