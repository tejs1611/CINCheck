import fs from "fs";
import path from "path";
import { describe, expect, it } from "vitest";
import { validateBatchItems } from "@/lib/batch";
import {
  exportResultsToCsv,
  MAX_CSV_BYTES,
  parseCsvText,
  sanitiseCsvCell,
  getCsvTemplate,
  validateCsvFileMeta,
} from "@/lib/csv";

describe("validateCsvFileMeta", () => {
  it("accepts .csv files up to 1 MB and rejects others", () => {
    expect(validateCsvFileMeta({ name: "list.csv", size: 512 }).ok).toBe(true);
    expect(validateCsvFileMeta({ name: "list.txt", size: 512 }).ok).toBe(false);
    expect(validateCsvFileMeta({ name: "empty.csv", size: 0 }).ok).toBe(false);
    expect(
      validateCsvFileMeta({ name: "big.csv", size: MAX_CSV_BYTES + 1 }).ok
    ).toBe(false);
  });
});

describe("parseCsvText", () => {
  it("reads CIN, LLPIN, or identifier header columns (case-insensitive)", () => {
    const csv =
      "Company Name,cIn nUmBeR\nAcme,L17110MH1973PLC019786\nBeta,AAA-1234";
    const res = parseCsvText(csv);
    expect(res.ok).toBe(true);
    if (!res.ok) return;

    expect(res.items).toEqual([
      { lineNumber: 2, value: "L17110MH1973PLC019786" },
      { lineNumber: 3, value: "AAA-1234" },
    ]);
    expect(res).toMatchObject({
      columnUsed: "cIn nUmBeR (column 2)",
      skipped: [
        { lineNumber: 2, columnNumber: 1, value: "Acme" },
        { lineNumber: 3, columnNumber: 1, value: "Beta" },
      ],
    });
  });

  it("recognizes the common identifier header aliases", () => {
    for (const header of [
      "cIn",
      "lLpIn",
      "IDENTIFIER",
      "Corporate Identification Number",
    ]) {
      const res = parseCsvText(`Company,${header}\nAcme,AAA-1234`);
      expect(res.ok).toBe(true);
      if (!res.ok) continue;

      expect(res.items).toEqual([{ lineNumber: 2, value: "AAA-1234" }]);
      expect(res.columnUsed).toBe(`${header} (column 2)`);
    }
  });

  it("falls back to the first column when no known header is present", () => {
    const csv = "L17110MH1973PLC019786,Acme\nAAA-1234,Beta";
    const res = parseCsvText(csv);
    expect(res.ok).toBe(true);
    if (!res.ok) return;

    expect(res.items).toEqual([
      { lineNumber: 1, value: "L17110MH1973PLC019786" },
      { lineNumber: 2, value: "AAA-1234" },
    ]);
    expect(res).toMatchObject({
      columnUsed: "Column 1",
      skipped: [
        { lineNumber: 1, columnNumber: 2, value: "Acme" },
        { lineNumber: 2, columnNumber: 2, value: "Beta" },
      ],
    });
  });

  it("uses the leftmost column on an equal mixed-data score and reports all skipped cells", () => {
    const res = parseCsvText(
      "L17110MH1973PLC019786,Acme\nBeta,AAA-1234"
    );
    expect(res.ok).toBe(true);
    if (!res.ok) return;

    expect(res.columnUsed).toBe("Column 1");
    expect(res.items).toEqual([
      { lineNumber: 1, value: "L17110MH1973PLC019786" },
    ]);
    expect(res.skipped).toEqual([
      { lineNumber: 1, columnNumber: 2, value: "Acme" },
      { lineNumber: 2, columnNumber: 1, value: "Beta" },
      { lineNumber: 2, columnNumber: 2, value: "AAA-1234" },
    ]);
  });

  it("handles empty and malformed CSV files with plain messages", () => {
    expect(parseCsvText("").ok).toBe(false);
    expect(parseCsvText("   \n  ").ok).toBe(false);

    const headerOnly = parseCsvText("identifier\n");
    expect(headerOnly.ok).toBe(false);

    const malformed = parseCsvText('identifier\n"unclosed quote');
    expect(malformed.ok).toBe(false);
  });

  it("handles UTF-8 BOM in CSV headers and values", () => {
    const bomCsv = "\uFEFFidentifier\n\uFEFFL17110MH1973PLC019786";
    const res = parseCsvText(bomCsv);
    expect(res.ok).toBe(true);
    if (!res.ok) return;
    expect(res.items).toEqual([
      { lineNumber: 2, value: "\uFEFFL17110MH1973PLC019786" },
    ]);
  });

  it("parses public/sample.csv cleanly", () => {
    const samplePath = path.resolve(process.cwd(), "public/sample.csv");
    const content = fs.readFileSync(samplePath, "utf8");
    const res = parseCsvText(content);
    expect(res.ok).toBe(true);
    if (!res.ok) return;
    expect(res.items).toHaveLength(6);
  });
});

describe("CSV export and formula injection protection", () => {
  it("labels template values as examples", () => {
    const template = getCsvTemplate();
    expect(template.startsWith("\uFEFF")).toBe(true);
    expect(template).toContain("Example note");
    expect(template).toContain("Example CIN");
    expect(template).toContain("Example LLPIN");
  });

  it("prefixes ' to cells starting with =, +, -, @, tab, or carriage return", () => {
    expect(sanitiseCsvCell("=CMD()")).toBe("'=CMD()");
    expect(sanitiseCsvCell("+1+1")).toBe("'+1+1");
    expect(sanitiseCsvCell("-1-1")).toBe("'-1-1");
    expect(sanitiseCsvCell("@SUM(A1)")).toBe("'@SUM(A1)");
    expect(sanitiseCsvCell("\tfoo")).toBe("'\tfoo");
    expect(sanitiseCsvCell("\rbar")).toBe("'\rbar");
    expect(sanitiseCsvCell("L17110MH1973PLC019786")).toBe(
      "L17110MH1973PLC019786"
    );
  });

  it("exports formula-safe CSV rows", () => {
    const batch = validateBatchItems([
      { lineNumber: 1, value: "=1+1" },
      { lineNumber: 2, value: "L17110MH1973PLC019786" },
    ]);
    expect(batch.ok).toBe(true);
    if (!batch.ok) return;

    const csv = exportResultsToCsv(batch.results);
    expect(csv.startsWith("\uFEFF")).toBe(true);
    expect(csv).toContain("'=1+1");
    expect(csv).toContain("L17110MH1973PLC019786");
  });
});
