"use client";

import { useLayoutEffect } from "react";

function toggleTheme() {
  const root = document.documentElement;
  const system = matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
  const next = (root.dataset.theme ?? system) === "dark" ? "light" : "dark";

  // Choosing the system's own theme goes back to following the system.
  if (next === system) delete root.dataset.theme;
  else root.dataset.theme = next;

  try {
    if (next === system) localStorage.removeItem("theme");
    else localStorage.setItem("theme", next);
  } catch {
    // Storage can be blocked. The theme still changes for this visit.
  }
}

/**
 * ThemeScript does this while the HTML loads. The "not found" page is built in the
 * browser instead, where that script doesn't run.
 */
function applySavedTheme() {
  try {
    const saved = localStorage.getItem("theme");
    if (saved === "light" || saved === "dark") {
      document.documentElement.dataset.theme = saved;
    }
  } catch {
    // Storage can be blocked. The page follows the system.
  }
}

export function ThemeToggle() {
  useLayoutEffect(applySavedTheme, []);

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label="Switch between light and dark theme"
      className="-m-3 cursor-pointer p-3 text-muted hover:text-foreground motion-safe:transition-colors"
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 20 20"
        className="size-5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      >
        <circle cx="10" cy="10" r="7.25" />
        <path d="M10 2.75a7.25 7.25 0 0 1 0 14.5z" fill="currentColor" />
      </svg>
    </button>
  );
}
