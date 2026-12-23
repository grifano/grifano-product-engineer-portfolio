"use client";

import { useEffect, useState } from "react";

const ROLES = ["prototype with AI", "mobile & web apps"];
const TYPE_MS = 70;
const ERASE_MS = 35;
const HOLD_MS = 2400;

type State = { role: number; length: number; erasing: boolean };

function next({ role, length, erasing }: State): State {
  if (erasing) {
    return length > 0
      ? { role, length: length - 1, erasing }
      : { role: (role + 1) % ROLES.length, length: 1, erasing: false };
  }
  return length < ROLES[role].length
    ? { role, length: length + 1, erasing }
    : { role, length: length - 1, erasing: true };
}

/** Types and erases the roles in turn. Stays still with reduced motion. */
export function RoleLine() {
  const [state, setState] = useState<State>({
    role: 0,
    length: ROLES[0].length,
    erasing: false,
  });

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const isComplete =
      !state.erasing && state.length === ROLES[state.role].length;
    const delay = isComplete ? HOLD_MS : state.erasing ? ERASE_MS : TYPE_MS;
    const timer = setTimeout(() => setState(next), delay);
    return () => clearTimeout(timer);
  }, [state]);

  return (
    <p className="font-mono text-body">
      <span className="sr-only">{ROLES.join(", ")}</span>
      <span className="flex items-center gap-2" aria-hidden="true">
        <span className="text-accent">[</span>
        <span className="whitespace-pre empty:hidden">
          {ROLES[state.role].slice(0, state.length)}
        </span>
        <span className="h-lh w-2 animate-caret bg-accent-fill motion-reduce:animate-none" />
        <span className="text-accent">]</span>
      </span>
    </p>
  );
}
