import type { ReactNode } from "react";

interface SectionProps {
  /** Якір секції з `docs/homepage.md`. */
  id: string;
  /** Заголовок секції (`h2`). */
  title: string;
  children?: ReactNode;
}

/** Каркас секції головної: якір, відступ зверху, ширина контенту й заголовок. */
export function Section({ id, title, children }: SectionProps) {
  const titleId = `${id}-title`;
  return (
    <section
      id={id}
      aria-labelledby={titleId}
      className="scroll-to-heading px-gutter pt-section"
    >
      <div className="mx-auto w-full max-w-page">
        <h2 id={titleId} className="text-heading">
          {title}
        </h2>
        {children}
      </div>
    </section>
  );
}
