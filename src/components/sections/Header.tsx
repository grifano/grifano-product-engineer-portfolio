"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Button } from "@/components/Button";
import { Chip } from "@/components/Chip";
import { ExternalIcon } from "@/components/ExternalIcon";
import { Navigation } from "@/components/Navigation";
import { CONTACT_EMAIL, LINKEDIN_URL } from "@/lib/contacts";

const items = [
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

/** Контакти внизу відкритого меню. */
function MenuContacts() {
  return (
    <div className="flex flex-col gap-4 rounded-card bg-surface p-4">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-caption text-ink-muted">Email me</p>
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="rounded-control text-button outline-accent transition-colors duration-200 hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-4 motion-reduce:transition-none"
          >
            {CONTACT_EMAIL}
          </a>
        </div>
        <Button href={LINKEDIN_URL} variant="secondary">
          LinkedIn <ExternalIcon />
        </Button>
      </div>
      <Button href="#contact" size="lg">
        Talk about your team <span aria-hidden="true">→</span>
      </Button>
    </div>
  );
}

/**
 * Шапка сайту: ім'я, поточний статус і меню з якорями на секції головної.
 * Угорі сторінки прозора, після прокрутки або з відкритим меню стає плаваючою плашкою.
 */
export function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 16);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return (
    // Тримає місце шапки в сторінці, сітку, лінію та хрестики; сама плашка закріплена.
    <header
      id="nav"
      className="blueprint-grid relative h-header border-b border-line"
    >
      <div
        data-floating={scrolled || undefined}
        className="group/bar fixed inset-x-0 top-0 z-50 px-gutter"
      >
        <div className="relative mx-auto flex h-header max-w-page items-center justify-between transition-all duration-500 ease-panel group-has-aria-expanded/bar:h-bar group-has-aria-expanded/bar:mt-3 group-data-floating/bar:h-bar group-data-floating/bar:mt-3 motion-reduce:transition-none">
          {/* Плашка трохи ширша за вміст, тож лого й меню під час переходу стоять на місці. */}
          <div
            aria-hidden="true"
            className="absolute -inset-x-3 inset-y-0 scale-x-105 rounded-card border border-line bg-surface/90 opacity-0 backdrop-blur-md transition duration-500 ease-panel group-has-aria-expanded/bar:scale-x-100 group-has-aria-expanded/bar:opacity-100 group-data-floating/bar:scale-x-100 group-data-floating/bar:opacity-100 motion-reduce:transition-none"
          />
          <div className="relative flex w-full items-center justify-between">
            <div className="md:w-3/8">
              <Link
                href="#nav"
                className="rounded-control font-mono text-button outline-accent transition-colors duration-200 hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-4 motion-reduce:transition-none"
              >
                serhii.orlenko
              </Link>
            </div>
            <Chip dot className="hidden md:block">
              Now building: TachoBook
            </Chip>
            <Navigation
              items={items}
              footer={<MenuContacts />}
              className="-mr-3 md:ml-auto"
            />
          </div>
        </div>
      </div>
      <span
        className="top-full hidden crosshair-1 md:block"
        aria-hidden="true"
      />
      <span
        className="top-full hidden crosshair-8 md:block"
        aria-hidden="true"
      />
    </header>
  );
}
