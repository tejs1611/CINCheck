import { describe, expect, it } from "vitest";
import { MAX_BATCH_SIZE, validateTextBatch } from "@/lib/batch";

describe("validateTextBatch", () => {
  it("refuses empty or whitespace-only input", () => {
    const empty = validateTextBatch("");
    expect(empty.ok).toBe(false);
    if (!empty.ok) {
      expect(empty.error).toContain("Enter at least one CIN or LLPIN");
    }

    const blanks = validateTextBatch("   \n\n  \t  ");
    expect(blanks.ok).toBe(false);
  });

  it("skips blank lines while keeping original 1-based line numbers", () => {
    const text = "\nL17110MH1973PLC019786\n\nAAA-1234\n";
    const res = validateTextBatch(text);
    expect(res.ok).toBe(true);
    if (!res.ok) return;

    expect(res.results).toHaveLength(2);
    expect(res.results[0].lineNumber).toBe(2);
    expect(res.results[1].lineNumber).toBe(4);
  });

  it("handles mixed CIN and LLPIN, lowercase, extra spaces, and duplicates", () => {
    const text = [
      "L17110MH1973PLC019786",
      "  aaa - 1234 ",
      "l17110mh1973plc019786",
      "BAD-123X",
      "bad-123x",
    ].join("\n");

    const res = validateTextBatch(text);
    expect(res.ok).toBe(true);
    if (!res.ok) return;

    expect(res.summary.total).toBe(5);
    expect(res.summary.valid).toBe(3);
    expect(res.summary.invalid).toBe(2);
    expect(res.summary.total).toBe(res.summary.valid + res.summary.invalid);
    expect(res.summary.duplicate).toBe(2);

    // Line 3 is a duplicate of line 1 and stays valid
    expect(res.results[2].status).toBe("valid");
    expect(res.results[2].duplicateOfLine).toBe(1);
    expect(res.results[2].duplicateNote).toBe("Duplicate of line 1");

    // Line 5 is a duplicate of line 4 and stays invalid
    expect(res.results[4].status).toBe("invalid");
    expect(res.results[4].duplicateOfLine).toBe(4);
    expect(res.results[4].duplicateNote).toBe("Duplicate of line 4");
  });

  it("parses comma, semicolon, and tab lists with numbering and quotes", () => {
    for (const separator of [",", ";", "\t"]) {
      const res = validateTextBatch(
        `1. "L17110MH1973PLC019786"${separator}2. 'AAA-1234'`
      );
      expect(res.ok).toBe(true);
      if (!res.ok) continue;

      expect(res.results.map((row) => row.raw)).toEqual([
        "L17110MH1973PLC019786",
        "AAA-1234",
      ]);
      expect(res.results.map((row) => row.lineNumber)).toEqual([1, 1]);
    }
  });

  it("selects an identifier column from tabular text and reports skipped cells", () => {
    const res = validateTextBatch(
      "Acme Ltd\tL17110MH1973PLC019786\nBeta LLC\tAAA-1234"
    );
    expect(res.ok).toBe(true);
    if (!res.ok) return;

    expect(res.columnUsed).toBe("Column 2");
    expect(res.results.map((row) => row.lineNumber)).toEqual([1, 2]);
    expect(res.skipped).toEqual([
      { lineNumber: 1, columnNumber: 1, value: "Acme Ltd" },
      { lineNumber: 2, columnNumber: 1, value: "Beta LLC" },
    ]);
  });

  it("counts identifiers rather than physical lines against the batch limit", () => {
    const text = Array.from({ length: MAX_BATCH_SIZE + 1 }, () => "AAA-1234").join(
      ","
    );
    const res = validateTextBatch(text);
    expect(res.ok).toBe(false);
    if (!res.ok) {
      expect(res.count).toBe(MAX_BATCH_SIZE + 1);
    }
  });

  it("returns a plain-language message and reports text when no ID is present", () => {
    const res = validateTextBatch("COMPANY\nExample Company");
    expect(res.ok).toBe(false);
    if (!res.ok) {
      expect(res.error).toContain("identifier-like");
      expect(res.error).not.toContain("length");
      expect(res.skipped).toEqual([
        { lineNumber: 1, columnNumber: 1, value: "COMPANY" },
        { lineNumber: 2, columnNumber: 1, value: "Example Company" },
      ]);
    }
  });

  it("accepts exactly 1,000 items and refuses 1,001 items without cutting", () => {
    const thousand = Array.from({ length: MAX_BATCH_SIZE }, () => "AAA-1234").join(
      "\n"
    );
    const okRes = validateTextBatch(thousand);
    expect(okRes.ok).toBe(true);
    if (okRes.ok) {
      expect(okRes.summary.total).toBe(1000);
    }

    const thousandOne = Array.from(
      { length: MAX_BATCH_SIZE + 1 },
      () => "AAA-1234"
    ).join("\n");
    const errRes = validateTextBatch(thousandOne);
    expect(errRes.ok).toBe(false);
    if (!errRes.ok) {
      expect(errRes.count).toBe(1001);
      expect(errRes.error).toContain("1,001");
      expect(errRes.error).toContain("Remove at least 1 identifier");
    }
  });
});
