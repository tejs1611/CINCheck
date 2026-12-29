import { ShieldCheck } from "lucide-react";

export function Navbar() {
  return (
    <header className="border-b border-[#E2E8F0] bg-white">
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6"
      >
        <a
          href="#home"
          className="flex items-center gap-2 text-lg font-bold text-[#102A43] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E] rounded"
        >
          <ShieldCheck className="h-6 w-6 text-[#0F766E]" aria-hidden="true" />
          <span>CINCheck</span>
        </a>

        <ul className="flex items-center gap-4 text-sm font-medium text-[#102A43] sm:gap-6">
          <li>
            <a
              href="#home"
              className="hover:text-[#0F766E] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E] rounded px-1 py-0.5"
            >
              Home
            </a>
          </li>
          <li>
            <a
              href="#how-it-works"
              className="hover:text-[#0F766E] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E] rounded px-1 py-0.5"
            >
              How it works
            </a>
          </li>
          <li>
            <a
              href="#about"
              className="hover:text-[#0F766E] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E] rounded px-1 py-0.5"
            >
              About
            </a>
          </li>
        </ul>
      </nav>
    </header>
  );
}
