import { parseIdentifier } from "./parser";
import type {
  BatchItemInput,
  BatchResultRow,
  BatchSummary,
  BatchValidationResponse,
} from "./types";

export const MAX_BATCH_SIZE = 1000;

/**
 * Splits multiline text into non-blank items while keeping 1-based line numbers.
 */
export function extractLinesFromText(text: string): BatchItemInput[] {
  const lines = text.split(/\r?\n/);
  const items: BatchItemInput[] = [];

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    if (line.trim() !== "") {
      items.push({
        lineNumber: i + 1,
        value: line,
      });
    }
  }

  return items;
}

/**
 * Validates a list of { lineNumber, value } items, enforcing the 1,000-item
 * limit and tracking duplicates without altering each row's own validity.
 */
export function validateBatchItems(
  items: BatchItemInput[]
): BatchValidationResponse {
  if (items.length === 0) {
    return {
      ok: false,
      error: "Please enter at least one CIN or LLPIN to validate.",
      count: 0,
    };
  }

  if (items.length > MAX_BATCH_SIZE) {
    return {
      ok: false,
      error: `Too many identifiers: found ${items.length.toLocaleString()}, but the maximum allowed per batch is ${MAX_BATCH_SIZE.toLocaleString()}. Please split your input and try again.`,
      count: items.length,
    };
  }

  const firstSeenLine = new Map<string, number>();
  const results: BatchResultRow[] = [];

  let valid = 0;
  let invalid = 0;
  let duplicate = 0;

  for (const item of items) {
    const parsed = parseIdentifier(item.value);
    const seenLine = firstSeenLine.get(parsed.normalised);

    let duplicateOfLine: number | null = null;
    let duplicateNote: string | null = null;

    if (seenLine !== undefined) {
      duplicateOfLine = seenLine;
      duplicateNote = `Duplicate of line ${seenLine}`;
      duplicate += 1;
    } else {
      firstSeenLine.set(parsed.normalised, item.lineNumber);
    }

    if (parsed.status === "valid") {
      valid += 1;
    } else {
      invalid += 1;
    }

    results.push({
      ...parsed,
      lineNumber: item.lineNumber,
      duplicateOfLine,
      duplicateNote,
    });
  }

  const summary: BatchSummary = {
    total: results.length,
    valid,
    invalid,
    duplicate,
  };

  return {
    ok: true,
    summary,
    results,
  };
}

/**
 * Convenience wrapper that extracts non-blank lines from raw text and validates them.
 */
export function validateTextBatch(text: string): BatchValidationResponse {
  const items = extractLinesFromText(text);
  return validateBatchItems(items);
}
