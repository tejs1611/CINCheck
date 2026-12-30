import Papa from "papaparse";
import { detectEntityType, normaliseIdentifier } from "./parser";
import type { BatchItemInput, SkippedInput } from "./types";

const HEADER_ALIASES = new Set(
  [
    "cin",
    "cin number",
    "cin no",
    "corporate identification number",
    "corporate identity number",
    "llpin",
    "llpin number",
    "llpin no",
    "identifier",
    "identifiers",
  ].map(normaliseHeader)
);

export type InputParseResult =
  | {
      ok: true;
      items: BatchItemInput[];
      columnUsed: string;
      skipped: SkippedInput[];
    }
  | {
      ok: false;
      error: string;
      columnUsed?: string;
      skipped: SkippedInput[];
    };

function normaliseHeader(value: string): string {
  return value.toLowerCase().replace(/[^a-z0-9]/g, "");
}

function cleanCell(value: string): string {
  const hasBom = value.startsWith("\uFEFF");
  let cleaned = value.replace(/^\uFEFF/, "").trim();
  cleaned = cleaned.replace(/^\d+\.\s+/, "").trim();

  if (
    (cleaned.startsWith('"') && cleaned.endsWith('"')) ||
    (cleaned.startsWith("'") && cleaned.endsWith("'"))
  ) {
    cleaned = cleaned.slice(1, -1).trim();
  }

  return hasBom ? `\uFEFF${cleaned}` : cleaned;
}

function looksLikeIdentifier(value: string): boolean {
  const normalised = normaliseIdentifier(value).normalised;
  return normalised !== "" && detectEntityType(normalised) !== "Unrecognised";
}

function formatColumnName(header: string | undefined, index: number): string {
  return header
    ? `${header.trim()} (column ${index + 1})`
    : `Column ${index + 1}`;
}

/**
 * Parses plain text or delimited rows into identifier cells, retaining their
 * source row and reporting all non-selected non-empty cells.
 */
export function parseDelimitedInput(
  input: string,
  messages: {
    empty?: string;
    malformed?: string;
    noIdentifiers?: string;
  } = {}
): InputParseResult {
  const emptyMessage =
    messages.empty ?? "Enter at least one CIN or LLPIN value to validate.";
  const malformedMessage =
    messages.malformed ??
    "The input has mismatched quotes. Close each quoted value and try again.";
  const noIdentifiersMessage =
    messages.noIdentifiers ??
    "No identifier-like values were found. Enter CIN or LLPIN values to validate.";
  const cleanedText = input.replace(/^\uFEFF/, "");

  if (!cleanedText.trim()) {
    return { ok: false, error: emptyMessage, skipped: [] };
  }

  const parsed = Papa.parse<string[]>(cleanedText, {
    skipEmptyLines: false,
    delimitersToGuess: [",", ";", "\t"],
  });

  if (parsed.errors.some((error) => error.type === "Quotes")) {
    return { ok: false, error: malformedMessage, skipped: [] };
  }

  const rows = parsed.data;
  const firstNonEmptyIndex = rows.findIndex((row) =>
    row.some((cell) => cell.trim() !== "")
  );
  if (firstNonEmptyIndex === -1) {
    return { ok: false, error: emptyMessage, skipped: [] };
  }

  const firstRow = rows[firstNonEmptyIndex];
  const headerColumn = firstRow.findIndex((cell) =>
    HEADER_ALIASES.has(normaliseHeader(cell.trim()))
  );
  const hasHeader = headerColumn !== -1;
  const dataStartIndex = hasHeader ? firstNonEmptyIndex + 1 : firstNonEmptyIndex;
  const columnCount = rows
    .slice(dataStartIndex)
    .reduce((max, row) => Math.max(max, row.length), 1);
  const identifierScores = Array.from({ length: columnCount }, (_, columnIndex) =>
    rows.slice(dataStartIndex).reduce((score, row) => {
      const value = cleanCell(row[columnIndex] ?? "");
      return score + (value && looksLikeIdentifier(value) ? 1 : 0);
    }, 0)
  );

  let selectedColumns: number[] = [];
  if (hasHeader) {
    selectedColumns = [headerColumn];
  } else {
    const highestScore = Math.max(...identifierScores);
    if (highestScore > 0) {
      const topColumns = identifierScores.flatMap((score, index) =>
        score === highestScore ? [index] : []
      );
      const tiedColumnsContainOnlyIdentifiers = topColumns.every((columnIndex) => {
        const values = rows
          .slice(dataStartIndex)
          .map((row) => cleanCell(row[columnIndex] ?? ""))
          .filter(Boolean);
        return values.length > 0 && values.every(looksLikeIdentifier);
      });
      selectedColumns =
        topColumns.length > 1 && !tiedColumnsContainOnlyIdentifiers
          ? [topColumns[0]]
          : topColumns;
    }
  }

  const columnUsed =
    selectedColumns.length === 0
      ? undefined
      : hasHeader
        ? formatColumnName(firstRow[headerColumn], headerColumn)
        : selectedColumns.length === 1
          ? formatColumnName(undefined, selectedColumns[0])
          : `Columns ${selectedColumns.map((index) => index + 1).join(", ")}`;

  const selectedColumnSet = new Set(selectedColumns);
  const items: BatchItemInput[] = [];
  const skipped: SkippedInput[] = [];

  for (let rowIndex = dataStartIndex; rowIndex < rows.length; rowIndex++) {
    const row = rows[rowIndex];
    for (let columnIndex = 0; columnIndex < row.length; columnIndex++) {
      const value = cleanCell(row[columnIndex]);
      if (!value) continue;

      if (selectedColumnSet.has(columnIndex) && looksLikeIdentifier(value)) {
        items.push({ lineNumber: rowIndex + 1, value });
      } else {
        skipped.push({
          lineNumber: rowIndex + 1,
          columnNumber: columnIndex + 1,
          value,
        });
      }
    }
  }

  if (items.length === 0) {
    return {
      ok: false,
      error: noIdentifiersMessage,
      columnUsed,
      skipped,
    };
  }

  if (!columnUsed) {
    return {
      ok: false,
      error: noIdentifiersMessage,
      skipped,
    };
  }

  return { ok: true, items, columnUsed, skipped };
}
