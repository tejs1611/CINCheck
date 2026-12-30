import { parseIdentifier } from "./parser";
import { parseDelimitedInput } from "./input";
import type {
  BatchItemInput,
  BatchResultRow,
  BatchSummary,
  BatchValidationResponse,
} from "./types";

export const MAX_BATCH_SIZE = 1000;

export function getBatchLimitError(count: number): string {
  const excess = count - MAX_BATCH_SIZE;
  return `You entered ${count.toLocaleString()} identifiers, which is ${excess.toLocaleString()} over the ${MAX_BATCH_SIZE.toLocaleString()}-identifier limit. Remove at least ${excess.toLocaleString()} identifier${excess === 1 ? "" : "s"} and try again.`;
}

/**
 * Parses identifier-like input values while keeping 1-based source line numbers.
 */
export function extractIdentifierItemsFromText(text: string): BatchItemInput[] {
  const parsed = parseDelimitedInput(text);
  return parsed.ok ? parsed.items : [];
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
      error: getBatchLimitError(items.length),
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
 * Parses and validates delimited text, preserving input-selection metadata.
 */
export function validateTextBatch(text: string): BatchValidationResponse {
  const parsed = parseDelimitedInput(text);
  if (!parsed.ok) return parsed;

  const result = validateBatchItems(parsed.items);
  return {
    ...result,
    columnUsed: parsed.columnUsed,
    skipped: parsed.skipped,
  };
}
