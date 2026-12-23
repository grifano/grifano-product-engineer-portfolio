import type { ReactNode } from "react";

export interface ChipProps {
  /** Короткий текст, два-три слова. */
  children: ReactNode;
  /** Показати крапку-індикатор: щось відбувається зараз. */
  dot?: boolean;
  /** Клас для положення й видимості. */
  className?: string;
}

/** Коротка неінтерактивна позначка, наприклад поточний статус. */
export function Chip({ children, dot = false, className = "" }: ChipProps) {
  return (
    <p
      className={`w-fit rounded-control border border-line bg-surface px-3 py-2 font-mono text-label whitespace-nowrap text-ink-muted uppercase ${className}`}
    >
      <span className="flex items-center gap-2">
        {dot && (
          <span
            aria-hidden="true"
            className="size-2 rounded-control bg-accent-fill"
          />
        )}
        {children}
      </span>
    </p>
  );
}
