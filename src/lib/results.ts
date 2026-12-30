import type {
  BatchResultRow,
  EntityType,
  ValidationStatus,
} from "./types";

export interface BatchResultFilters {
  search: string;
  statusFilter: ValidationStatus | "all";
  typeFilter: EntityType | "all";
  showProblemsOnly: boolean;
}

export type BatchSortKey = "line" | "identifier" | "type" | "status";

export function hasBatchResultProblems(row: BatchResultRow): boolean {
  return (
    row.status === "invalid" ||
    row.errors.length > 0 ||
    row.warnings.length > 0 ||
    row.suggestions.length > 0 ||
    Boolean(row.duplicateNote)
  );
}

export function filterBatchResults(
  results: BatchResultRow[],
  filters: BatchResultFilters
): BatchResultRow[] {
  const query = filters.search.trim().toLowerCase();

  return results.filter((row) => {
    if (filters.showProblemsOnly && !hasBatchResultProblems(row)) return false;
    if (filters.statusFilter !== "all" && row.status !== filters.statusFilter) {
      return false;
    }
    if (filters.typeFilter !== "all" && row.entityType !== filters.typeFilter) {
      return false;
    }
    if (!query) return true;

    const haystack = [
      row.raw,
      row.normalised,
      row.entityType,
      row.listing,
      row.state,
      row.year,
      row.companyType,
      row.duplicateNote ?? "",
      ...row.errors,
      ...row.warnings,
      ...row.suggestions,
    ]
      .join(" ")
      .toLowerCase();

    return haystack.includes(query);
  });
}

export function sortBatchResults(
  results: BatchResultRow[],
  sortBy: BatchSortKey
): BatchResultRow[] {
  const collator = new Intl.Collator(undefined, {
    numeric: true,
    sensitivity: "base",
  });

  return [...results].sort((left, right) => {
    let comparison = 0;
    if (sortBy === "line") {
      comparison = left.lineNumber - right.lineNumber;
    } else if (sortBy === "identifier") {
      comparison = collator.compare(left.normalised, right.normalised);
    } else if (sortBy === "type") {
      comparison = collator.compare(left.entityType, right.entityType);
    } else {
      comparison = collator.compare(left.status, right.status);
    }

    return comparison || left.lineNumber - right.lineNumber;
  });
}
