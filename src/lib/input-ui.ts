import type { BatchSummary } from "./types";

export function shouldConfirmSampleLoad(text: string): boolean {
  return text.trim().length > 0;
}

export function formatValidationAnnouncement(summary: BatchSummary): string {
  if (summary.invalid === 0) {
    return `${summary.valid.toLocaleString()} valid, no errors found.`;
  }

  const attention = summary.invalid === 1 ? "needs" : "need";
  return `${summary.valid.toLocaleString()} valid, ${summary.invalid.toLocaleString()} ${attention} attention.`;
}

export function truncateForDisplay(
  value: string,
  limit = 72
): { displayValue: string; isTruncated: boolean } {
  if (value.length <= limit) {
    return { displayValue: value, isTruncated: false };
  }

  return {
    displayValue: `${value.slice(0, limit).trimEnd()}…`,
    isTruncated: true,
  };
}
