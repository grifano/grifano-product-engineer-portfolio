import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { FormField } from "./FormField";

// Перемикач hasError є лише в історії: у коді помилку вмикає непорожній error.
interface StoryArgs {
  label: string;
  hint: string;
  placeholder: string;
  defaultValue: string;
  multiline: boolean;
  hasCounter: boolean;
  id?: string;
  autoComplete?: string;
  hasError: boolean;
  error: string;
  disabled: boolean;
  disabledReason: string;
}

const meta = {
  title: "Components/FormField",
  component: FormField as React.ComponentType<StoryArgs>,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component: `
_Поле форми з підписом: однорядкове або багаторядкове. Підпис завжди над полем, помилка під ним, і показана вона не лише кольором, а й іконкою та текстом._

## Параметри

| Параметр | Значення | За замовчуванням |
| --- | --- | --- |
| \`label\` | підпис над полем | обов'язковий |
| \`hint\` | підказка під полем: формат або обмеження; поки є помилка, її не видно | немає |
| \`error\` | текст помилки; порожній — помилки немає | немає |
| \`multiline\` | \`true\` — багаторядкове поле \`<textarea>\` | \`false\` |
| \`counter\` | лічильник символів: \`{ count, limit }\`; скільки введено, рахує форма | немає |
| \`disabled\` | \`true\`, \`false\` | \`false\` |
| \`disabledReason\` | пояснення, чому поле недоступне | немає |
| \`id\` | власний id поля, щоб на нього вело посилання зі зведення помилок | створюється сам |
| \`autoComplete\` | що браузер підставить сам: \`name\`, \`email\`, \`organization\` | немає |
| \`name\`, \`type\`, \`defaultValue\`, \`maxLength\` та інші атрибути | як у звичайного поля | \`type="text"\` |

## Варіанти й стани

- Default: межа \`ink-muted\`, текст \`ink\`, підказка всередині \`ink-muted\`.
- Hover: заливка \`surface\`, межа \`ink\` (з помилкою лишається \`danger\`).
- Focus: контур \`accent\` з відступом.
- Заповнене: значення кольором \`ink\`.
- Підказка: під полем, \`ink-muted\`. Коли з'являється помилка, її текст стає на місце підказки.
- Лічильник: праворуч під полем, \`ink-muted\`, видно й під час помилки. Скрінрідер його не читає, тому ліміт напиши ще й у \`hint\`.
- Помилка: межа \`danger\`, під полем іконка й текст \`danger\`, на полі \`aria-invalid\` і \`aria-describedby\`. Перед текстом є візуально прихований префікс «Error:»: скрінрідер читає «Error: Enter an email…», на екрані його не видно.
- Disabled: \`aria-disabled\` і \`readOnly\`, тож поле лишається у фокусі, але не змінюється. Заливка \`surface\`, межа \`line\`, текст \`ink-muted\`, під полем \`disabledReason\`. Значення такого поля форма все одно надсилає.

## Токени

- Кольори: \`canvas\`, \`surface\`, \`line\`, \`ink\`, \`ink-muted\`, \`accent\`, \`danger\`.
- Текст: \`text-button\` (підпис), \`text-body\` (значення), \`text-caption\` (підказка, помилка, пояснення).
- Радіус: \`rounded-control\`.
- Відступи: \`px-4 py-3\`, \`gap-2\`.

## Коли використовувати

- Для ім'я, email, повідомлення та іншого тексту.
- Підпис не заміняй підказкою всередині поля: вона зникає, коли людина пише.
- У помилці пиши, що саме зробити: «Enter an email like name@company.com».
- Слово «Error» у текст помилки не додавай: його вже читає прихований префікс.
- Для вибору зі списку, прапорців і файлів компонент не підходить.

## Як брати в код

\`\`\`tsx
import { FormField } from "@/components/FormField";

<FormField id="email" label="Email" name="email" type="email" autoComplete="email" />
<FormField label="Message" name="message" multiline maxLength={1000} hint="Up to 1000 characters." />
<FormField label="Email" name="email" error="Enter an email like name@company.com" />
\`\`\`
`,
      },
    },
  },
  argTypes: {
    label: { control: "text", description: "Підпис над полем" },
    hint: { control: "text", description: "Підказка під полем" },
    placeholder: { control: "text", description: "Підказка в порожньому полі" },
    defaultValue: {
      control: "text",
      description: "Значення: порожнє або заповнене поле",
    },
    multiline: {
      control: "boolean",
      type: "boolean",
      description: "Багаторядкове поле",
    },
    id: {
      control: "text",
      description: "Власний id поля для посилань; порожній — створюється сам",
    },
    autoComplete: {
      control: "text",
      description: "Що браузер підставить сам: name, email, organization",
    },
    hasCounter: {
      control: "boolean",
      description:
        "Показати лічильник (лише в історії; у коді передай counter). Тут рахує початкове значення",
    },
    hasError: {
      control: "boolean",
      description: "Показати помилку (лише в історії; у коді передай error)",
    },
    error: { control: "text", description: "Текст помилки" },
    disabled: {
      control: "boolean",
      type: "boolean",
      description: "Вимкнене поле",
    },
    disabledReason: { control: "text", description: "Чому поле недоступне" },
  },
  args: {
    label: "Email",
    hint: "",
    placeholder: "name@company.com",
    defaultValue: "",
    multiline: false,
    hasCounter: false,
    hasError: false,
    error: "Enter an email like name@company.com",
    disabled: false,
    disabledReason: "The form is being sent.",
  },
  // key перемальовує поле, коли в Controls змінюється defaultValue.
  render: ({ hasCounter, hasError, error, multiline, id, ...args }) => (
    <FormField
      key={args.defaultValue}
      {...args}
      id={id || undefined}
      multiline={multiline as true}
      counter={
        hasCounter
          ? { count: args.defaultValue.length, limit: 1000 }
          : undefined
      }
      error={hasError ? error : undefined}
    />
  ),
} satisfies Meta<StoryArgs>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
