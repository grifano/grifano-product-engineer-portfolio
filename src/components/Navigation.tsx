"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { Button } from "./Button";
import { MenuIcon } from "./MenuIcon";

export interface NavigationItem {
  /** Текст пункту. */
  label: string;
  /** Адреса: сторінка або якір. */
  href: string;
  /** Вимкнений пункт: без адреси, але лишається у фокусі. */
  disabled?: boolean;
  /** Чому пункт вимкнений. Читає скрінрідер (`aria-describedby`), на екрані не видно. */
  disabledReason?: string;
}

export interface NavigationProps {
  /** Пункти в порядку показу. */
  items: NavigationItem[];
  /** Адреса поточної сторінки: цей пункт отримує вигляд активного й `aria-current="page"`. */
  activeHref?: string;
  /** Назва навігації для скрінрідера. */
  label?: string;
  /** Вміст унизу відкритого меню, наприклад контакти. У ряду (від 1024 px) не показується. */
  footer?: ReactNode;
  /** Клас для зовнішнього `nav`. */
  className?: string;
}

// Рух меню. Клас стоїть, лише поки меню відкрите або закривається: інакше воно
// майнуло б екраном, коли вікно звужується з ряду до кнопки.
const motion =
  "motion-safe:max-lg:transition-all motion-safe:max-lg:duration-400 motion-safe:max-lg:ease-panel motion-reduce:transition-none ";
// Пункти з'являються один за одним; закривається все разом, без затримок.
const step = 30;

const itemBase =
  "flex items-center justify-between gap-4 rounded-control px-4 py-3 text-heading lg:text-button " +
  "outline-accent focus-visible:outline-2 focus-visible:outline-offset-4 " +
  "transition-colors duration-200 motion-reduce:transition-none ";
const itemDefault =
  "text-ink hover:bg-ink/10 lg:text-ink-muted lg:hover:text-ink";
const itemActive = "text-ink hover:bg-ink/10";
// Підкреслення стоїть на тексті, а не на посиланні: інакше воно потрапляє і під стрілку.
const labelActive = "underline decoration-accent underline-offset-8";
const itemDisabled =
  "cursor-not-allowed text-ink-muted line-through decoration-ink-muted";

/**
 * Меню сайту. Від 1024 px пункти стоять у ряд, вужче — кнопка «Menu»
 * відкриває їх на весь екран: пункти зверху, `footer` унизу.
 *
 * Відкрите меню лежить під рештою шапки (`-z-10`), тому шапка має створювати
 * власний шар: `fixed` або `relative` разом із `z-*`.
 */
export function Navigation({
  items,
  activeHref,
  label = "Main",
  footer,
  className,
}: NavigationProps) {
  const [open, setOpen] = useState(false);
  const [closing, setClosing] = useState(false);
  const listId = useId();
  const navRef = useRef<HTMLElement>(null);

  function close() {
    setOpen(false);
    setClosing(true);
  }

  useEffect(() => {
    if (!open) return;

    const root = document.documentElement;
    const previousOverflow = root.style.overflow;
    root.style.overflow = "hidden";

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      close();
      navRef.current?.querySelector("button")?.focus();
    }

    // Екран став широким: меню на весь екран більше немає, прокрутку повертаємо.
    const wide = window.matchMedia("(width >= 64rem)");
    const handleWide = () => {
      setOpen(false);
      setClosing(false);
    };

    // Натиск поза меню, наприклад на лого в шапці.
    const handlePointerDown = (event: PointerEvent) => {
      if (!navRef.current?.contains(event.target as Node)) close();
    };

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("pointerdown", handlePointerDown);
    wide.addEventListener("change", handleWide);
    return () => {
      root.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("pointerdown", handlePointerDown);
      wide.removeEventListener("change", handleWide);
    };
  }, [open]);

  const animated = open || closing ? motion : "";
  const reveal =
    animated + (open ? "" : "max-lg:-translate-y-3 max-lg:opacity-0");
  const delay = (index: number) =>
    open ? { transitionDelay: `${(index + 1) * step}ms` } : undefined;

  return (
    <nav
      ref={navRef}
      aria-label={label}
      className={className}
      onBlur={(event) => {
        // Tab вийшов за межі меню: закриваємо, щоб фокус не лишився під ним.
        const next = event.relatedTarget;
        if (open && next && !navRef.current?.contains(next)) close();
      }}
    >
      <Button
        variant="quiet"
        aria-expanded={open}
        aria-controls={listId}
        onClick={() => {
          if (open) {
            close();
          } else {
            setOpen(true);
            setClosing(false);
          }
        }}
        className="font-mono uppercase lg:hidden"
      >
        {open ? "Close" : "Menu"}
        <MenuIcon open={open} />
      </Button>
      <div
        id={listId}
        onClick={(event) => {
          // Вибір посилання, зокрема у footer, закриває меню.
          if (open && (event.target as Element).closest("a")) close();
        }}
        onTransitionEnd={(event) => {
          if (event.target === event.currentTarget && !open) setClosing(false);
        }}
        className={
          "max-lg:fixed max-lg:inset-0 max-lg:-z-10 max-lg:flex max-lg:flex-col max-lg:gap-3 max-lg:overflow-y-auto max-lg:bg-canvas max-lg:px-gutter max-lg:pt-header max-lg:pb-3 lg:contents " +
          animated +
          (open ? "" : "max-lg:invisible max-lg:opacity-0")
        }
      >
        <ul className="flex gap-2 max-lg:-mx-3 max-lg:mt-3 max-lg:flex-col max-lg:gap-0 max-lg:divide-y max-lg:divide-line max-lg:rounded-card max-lg:bg-surface max-lg:p-2">
          {items.map((item, index) => {
            if (item.disabled) {
              const reasonId = `${listId}-reason-${index}`;
              return (
                <li
                  key={item.href}
                  style={delay(index)}
                  className={"relative " + reveal}
                >
                  <span
                    role="link"
                    tabIndex={0}
                    aria-disabled="true"
                    aria-describedby={
                      item.disabledReason ? reasonId : undefined
                    }
                    className={itemBase + itemDisabled}
                  >
                    {item.label}
                  </span>
                  {item.disabledReason && (
                    <span id={reasonId} className="sr-only">
                      {item.disabledReason}
                    </span>
                  )}
                </li>
              );
            }
            const active = item.href === activeHref;
            return (
              <li key={item.href} style={delay(index)} className={reveal}>
                <Link
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={itemBase + (active ? itemActive : itemDefault)}
                >
                  <span className={active ? labelActive : undefined}>
                    {item.label}
                  </span>
                  <span
                    aria-hidden="true"
                    className="text-title text-ink-muted lg:hidden"
                  >
                    →
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
        {footer && (
          <div
            style={delay(items.length)}
            className={"-mx-3 mt-auto lg:hidden " + reveal}
          >
            {footer}
          </div>
        )}
      </div>
    </nav>
  );
}
