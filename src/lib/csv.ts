import Papa from "papaparse";
import type { BatchResultRow } from "./types";
import { parseDelimitedInput, type InputParseResult } from "./input";

export const MAX_CSV_BYTES = 1024 * 1024; // 1 MB

const FORMULA_PREFIX_REGEX = /^[=+\-@\t\r]/;

export type CsvParseResult = InputParseResult;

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
      error: "This CSV file is empty. Choose a file containing identifiers.",
    };
  }
  if (file.size > MAX_CSV_BYTES) {
    return {
      ok: false,
      error: "This CSV file is over 1 MB. Split it into smaller files and try again.",
    };
  }
  return { ok: true };
}

/**
 * Parses CSV text with or without a recognized header and reports skipped cells.
 */
export function parseCsvText(csvText: string): CsvParseResult {
  return parseDelimitedInput(csvText, {
    empty: "This CSV file is empty. Choose a file containing identifiers.",
    malformed:
      "We couldn't read this CSV because its quotes don't match. Close each quoted value and try again.",
    noIdentifiers: "No identifier-like values were found in the CSV file.",
  });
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

  return `\uFEFF${Papa.unparse({
    fields: headers,
    data: dataRows,
  })}`;
}

/**
 * Returns a clean CSV template for users to download and fill in.
 */
export function getCsvTemplate(): string {
  return `\uFEFF${[
    "identifier,Example note",
    "L17110MH1973PLC019786,Example CIN: replace with your own identifier",
    "AAA-1234,Example LLPIN: replace with your own identifier",
  ].join("\n")}`;
}
