// Спільні правила форми заявки: їх виконує і браузер, і сервер.
// Тексти: таблиця «Тексти форми» в docs/homepage.md.

export const MESSAGE_LIMIT = 1000;

/** Поле-пастка для ботів. Назва нейтральна, щоб автозаповнення її не чіпало. */
export const TRAP_FIELD = "form_check";

export const FIELDS = ["name", "email", "message"] as const;
export type ContactField = (typeof FIELDS)[number];
export type ContactValues = Record<ContactField, string>;
export type ContactErrors = Partial<ContactValues>;

export type ContactState =
  | { status: "idle" }
  /** Введене повертаємо разом із помилками: React 19 скидає поля після action. */
  | { status: "invalid"; errors: ContactErrors; values: ContactValues }
  /** Повідомлення не надіслано: форма лишається із введеним. */
  | { status: "failed"; values: ContactValues }
  | { status: "success" };

/** Значення полів так, як їх ввела людина. */
export function readValues(formData: FormData): ContactValues {
  const read = (field: ContactField) => {
    const value = formData.get(field);
    // Форма надсилає перенос рядка двома знаками, а людина бачить один.
    return typeof value === "string" ? value.replace(/\r\n?/g, "\n") : "";
  };
  return { name: read("name"), email: read("email"), message: read("message") };
}

/** Ті самі значення без пробілів на початку й у кінці. */
export function trimValues(values: ContactValues): ContactValues {
  return {
    name: values.name.trim(),
    email: values.email.trim(),
    message: values.message.trim(),
  };
}

/** Скільки символів рахуємо в повідомленні: без пробілів на початку й у кінці. */
export function countMessage(message: string) {
  return message.replace(/\r\n?/g, "\n").trim().length;
}

/** Помилки за полями. Порожній об'єкт: усе гаразд. */
export function validate(values: ContactValues): ContactErrors {
  const { name, email, message } = trimValues(values);
  const errors: ContactErrors = {};

  if (!name) errors.name = "Enter your name";

  if (!email) errors.email = "Enter your email";
  else if (!/^[^\s@]+@[^\s@.]+(\.[^\s@.]+)+$/.test(email))
    errors.email = "Enter your email in the format name@example.com";

  if (!message) errors.message = "Enter your message";
  else if (countMessage(message) > MESSAGE_LIMIT)
    errors.message = "Your message must be 1000 characters or fewer";

  return errors;
}

/** Стан «є помилки» або `null`, якщо поля заповнені правильно. */
export function findErrors(formData: FormData): ContactState | null {
  const values = readValues(formData);
  const errors = validate(values);
  return Object.keys(errors).length > 0
    ? { status: "invalid", errors, values }
    : null;
}
