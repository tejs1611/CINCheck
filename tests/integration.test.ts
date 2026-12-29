import fs from "fs";
import path from "path";
import { describe, expect, it } from "vitest";
import { POST } from "@/app/api/validate/route";
import { validateBatchItems, validateTextBatch } from "@/lib/batch";
import { exportResultsToCsv, parseCsvText } from "@/lib/csv";

describe("End-to-end integration", () => {
  it("processes public/sample.csv through CSV parse -> batch validate -> CSV export", () => {
    const samplePath = path.resolve(process.cwd(), "public/sample.csv");
    const sampleCsv = fs.readFileSync(samplePath, "utf8");

    const parsedCsv = parseCsvText(sampleCsv);
    expect(parsedCsv.ok).toBe(true);
    if (!parsedCsv.ok) return;

    const batch = validateBatchItems(parsedCsv.items);
    expect(batch.ok).toBe(true);
    if (!batch.ok) return;

    expect(batch.summary).toEqual({
      total: 6,
      valid: 4,
      invalid: 2,
      duplicate: 1,
    });

    // Check duplicate of line 2 (first data row after header)
    const dupRow = batch.results[3];
    expect(dupRow.duplicateOfLine).toBe(2);
    expect(dupRow.duplicateNote).toBe("Duplicate of line 2");
    expect(dupRow.status).toBe("valid");

    // Check 20-char CIN
    const shortRow = batch.results[4];
    expect(shortRow.status).toBe("invalid");
    expect(shortRow.errors[0]).toContain("Expected 21 characters, got 20");

    // Check CG state suggestion
    const cgRow = batch.results[5];
    expect(cgRow.status).toBe("invalid");
    expect(cgRow.suggestions[0]).toContain('"CT"');

    // Export to CSV and verify key fields are present
    const exported = exportResultsToCsv(batch.results);
    expect(exported).toContain("L17110MH1973PLC019786");
    expect(exported).toContain("Duplicate of line 2");
  });

  it("produces identical results between client batch validation and POST /api/validate", async () => {
    const text = [
      "L17110MH1973PLC019786",
      "  aaa-1234 ",
      "U74999CG2020PTC123456",
      "L17110MH1973PLC019786",
    ].join("\n");

    const localResult = validateTextBatch(text);
    expect(localResult.ok).toBe(true);

    const req = new Request("http://localhost/api/validate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text }),
    });
    const apiRes = await POST(req);
    expect(apiRes.status).toBe(200);
    const apiJson = await apiRes.json();

    expect(apiJson).toEqual(localResult);
  });
});
