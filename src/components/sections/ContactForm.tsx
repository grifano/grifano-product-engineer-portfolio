"use client";

import {
  useActionState,
  useEffect,
  useRef,
  useState,
  type FormEvent,
  type MouseEvent,
} from "react";
import { Button } from "@/components/Button";
import { FormField } from "@/components/FormField";
import {
  countMessage,
  FIELDS,
  findErrors,
  MESSAGE_LIMIT,
  readValues,
  TRAP_FIELD,
  type ContactField,
  type ContactState,
} from "@/lib/contact-form";
import { CONTACT_EMAIL } from "@/lib/contacts";
import { sendContact } from "@/lib/send-contact";

const fieldId = (field: ContactField) => `contact-${field}`;

async function submit(
  _: ContactState,
  formData: FormData,
): Promise<ContactState> {
  // Спершу перевіряємо в браузері, щоб відповідь була миттєва. Сервер перевіряє ще раз.
  const invalid = findErrors(formData);
  if (invalid) return invalid;
  try {
    return await sendContact(formData);
  } catch {
    // Немає інтернету або сервер не відповів.
    return { status: "failed" as const, values: readValues(formData) };
  }
}

/** Переводить фокус на поле і показує його разом із міткою. */
function goToField(event: MouseEvent, field: ContactField) {
  const control = document.getElementById(fieldId(field));
  if (!(control instanceof HTMLElement)) return;
  event.preventDefault();
  control.focus({ preventScroll: true });
  document
    .querySelector(`label[for="${control.id}"]`)
    ?.scrollIntoView({ block: "nearest" });
}

/**
 * Форма заявки: поля, помилки після надсилання, пастка для ботів і повідомлення про успіх.
 * Стоїть у сітці секції Contact: від 1024 px форма праворуч, зведення помилок ліворуч під контактами.
 */
export function ContactForm() {
  const [state, formAction, pending] = useActionState(submit, {
    status: "idle",
  });
  const [count, setCount] = useState(0);
  const sending = useRef(false);
  const summary = useRef<HTMLDivElement>(null);
  const result = useRef<HTMLDivElement>(null);

  useEffect(() => {
    sending.current = false;
    if (state.status === "invalid") summary.current?.focus();
    // Повідомлення стоїть над кнопкою: фокус показує його на вузькому екрані.
    if (state.status === "success" || state.status === "failed")
      result.current?.focus();
  }, [state]);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    // Друге натискання, поки перше ще в дорозі, не надсилає форму вдруге.
    if (sending.current) event.preventDefault();
    sending.current = true;
  }

  const errors = state.status === "invalid" ? state.errors : {};
  const values = "values" in state ? state.values : undefined;
  const field = (name: ContactField) => ({
    id: fieldId(name),
    name,
    error: errors[name],
    defaultValue: values?.[name],
    readOnly: pending,
  });

  return (
    <>
      {state.status === "invalid" && (
        <div
          ref={summary}
          role="group"
          aria-labelledby="contact-errors"
          tabIndex={-1}
          className="mt-8 flex flex-col gap-2 rounded-control text-body italic outline-accent focus-visible:outline-2 focus-visible:outline-offset-4 md:max-w-xl lg:col-start-1 lg:row-start-4 lg:self-start"
        >
          <h3 id="contact-errors">Fix these fields to send your message</h3>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {FIELDS.filter((name) => errors[name]).map((name) => (
              <li key={name}>
                <a
                  href={`#${fieldId(name)}`}
                  onClick={(event) => goToField(event, name)}
                  className="rounded-control text-danger underline outline-accent transition-colors duration-200 hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-4 motion-reduce:transition-none"
                >
                  {errors[name]}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="mt-8 md:max-w-xl lg:col-start-2 lg:row-span-4 lg:row-start-1 lg:mt-0 lg:w-full lg:justify-self-end">
        <div
          ref={result}
          role="status"
          tabIndex={-1}
          className="rounded-control text-lead outline-accent focus-visible:outline-2 focus-visible:outline-offset-4"
        >
          {state.status === "success" &&
            "Thank you, I got your message. I'll reply to your email within 24 hours."}
          {state.status === "failed" && (
            <p className="mb-6">
              Your message wasn&apos;t sent. Try again or email me at{" "}
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="rounded-control text-accent underline outline-accent transition-colors duration-200 hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-4 motion-reduce:transition-none"
              >
                {CONTACT_EMAIL}
              </a>
              .
            </p>
          )}
        </div>

        {state.status !== "success" && (
          <form
            action={formAction}
            onSubmit={handleSubmit}
            noValidate
            className="flex flex-col gap-6"
          >
            <FormField
              {...field("name")}
              label="Your name"
              autoComplete="name"
            />
            <FormField
              {...field("email")}
              label="Your email"
              type="email"
              autoComplete="email"
            />
            <FormField
              {...field("message")}
              label="Your message"
              multiline
              hint="Up to 1000 characters"
              counter={{ count, limit: MESSAGE_LIMIT }}
              onChange={(event) => setCount(countMessage(event.target.value))}
            />

            <div aria-hidden="true" className="sr-only">
              <label htmlFor="contact-form-check">Leave this field empty</label>
              <input
                id="contact-form-check"
                name={TRAP_FIELD}
                type="text"
                tabIndex={-1}
                autoComplete="off"
              />
            </div>

            <div className="flex flex-col gap-3 md:items-start">
              <Button type="submit" size="lg" disabled={pending}>
                {pending ? "Sending…" : "Send message"}
              </Button>
              <p className="text-caption text-ink-muted">
                I reply within 24 hours. I only use your details to answer you.
              </p>
            </div>
          </form>
        )}
      </div>
    </>
  );
}
