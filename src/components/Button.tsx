import Link from "next/link";
import {
  useId,
  type ComponentPropsWithoutRef,
  type MouseEvent,
  type ReactNode,
} from "react";

export type ButtonVariant = "primary" | "secondary" | "quiet";
export type ButtonSize = "md" | "lg";

interface ButtonBaseProps {
  /** Вигляд: `primary` — із заливкою, `secondary` — з межею, `quiet` — лише текст. */
  variant?: ButtonVariant;
  /** Розмір: `md` — звичайний, `lg` — великий. */
  size?: ButtonSize;
  /**
   * Вимкнена кнопка. Робиться через `aria-disabled`, тому лишається у фокусі:
   * Tab її не пропускає, скрінрідер читає пояснення. Клік і Enter нічого не роблять.
   */
  disabled?: boolean;
  /** Чому кнопка недоступна. Зв'язується через `aria-describedby`. Працює лише при `disabled`. */
  disabledReason?: string;
  /** Сховати пояснення з екрана й лишити тільки скрінрідеру (коли під кнопкою немає місця). */
  hideReason?: boolean;
}

/** Кнопка-посилання: з `href` рендериться `<a>`, а не `<button>`. */
export interface ButtonLinkProps
  extends ButtonBaseProps,
    Omit<ComponentPropsWithoutRef<"a">, "href"> {
  /** Адреса: сторінка, якір (`#work`) або зовнішня (`https://…`, відкривається в новій вкладці). */
  href: string;
}

export interface ButtonActionProps
  extends ButtonBaseProps,
    Omit<ComponentPropsWithoutRef<"button">, "disabled"> {
  href?: undefined;
}

export type ButtonProps = ButtonLinkProps | ButtonActionProps;

const base =
  "inline-flex items-center justify-center gap-2 rounded-control border text-button " +
  "cursor-pointer outline-accent focus-visible:outline-2 focus-visible:outline-offset-4 " +
  "transition-colors duration-200 motion-reduce:transition-none " +
  "aria-disabled:cursor-not-allowed aria-disabled:text-ink-muted";

const variants: Record<ButtonVariant, string> = {
  primary:
    "border-transparent bg-accent-fill text-ink not-aria-disabled:hover:bg-accent-fill/80 " +
    "aria-disabled:border-line aria-disabled:bg-surface",
  secondary:
    "border-ink-muted text-ink not-aria-disabled:hover:border-ink not-aria-disabled:hover:bg-surface " +
    "aria-disabled:border-line aria-disabled:bg-surface",
  quiet: "border-transparent text-ink not-aria-disabled:hover:text-accent",
};

const sizes: Record<ButtonSize, string> = {
  md: "px-4 py-3",
  lg: "px-6 py-4",
};

function join(...values: (string | false | undefined)[]) {
  return values.filter(Boolean).join(" ") || undefined;
}

/**
 * Кнопка дизайн-системи. Без `href` це `<button>`, з `href` — посилання з тим самим виглядом.
 */
export function Button(props: ButtonProps) {
  return props.href !== undefined ? (
    <ButtonLink {...props} />
  ) : (
    <ButtonAction {...props} />
  );
}

/** Кнопка й пояснення під нею. */
function WithReason({
  control,
  id,
  reason,
  hidden,
}: {
  control: ReactNode;
  id: string;
  reason: string;
  hidden: boolean;
}) {
  return (
    <div className={hidden ? "relative" : "flex flex-col items-start gap-2"}>
      {control}
      <p id={id} className={hidden ? "sr-only" : "text-caption text-ink-muted"}>
        {reason}
      </p>
    </div>
  );
}

function ButtonLink({
  variant = "primary",
  size = "md",
  href,
  target,
  rel,
  disabled = false,
  disabledReason,
  hideReason = false,
  className,
  children,
  "aria-describedby": describedBy,
  ...rest
}: ButtonLinkProps) {
  const reasonId = useId();
  const classes = join(base, variants[variant], sizes[size], className);

  if (disabled) {
    // Без адреси: посилання нікуди не веде, але лишається у фокусі.
    const link = (
      <span
        id={rest.id}
        role="link"
        tabIndex={0}
        aria-disabled="true"
        aria-label={rest["aria-label"]}
        aria-describedby={join(describedBy, disabledReason && reasonId)}
        className={classes}
      >
        {children}
      </span>
    );
    if (!disabledReason) return link;
    return (
      <WithReason
        control={link}
        id={reasonId}
        reason={disabledReason}
        hidden={hideReason}
      />
    );
  }

  const external = /^https?:\/\//.test(href);
  return (
    <Link
      {...rest}
      href={href}
      target={target ?? (external ? "_blank" : undefined)}
      rel={rel ?? (external ? "noopener noreferrer" : undefined)}
      aria-describedby={describedBy}
      className={classes}
    >
      {children}
    </Link>
  );
}

function ButtonAction({
  variant = "primary",
  size = "md",
  disabled = false,
  disabledReason,
  hideReason = false,
  type = "button",
  className,
  onClick,
  children,
  "aria-describedby": describedBy,
  ...rest
}: ButtonActionProps) {
  const reasonId = useId();
  const reason = disabled ? disabledReason : undefined;

  function handleDisabledClick(event: MouseEvent<HTMLButtonElement>) {
    // aria-disabled сам клік не блокує: зупиняємо дію (і submit у формі) вручну.
    event.preventDefault();
  }

  const button = (
    <button
      {...rest}
      type={disabled ? "button" : type}
      aria-disabled={disabled || undefined}
      aria-describedby={join(describedBy, reason && reasonId)}
      onClick={onClick && disabled ? handleDisabledClick : onClick}
      className={join(base, variants[variant], sizes[size], className)}
    >
      {children}
    </button>
  );

  if (!reason) return button;
  return (
    <WithReason
      control={button}
      id={reasonId}
      reason={reason}
      hidden={hideReason}
    />
  );
}
