"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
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
  /** Клас для зовнішнього `nav`. */
  className?: string;
}

// Рух панелі. Клас ставимо лише на час відкриття й закриття, щоб панель не майнула
// екраном, коли вікно звужується з ряду до кнопки.
const motion = "motion-safe:max-lg:duration-500 motion-safe:max-lg:ease-panel";

const itemBase =
  "block rounded-control px-4 py-3 text-heading lg:text-button " +
  "outline-accent focus-visible:outline-2 focus-visible:outline-offset-4 " +
  "transition-colors duration-200 motion-reduce:transition-none ";
const itemDefault = "text-ink-muted hover:bg-surface hover:text-ink";
const itemActive =
  "text-ink underline decoration-accent underline-offset-8 hover:bg-surface";
const itemDisabled =
  "cursor-not-allowed text-ink-muted line-through decoration-ink-muted";

/**
 * Меню сайту. Від 1024 px пункти стоять у ряд, вужче — кнопка «Menu»
 * відкриває їх на весь екран: панель виїжджає справа.
 */
export function Navigation({
  items,
  activeHref,
  label = "Main",
  className,
}: NavigationProps) {
  const [open, setOpen] = useState(false);
  const [moving, setMoving] = useState(false);
  const listId = useId();
  const navRef = useRef<HTMLElement>(null);

  function close() {
    setOpen(false);
    setMoving(true);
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
      setMoving(false);
    };

    document.addEventListener("keydown", handleKeyDown);
    wide.addEventListener("change", handleWide);
    return () => {
      root.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
      wide.removeEventListener("change", handleWide);
    };
  }, [open]);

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
          setOpen(!open);
          setMoving(true);
        }}
        className="relative z-50 font-mono uppercase lg:hidden"
      >
        {open ? "Close" : "Menu"}
        <MenuIcon />
      </Button>
      {/* Обгортка обрізає панель, поки та за правим краєм: сторінка не отримує прокрутки вбік. */}
      <div
        onTransitionEnd={(event) => {
          if (event.target === event.currentTarget) setMoving(false);
        }}
        className={
          "max-lg:fixed max-lg:inset-0 max-lg:z-40 max-lg:overflow-hidden lg:contents " +
          `${open ? "" : "max-lg:invisible"} ${moving ? "motion-safe:max-lg:transition-all " + motion : ""}`
        }
      >
        <ul
          id={listId}
          className={
            "flex gap-2 max-lg:h-full max-lg:flex-col max-lg:justify-center-safe max-lg:overflow-y-auto max-lg:bg-canvas max-lg:p-4 " +
            `${open ? "" : "max-lg:translate-x-full"} ${moving ? "motion-safe:max-lg:transition-transform " + motion : ""}`
          }
        >
          {items.map((item, index) => {
            if (item.disabled) {
              const reasonId = `${listId}-reason-${index}`;
              return (
                <li key={item.href} className="relative">
                  <span
                    role="link"
                    tabIndex={0}
                    aria-disabled="true"
                    aria-describedby={item.disabledReason ? reasonId : undefined}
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
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  onClick={open ? close : undefined}
                  className={itemBase + (active ? itemActive : itemDefault)}
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </nav>
  );
}
