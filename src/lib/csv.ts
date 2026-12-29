import Papa from "papaparse";
import type { BatchItemInput, BatchResultRow } from "./types";

export const MAX_CSV_BYTES = 1024 * 1024; // 1 MB

const ACCEPTED_HEADER_NAMES = new Set(["cin", "llpin", "identifier"]);
const FORMULA_PREFIX_REGEX = /^[=+\-@\t\r]/;

export type CsvParseResult =
  | { ok: true; items: BatchItemInput[] }
  | { ok: false; error: string };

/**
 * Validates file extension and size before reading a CSV file.
 */
export function validateCsvFileMeta(file: {
  name: string;
  size: number;
}): { ok: true } | { ok: false; error: string } {
  if (!file.name.toLowerCase().endsWith(".csv")) {
    return {
      ok: false,
      error: "Please upload a .csv file.",
    };
  }
  if (file.size === 0) {
    return {
      ok: false,
      error: "The uploaded CSV file is empty.",
    };
  }
  if (file.size > MAX_CSV_BYTES) {
    return {
      ok: false,
      error: "CSV file exceeds the 1 MB size limit.",
    };
  }
  return { ok: true };
}

/**
 * Parses CSV text with or without a header row.
 * Uses a column named CIN, LLPIN, or identifier if present, else the first column.
 */
export function parseCsvText(csvText: string): CsvParseResult {
  const cleanedText = csvText.replace(/^\uFEFF/, "");
  if (!cleanedText.trim()) {
    return { ok: false, error: "The CSV file is empty." };
  }

  const parsed = Papa.parse<string[]>(cleanedText, {
    skipEmptyLines: false,
  });

  const fatalError = parsed.errors.find((err) => err.type === "Quotes");
  if (fatalError) {
    return {
      ok: false,
      error: "The CSV file is malformed and could not be read.",
    };
  }

  const rows = parsed.data;
  const firstNonEmptyIndex = rows.findIndex((row) =>
    row.some((cell) => cell.trim() !== "")
  );

  if (firstNonEmptyIndex === -1) {
    return { ok: false, error: "The CSV file is empty." };
  }

  const headerRow = rows[firstNonEmptyIndex];
  const matchedColumnIndex = headerRow.findIndex((cell) =>
    ACCEPTED_HEADER_NAMES.has(cell.trim().toLowerCase())
  );

  const hasHeader = matchedColumnIndex !== -1;
  const targetColIndex = hasHeader ? matchedColumnIndex : 0;
  const startIndex = hasHeader ? firstNonEmptyIndex + 1 : firstNonEmptyIndex;

  const items: BatchItemInput[] = [];
  for (let i = startIndex; i < rows.length; i++) {
    const cell = rows[i][targetColIndex] ?? "";
    if (cell.trim() !== "") {
      items.push({
        lineNumber: i + 1,
        value: cell,
      });
    }
  }

  if (items.length === 0) {
    return {
      ok: false,
      error: hasHeader
        ? "The CSV file has a header row but no identifiers."
        : "No identifiers were found in the CSV file.",
    };
  }

  return { ok: true, items };
}

/**
 * Neutralises spreadsheet formula injection by prefixing ' to cells starting
 * with =, +, -, @, tab, or carriage return.
 */
export function sanitiseCsvCell(value: string): string {
  if (FORMULA_PREFIX_REGEX.test(value)) {
    return `'${value}`;
  }
  return value;
}

/**
 * Serialises validation results to a formula-safe CSV string.
 */
export function exportResultsToCsv(results: BatchResultRow[]): string {
  const headers = [
    "Line",
    "Raw Input",
    "Normalised",
    "Entity Type",
    "Status",
    "Listing",
    "State",
    "Year",
    "Company Type",
    "Duplicate",
    "Errors",
    "Warnings",
    "Suggestions",
  ];

  const dataRows = results.map((row) => [
    String(row.lineNumber),
    sanitiseCsvCell(row.raw),
    sanitiseCsvCell(row.normalised),
    sanitiseCsvCell(row.entityType),
    sanitiseCsvCell(row.status),
    sanitiseCsvCell(row.listing),
    sanitiseCsvCell(row.state),
    sanitiseCsvCell(row.year),
    sanitiseCsvCell(row.companyType),
    sanitiseCsvCell(row.duplicateNote ?? ""),
    sanitiseCsvCell(row.errors.join("; ")),
    sanitiseCsvCell(row.warnings.join("; ")),
    sanitiseCsvCell(row.suggestions.join("; ")),
  ]);

  return Papa.unparse({
    fields: headers,
    data: dataRows,
  });
}

/**
 * Returns a clean CSV template for users to download and fill in.
 */
export function getCsvTemplate(): string {
  return [
    "identifier",
    "L17110MH1973PLC019786",
    "AAA-1234",
  ].join("\n");
}
