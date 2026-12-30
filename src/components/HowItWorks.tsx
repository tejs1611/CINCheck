export function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="mt-12 rounded-xl border border-[#E2E8F0] bg-white p-6 shadow-xs"
    >
      <h2 className="text-lg font-bold text-[#102A43]">How it works</h2>
      <div className="mt-4 grid grid-cols-1 gap-6 md:grid-cols-2">
        <div>
          <h3 className="text-sm font-semibold text-[#0F766E]">
            CIN Structure (21 characters)
          </h3>
          <ul className="mt-2 space-y-1.5 text-sm text-slate-600">
            <li>
              <span className="font-mono font-semibold text-[#102A43]">
                Pos 1:
              </span>{" "}
              Listing status (L = Listed, U = Unlisted)
            </li>
            <li>
              <span className="font-mono font-semibold text-[#102A43]">
                Pos 2–6:
              </span>{" "}
              5-digit NIC industry code
            </li>
            <li>
              <span className="font-mono font-semibold text-[#102A43]">
                Pos 7–8:
              </span>{" "}
              2-letter MCA state or registrar code
            </li>
            <li>
              <span className="font-mono font-semibold text-[#102A43]">
                Pos 9–12:
              </span>{" "}
              Incorporation year (1850 to current year in IST)
            </li>
            <li>
              <span className="font-mono font-semibold text-[#102A43]">
                Pos 13–15:
              </span>{" "}
              Company type (PTC, PLC, OPC, NPL, GOI, SGC, etc.)
            </li>
            <li>
              <span className="font-mono font-semibold text-[#102A43]">
                Pos 16–21:
              </span>{" "}
              6-digit RoC registration number
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold text-[#0F766E]">
            LLPIN &amp; Smart Checks
          </h3>
          <ul className="mt-2 space-y-1.5 text-sm text-slate-600">
            <li>
              <span className="font-semibold text-[#102A43]">LLPIN:</span>{" "}
              7 characters + hyphen in{" "}
              <span className="font-mono">XXX-0000</span> format. State, year,
              and listing are not encoded.
            </li>
            <li>
              <span className="font-semibold text-[#102A43]">
                Normalisation:
              </span>{" "}
              Trims spaces, uppercases letters, and converts long dashes to{" "}
              <span className="font-mono">-</span>.
            </li>
            <li>
              <span className="font-semibold text-[#102A43]">
                Suggestions:
              </span>{" "}
              Flags legacy state codes (CG→CT, UK→UT, LA→LH) and O/I digit
              lookalikes without altering your input.
            </li>
            <li>
              <span className="font-semibold text-[#102A43]">
                Warnings:
              </span>{" "}
              Highlights unusual combinations (like Listed + PTC/OPC or 000000)
              without marking them invalid.
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
