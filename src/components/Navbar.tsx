"use client";

import { useEffect, useState } from "react";
import { Moon, ShieldCheck, Sun } from "lucide-react";

export function Navbar() {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const savedTheme = window.localStorage.getItem("cincheck-theme");
    if (savedTheme === "dark") {
      document.documentElement.dataset.theme = "dark";
      setIsDark(true);
    }
  }, []);

  const toggleTheme = () => {
    const nextIsDark = !isDark;
    document.documentElement.dataset.theme = nextIsDark ? "dark" : "light";
    window.localStorage.setItem("cincheck-theme", nextIsDark ? "dark" : "light");
    setIsDark(nextIsDark);
  };

  return (
    <header className="sticky top-0 z-30 border-b border-[#E2E8F0] bg-white/95 shadow-xs backdrop-blur">
      <nav
        aria-label="Primary navigation"
        className="mx-auto max-w-7xl px-4 py-2 sm:px-6"
      >
        <div className="flex items-center justify-between gap-4">
          <a
            href="#home"
            className="inline-flex min-h-11 items-center gap-2 rounded text-lg font-bold text-[#102A43] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E]"
          >
            <ShieldCheck className="h-6 w-6 text-[#0F766E]" aria-hidden="true" />
            <span>CINCheck</span>
          </a>

          <ul className="hidden items-center gap-4 text-sm font-medium text-[#102A43] sm:flex sm:gap-6">
            <li>
              <a
                href="#home"
                className="inline-flex min-h-11 items-center rounded px-1 transition-colors duration-150 hover:text-[#0F766E] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E]"
              >
                Home
              </a>
            </li>
            <li>
              <a
                href="#how-it-works"
                className="inline-flex min-h-11 items-center rounded px-1 transition-colors duration-150 hover:text-[#0F766E] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E]"
              >
                How It Works
              </a>
            </li>
            <li>
              <a
                href="#about"
                className="inline-flex min-h-11 items-center rounded px-1 transition-colors duration-150 hover:text-[#0F766E] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E]"
              >
                About
              </a>
            </li>
          </ul>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={`Switch to ${isDark ? "light" : "dark"} mode`}
            aria-pressed={isDark}
            className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-lg border border-[#E2E8F0] bg-white text-[#102A43] transition-colors duration-150 hover:bg-slate-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E]"
          >
            {isDark ? (
              <Sun className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Moon className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>

        <ul className="mt-1 flex min-h-11 items-center justify-between gap-2 border-t border-[#E2E8F0] pt-1 text-sm font-medium text-[#102A43] sm:hidden">
          <li>
            <a
              href="#home"
              className="inline-flex min-h-11 items-center rounded px-2 transition-colors duration-150 hover:text-[#0F766E] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E]"
            >
              Home
            </a>
          </li>
          <li>
            <a
              href="#how-it-works"
              className="inline-flex min-h-11 items-center rounded px-2 transition-colors duration-150 hover:text-[#0F766E] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E]"
            >
              How It Works
            </a>
          </li>
          <li>
            <a
              href="#about"
              className="inline-flex min-h-11 items-center rounded px-2 transition-colors duration-150 hover:text-[#0F766E] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E]"
            >
              About
            </a>
          </li>
        </ul>
      </nav>
    </header>
  );
}
