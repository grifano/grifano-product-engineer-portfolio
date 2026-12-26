import type { ReactNode } from "react";

interface SectionProps {
  /** Якір секції з `docs/homepage.md`. */
  id: string;
  /** Заголовок секції (`h2`). */
  title: string;
  /** Від 1024 px дві колонки: заголовок ліворуч, решту розставляє сама секція. */
  split?: boolean;
  children?: ReactNode;
}

/** Каркас секції головної: якір, відступ зверху, ширина контенту й заголовок. */
export function Section({ id, title, split = false, children }: SectionProps) {
  const titleId = `${id}-title`;
  return (
    <section
      id={id}
      aria-labelledby={titleId}
      className="scroll-to-heading px-gutter pt-section"
    >
      <div
        className={`mx-auto w-full max-w-page ${split ? "lg:grid lg:grid-cols-2 lg:grid-rows-split lg:gap-x-8" : ""}`}
      >
        <h2 id={titleId} className="text-heading">
          {title}
        </h2>
        {children}
      </div>
    </section>
  );
}
