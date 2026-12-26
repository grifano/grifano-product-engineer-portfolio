/** Стрілка «↗» для посилань, що відкриваються в новій вкладці. */
export function ExternalIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="size-4 shrink-0"
    >
      <path d="M4 12 12 4M5.5 4H12v6.5" />
    </svg>
  );
}
