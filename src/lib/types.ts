export type EntityType = "CIN" | "LLPIN" | "FCRN" | "Unrecognised";

export type ValidationStatus = "valid" | "invalid";

export interface ParsedResult {
  raw: string;
  normalised: string;
  wasNormalised: boolean;
  entityType: EntityType;
  status: ValidationStatus;
  listing: string;
  state: string;
  year: string;
  companyType: string;
  errors: string[];
  warnings: string[];
  suggestions: string[];
  infoNote?: string;
}

export interface BatchItemInput {
  lineNumber: number;
  value: string;
}

export interface BatchResultRow extends ParsedResult {
  lineNumber: number;
  duplicateOfLine: number | null;
  duplicateNote: string | null;
}

export interface BatchSummary {
  total: number;
  valid: number;
  invalid: number;
  duplicate: number;
}

export interface SkippedInput {
  lineNumber: number;
  columnNumber: number;
  value: string;
}

export type BatchValidationResponse =
  | {
      ok: true;
      summary: BatchSummary;
      results: BatchResultRow[];
      columnUsed?: string;
      skipped?: SkippedInput[];
    }
  | {
      ok: false;
      error: string;
      count?: number;
      columnUsed?: string;
      skipped?: SkippedInput[];
    };
