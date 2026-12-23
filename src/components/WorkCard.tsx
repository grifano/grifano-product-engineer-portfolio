import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { useId } from "react";

export interface WorkCardProps {
  /** Назва роботи: заголовок `h3` під обкладинкою. */
  title: string;
  /** Короткий опис: одне-два речення. */
  description: string;
  /** Обкладинка, імпортована з `src/assets`. */
  image: StaticImageData;
  /** Опис картинки для скрінрідера. Порожній, якщо картинка нічого не додає до назви. */
  imageAlt?: string;
  /** Адреса, куди веде вся картка. */
  href: string;
  /** Ширина картинки на різних екранах (атрибут `sizes`). Підлаштуй під сітку. */
  sizes?: string;
  /** Вимкнена картка (кейс ще не готовий): без адреси, але лишається у фокусі. */
  disabled?: boolean;
  /** Чому картка вимкнена. Стоїть під описом, зв'язана через `aria-describedby`. */
  disabledReason?: string;
  /** Клас для зовнішнього елемента (ширина в сітці тощо). */
  className?: string;
}

const base =
  "group flex flex-col overflow-hidden rounded-card border border-line bg-surface " +
  "outline-accent focus-visible:outline-2 focus-visible:outline-offset-4 " +
  "transition-colors duration-200 motion-reduce:transition-none " +
  "not-aria-disabled:hover:border-accent aria-disabled:cursor-not-allowed";

/** Картка роботи: обкладинка, назва й короткий опис. Уся картка — одне посилання. */
export function WorkCard({
  title,
  description,
  image,
  imageAlt = "",
  href,
  sizes = "(min-width: 64rem) 50vw, 100vw",
  disabled = false,
  disabledReason,
  className,
}: WorkCardProps) {
  const reasonId = useId();
  const reason = disabled ? disabledReason : undefined;
  const classes = `${base} ${className ?? ""}`;

  const content = (
    <>
      <div className="relative aspect-cover w-full">
        <Image
          src={image}
          alt={imageAlt}
          fill
          sizes={sizes}
          className="object-cover group-aria-disabled:grayscale"
        />
      </div>
      <div className="flex flex-col gap-2 p-6">
        <h3 className="text-title text-ink transition-colors duration-200 motion-reduce:transition-none group-not-aria-disabled:group-hover:text-accent group-aria-disabled:text-ink-muted">
          {title}
        </h3>
        <p className="text-body text-ink-muted">{description}</p>
        {reason && (
          <p id={reasonId} className="text-caption text-ink-muted">
            {reason}
          </p>
        )}
      </div>
    </>
  );

  if (disabled) {
    return (
      <div
        role="link"
        tabIndex={0}
        aria-disabled="true"
        aria-describedby={reason ? reasonId : undefined}
        className={classes}
      >
        {content}
      </div>
    );
  }

  return (
    <Link href={href} className={classes}>
      {content}
    </Link>
  );
}
