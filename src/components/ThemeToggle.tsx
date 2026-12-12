"use client";

import { FiMoon, FiSun } from "react-icons/fi";

export default function ThemeToggle() {
  function toggleTheme() {
    const root = document.documentElement;
    const dark = root.classList.toggle("dark");
    root.classList.toggle("light", !dark);
    try {
      localStorage.setItem("theme", dark ? "dark" : "light");
    } catch {
      // The current theme still works when browser storage is disabled.
    }
  }

  return (
    <button type="button" className="icon-button" onClick={toggleTheme} aria-label="Toggle color theme">
      <FiMoon className="theme-moon" aria-hidden="true" />
      <FiSun className="theme-sun" aria-hidden="true" />
    </button>
  );
}
