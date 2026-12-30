import { describe, expect, it } from "vitest";
import { validateBatchItems } from "@/lib/batch";
import { getCinBreakdown } from "@/lib/cin-breakdown";
import { filterBatchResults, sortBatchResults } from "@/lib/results";

describe("getCinBreakdown", () => {
  it("splits a CIN into its six character-position groups", () => {
    const breakdown = getCinBreakdown("L17110MH1973PLC019786", []);
    expect(breakdown.lengthMismatch).toBe(false);
    expect(breakdown.segments.map((segment) => segment.positions)).toEqual([
      "1",
      "2–6",
      "7–8",
      "9–12",
      "13–15",
      "16–21",
    ]);
    expect(breakdown.segments.map((segment) => segment.value)).toEqual([
      "L",
      "17110",
      "MH",
      "1973",
      "PLC",
      "019786",
    ]);
    expect(breakdown.segments.every((segment) => !segment.hasError)).toBe(true);
  });

  it("marks faulted positions and an incomplete final segment", () => {
    const malformed = getCinBreakdown("L17110ZZ1973BAD01978@", [
      "Positions 7–8: unrecognised state code.",
      "Positions 13–15: unrecognised company type.",
      "Positions 16–21: registration number must be 6 digits.",
    ]);
    expect(malformed.segments.map((segment) => segment.hasError)).toEqual([
      false,
      false,
      true,
      false,
      true,
      true,
    ]);

    const short = getCinBreakdown("L17110MH1973PLC01978", [
      "Expected 21 characters, got 20.",
    ]);
    expect(short.lengthMismatch).toBe(true);
    expect(short.segments[5].hasError).toBe(true);
  });

  it("highlights the segment containing an illegal character", () => {
    const breakdown = getCinBreakdown("L17110MH1973PLC01978@", [
      'Illegal character(s): "@".',
      "Positions 16–21: registration number must be 6 digits.",
    ]);

    expect(breakdown.segments[5].hasError).toBe(true);
  });
});

describe("filterBatchResults", () => {
  it("shows only invalid rows when Show problems only is enabled", () => {
    const batch = validateBatchItems([
      { lineNumber: 1, value: "L17110MH1973PLC019786" },
      { lineNumber: 2, value: "L17110ZZ1973BAD01978@" },
    ]);
    expect(batch.ok).toBe(true);
    if (!batch.ok) return;

    const filtered = filterBatchResults(batch.results, {
      search: "",
      statusFilter: "all",
      typeFilter: "all",
      showProblemsOnly: true,
    });
    expect(filtered.map((row) => row.lineNumber)).toEqual([2]);
  });

  it("keeps valid rows with warnings visible when showing problems only", () => {
    const batch = validateBatchItems([
      { lineNumber: 1, value: "L17110MH1973PLC019786" },
      { lineNumber: 2, value: "L17110ZZ1973BAD01978@" },
    ]);
    expect(batch.ok).toBe(true);
    if (!batch.ok) return;

    const resultsWithWarning = batch.results.map((row) =>
      row.lineNumber === 1 ? { ...row, warnings: ["Unusual combination."] } : row
    );
    const filtered = filterBatchResults(resultsWithWarning, {
      search: "",
      statusFilter: "all",
      typeFilter: "all",
      showProblemsOnly: true,
    });

    expect(filtered.map((row) => row.lineNumber)).toEqual([1, 2]);
  });
});

describe("sortBatchResults", () => {
  it("sorts by identifier and uses line number as a stable tiebreaker", () => {
    const batch = validateBatchItems([
      { lineNumber: 3, value: "L17110MH1973PLC019786" },
      { lineNumber: 2, value: "AAA-1234" },
      { lineNumber: 1, value: "AAA-1234" },
    ]);
    expect(batch.ok).toBe(true);
    if (!batch.ok) return;

    const sorted = sortBatchResults(batch.results, "identifier");
    expect(sorted.map((row) => row.lineNumber)).toEqual([1, 2, 3]);
  });
});
