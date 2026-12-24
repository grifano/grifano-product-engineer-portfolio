interface MenuIconProps {
  /** Меню відкрите: лінії складаються в хрестик. */
  open?: boolean;
}

const line =
  "origin-center transition duration-300 ease-panel motion-reduce:transition-none ";

/** Значок меню з макета: дві довгі лінії й одна коротка. Колір бере з тексту. */
export function MenuIcon({ open = false }: MenuIconProps) {
  // Усі лінії намальовані по центру й розсунуті зсувом: так вони обертаються навколо середини.
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 22 14"
      stroke="currentColor"
      strokeWidth="2"
      className="h-4 w-6 overflow-visible"
    >
      <path
        d="M0 7h22"
        className={line + (open ? "rotate-45" : "-translate-y-1.5")}
      />
      <path d="M0 7h22" className={line + (open ? "-rotate-45" : "")} />
      <path
        d="M8 7h14"
        className={line + (open ? "opacity-0" : "translate-y-1.5")}
      />
    </svg>
  );
}
