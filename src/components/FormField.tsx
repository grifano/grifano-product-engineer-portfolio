import { useId, type ComponentPropsWithoutRef } from "react";

interface FormFieldBaseProps {
  /** Підпис поля. Завжди стоїть над полем і прив'язаний до нього (`<label for>`). */
  label: string;
  /** Підказка під полем: формат або обмеження. Поки є помилка, замість неї стоїть текст помилки. */
  hint?: string;
  /**
   * Текст помилки. Непорожній рядок вмикає стан помилки: межа `danger`, під полем
   * іконка й текст, на полі `aria-invalid` і зв'язок через `aria-describedby`.
   * Перед текстом стоїть прихований префікс «Error:»: його чує лише скрінрідер.
   */
  error?: string;
  /**
   * Лічильник символів праворуч під полем: «24 / 1000». Рахує той, хто бере поле.
   * Від скрінрідера схований: ліміт він читає з `hint`.
   */
  counter?: { count: number; limit: number };
  /** Вимкнене поле. Робиться через `aria-disabled` і `readOnly`, тому лишається у фокусі. */
  disabled?: boolean;
  /** Чому поле недоступне. Стоїть під полем і читається скрінрідером. Працює лише при `disabled`. */
  disabledReason?: string;
  /** Клас для зовнішньої обгортки. */
  className?: string;
}

export interface FormInputProps
  extends
    FormFieldBaseProps,
    Omit<ComponentPropsWithoutRef<"input">, "className" | "disabled"> {
  multiline?: false;
}

export interface FormTextareaProps
  extends
    FormFieldBaseProps,
    Omit<ComponentPropsWithoutRef<"textarea">, "className" | "disabled"> {
  /** Багаторядкове поле: рендериться `<textarea>`. */
  multiline: true;
}

export type FormFieldProps = FormInputProps | FormTextareaProps;

const control =
  "w-full rounded-control border bg-canvas px-4 py-3 text-body text-ink " +
  "placeholder:text-ink-muted outline-accent focus-visible:outline-2 focus-visible:outline-offset-4 " +
  "transition-colors duration-200 motion-reduce:transition-none not-aria-disabled:hover:bg-surface " +
  "aria-disabled:cursor-not-allowed aria-disabled:border-line aria-disabled:bg-surface aria-disabled:text-ink-muted";

const borders = {
  default: "border-ink-muted not-aria-disabled:hover:border-ink",
  error: "border-danger",
};

/** Поле форми: підпис над полем, під полем підказка або помилка. */
export function FormField({
  label,
  hint,
  error,
  counter,
  disabled = false,
  disabledReason,
  className,
  id,
  multiline = false,
  readOnly,
  "aria-describedby": describedBy,
  ...rest
}: FormFieldProps) {
  const autoId = useId();
  const fieldId = id ?? autoId;
  const hintId = `${fieldId}-hint`;
  const errorId = `${fieldId}-error`;
  const reasonId = `${fieldId}-reason`;
  const showError = Boolean(error) && !disabled;
  const showHint = Boolean(hint) && !showError;
  const showReason = disabled && Boolean(disabledReason);

  const shared = {
    id: fieldId,
    readOnly: disabled || readOnly,
    "aria-disabled": disabled || undefined,
    "aria-invalid": showError || undefined,
    "aria-describedby":
      [
        describedBy,
        showHint && hintId,
        showError && errorId,
        showReason && reasonId,
      ]
        .filter(Boolean)
        .join(" ") || undefined,
    className: `${control} ${showError ? borders.error : borders.default}`,
  };

  return (
    <div className={`flex flex-col gap-2 ${className ?? ""}`}>
      <label
        htmlFor={fieldId}
        className={`text-button ${disabled ? "text-ink-muted" : "text-ink"}`}
      >
        {label}
      </label>
      {multiline ? (
        <textarea
          rows={5}
          {...(rest as ComponentPropsWithoutRef<"textarea">)}
          {...shared}
        />
      ) : (
        <input
          type="text"
          {...(rest as ComponentPropsWithoutRef<"input">)}
          {...shared}
        />
      )}
      {(showHint || showError || counter) && (
        <div className="flex items-start gap-4">
          {showHint && (
            <p id={hintId} className="text-caption text-ink-muted">
              {hint}
            </p>
          )}
          {showError && (
            <p id={errorId} className="flex gap-2 text-caption text-danger">
              <svg
                aria-hidden="true"
                viewBox="0 0 16 16"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                className="h-lh w-4 shrink-0"
              >
                <circle cx="8" cy="8" r="6.5" />
                <path d="M8 4.5v4M8 11.25v.01" />
              </svg>
              <span>
                <span className="sr-only">Error:</span> {error}
              </span>
            </p>
          )}
          {counter && (
            <p
              aria-hidden="true"
              className="ml-auto shrink-0 text-caption text-ink-muted tabular-nums"
            >
              {counter.count} / {counter.limit}
            </p>
          )}
        </div>
      )}
      {showReason && (
        <p id={reasonId} className="text-caption text-ink-muted">
          {disabledReason}
        </p>
      )}
    </div>
  );
}
