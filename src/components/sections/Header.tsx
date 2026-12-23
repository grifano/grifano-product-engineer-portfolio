import Link from "next/link";
import { Chip } from "@/components/Chip";
import { Navigation } from "@/components/Navigation";

const items = [
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

/** Шапка сайту: ім'я, поточний статус і меню з якорями на секції головної. */
export function Header() {
  return (
    <header
      id="nav"
      className="blueprint-grid relative flex h-header items-center border-b border-line px-gutter"
    >
      <div className="mx-auto flex w-full max-w-page items-center justify-between">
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
        <Navigation items={items} className="-mr-4 md:ml-auto" />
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
