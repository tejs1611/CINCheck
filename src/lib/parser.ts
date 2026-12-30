import {
  COMPANY_TYPES,
  LEGACY_STATE_SUGGESTIONS,
  REGISTRAR_CODES,
  STATE_CODES,
} from "./codes";
import type { EntityType, ParsedResult } from "./types";

const LONG_DASHES_REGEX = /[\u2012\u2013\u2014\u2015\u2212\uFE58\uFE63\uFF0D]/g;
const ZERO_WIDTH_REGEX = /[\u200B-\u200D\uFEFF]/g;

/**
 * Normalises a raw identifier by stripping zero-width/BOM characters,
 * trimming, uppercasing, removing internal spaces, and converting long dashes
 * to standard ASCII hyphens.
 */
export function normaliseIdentifier(raw: string): {
  normalised: string;
  wasNormalised: boolean;
} {
  const normalised = raw
    .replace(ZERO_WIDTH_REGEX, "")
    .trim()
    .toUpperCase()
    .replace(/\s+/g, "")
    .replace(LONG_DASHES_REGEX, "-");

  return {
    normalised,
    wasNormalised: normalised !== raw,
  };
}

/**
 * Detects the identifier type from its normalised string.
 */
export function detectEntityType(normalised: string): EntityType {
  if (/^F\d{5}$/.test(normalised)) {
    return "FCRN";
  }
  const llpinSuffix =
    normalised.length === 8 && normalised[3] === "-"
      ? normalised.slice(4)
      : normalised.length === 7
        ? normalised.slice(3)
        : "";
  if (llpinSuffix && /\d/.test(llpinSuffix)) {
    return "LLPIN";
  }
  const digitCount = (normalised.match(/\d/g) ?? []).length;
  if (
    (normalised.length >= 15 && digitCount >= 5) ||
    (/^[LU]/.test(normalised) && normalised.length >= 6 && digitCount >= 2)
  ) {
    return "CIN";
  }
  return "Unrecognised";
}

/**
 * Returns the current calendar year in the Asia/Kolkata time zone.
 */
export function getCurrentYearIST(): number {
  const yearText = new Intl.DateTimeFormat("en-US", {
    timeZone: "Asia/Kolkata",
    year: "numeric",
  }).format(new Date());
  return Number.parseInt(yearText, 10);
}

/**
 * Suggests replacing lookalike letters O -> 0 and I -> 1 where digits are expected.
 */
function getDigitSuggestions(label: string, value: string): string[] {
  const suggestions: string[] = [];
  if (value.includes("O")) {
    suggestions.push(`${label}: replace letter "O" with digit "0".`);
  }
  if (value.includes("I")) {
    suggestions.push(`${label}: replace letter "I" with digit "1".`);
  }
  return suggestions;
}

function resolveStateOrRegistrar(code: string): {
  display: string;
  infoNote?: string;
} | null {
  if (code in STATE_CODES) {
    return { display: `${code} (${STATE_CODES[code]})` };
  }
  if (code in REGISTRAR_CODES) {
    const info = REGISTRAR_CODES[code];
    return {
      display: `${code} (${info.label}, ${info.state})`,
      infoNote: info.unverifiedOnMca
        ? "Registrar code not yet checked on the MCA portal."
        : undefined,
    };
  }
  return null;
}

function parseCin(
  raw: string,
  normalised: string,
  wasNormalised: boolean
): ParsedResult {
  const errors: string[] = [];
  const warnings: string[] = [];
  const suggestions: string[] = [];

  if (normalised.length !== 21) {
    errors.push(`Expected 21 characters, got ${normalised.length}.`);
    const illegalChars = Array.from(
      new Set(normalised.replace(/[A-Z0-9]/g, "").split(""))
    );
    if (illegalChars.length > 0) {
      errors.push(
        `Illegal character(s): ${illegalChars.map((c) => `"${c}"`).join(", ")}.`
      );
    }
    return {
      raw,
      normalised,
      wasNormalised,
      entityType: "CIN",
      status: "invalid",
      listing: "—",
      state: "—",
      year: "—",
      companyType: "—",
      errors,
      warnings,
      suggestions,
    };
  }

  const pos1 = normalised.slice(0, 1);
  const industryCode = normalised.slice(1, 6);
  const stateCode = normalised.slice(6, 8);
  const yearStr = normalised.slice(8, 12);
  const typeCode = normalised.slice(12, 15);
  const regNumber = normalised.slice(15, 21);

  // Position 1: Listing status
  let listing = "—";
  if (pos1 === "L") {
    listing = "Listed (L)";
  } else if (pos1 === "U") {
    listing = "Unlisted (U)";
  } else {
    errors.push(
      `Position 1: expected L (listed) or U (unlisted), got "${pos1}".`
    );
  }

  // Positions 2-6: 5-digit industry code
  if (!/^[0-9]{5}$/.test(industryCode)) {
    errors.push(
      `Positions 2–6: industry code must be 5 digits, got "${industryCode}".`
    );
    suggestions.push(...getDigitSuggestions("Positions 2–6", industryCode));
  }

  // Positions 7-8: State or registrar code
  const resolvedState = resolveStateOrRegistrar(stateCode);
  const state = resolvedState?.display ?? "—";
  const infoNote = resolvedState?.infoNote;
  if (!resolvedState) {
    errors.push(
      `Positions 7–8: unrecognised state or registrar code "${stateCode}".`
    );
    const suggestedCode = LEGACY_STATE_SUGGESTIONS[stateCode];
    if (suggestedCode) {
      suggestions.push(
        `Positions 7–8: did you mean "${suggestedCode}" (${STATE_CODES[suggestedCode]}) instead of "${stateCode}"?`
      );
    }
  }

  // Positions 9-12: Incorporation year (1850 to current year in Asia/Kolkata)
  let year = "—";
  const currentYear = getCurrentYearIST();
  if (!/^[0-9]{4}$/.test(yearStr)) {
    errors.push(
      `Positions 9–12: incorporation year must be 4 digits, got "${yearStr}".`
    );
    suggestions.push(...getDigitSuggestions("Positions 9–12", yearStr));
  } else {
    const yearNum = Number.parseInt(yearStr, 10);
    if (yearNum < 1850 || yearNum > currentYear) {
      errors.push(
        `Positions 9–12: incorporation year ${yearNum} must be between 1850 and ${currentYear}.`
      );
    } else {
      year = yearStr;
    }
  }

  // Positions 13-15: Company type
  let companyType = "—";
  if (typeCode in COMPANY_TYPES) {
    companyType = `${typeCode} (${COMPANY_TYPES[typeCode]})`;
  } else {
    errors.push(`Positions 13–15: unrecognised company type "${typeCode}".`);
  }

  // Positions 16-21: 6-digit registration number
  if (!/^[0-9]{6}$/.test(regNumber)) {
    errors.push(
      `Positions 16–21: registration number must be 6 digits, got "${regNumber}".`
    );
    suggestions.push(...getDigitSuggestions("Positions 16–21", regNumber));
  }

  // Warnings (do not make a valid CIN invalid)
  if (pos1 === "L" && (typeCode === "PTC" || typeCode === "OPC")) {
    warnings.push(
      `Listed status (L) is unusual for ${typeCode} (${COMPANY_TYPES[typeCode]}).`
    );
  }
  if (regNumber === "000000") {
    warnings.push("Registration number 000000 is unusual.");
  }

  return {
    raw,
    normalised,
    wasNormalised,
    entityType: "CIN",
    status: errors.length === 0 ? "valid" : "invalid",
    listing,
    state,
    year,
    companyType,
    errors,
    warnings,
    suggestions,
    infoNote,
  };
}

function parseLlpin(
  raw: string,
  normalised: string,
  wasNormalised: boolean
): ParsedResult {
  const errors: string[] = [];
  const suggestions: string[] = [];

  if (!/^[A-Z]{3}-[0-9]{4}$/.test(normalised)) {
    if (
      normalised.length === 7 &&
      !normalised.includes("-") &&
      /^[A-Z]{3}$/.test(normalised.slice(0, 3)) &&
      (normalised.slice(3).match(/\d/g) ?? []).length >= 2
    ) {
      const prefix = normalised.slice(0, 3);
      const suffix = normalised.slice(3, 7);
      errors.push(
        "Missing hyphen: LLPIN must use the format XXX-0000 (3 letters, hyphen, 4 digits)."
      );
      suggestions.push(`Did you mean "${prefix}-${suffix}"?`);

      if (!/^[0-9]{4}$/.test(suffix)) {
        errors.push(`Positions 4–7: expected 4 digits, got "${suffix}".`);
        suggestions.push(...getDigitSuggestions("Last 4 characters", suffix));
      }
    } else if (normalised.length === 7 && !normalised.includes("-")) {
      errors.push(
        "Invalid LLPIN format: expected XXX-0000 (3 uppercase letters, hyphen, 4 digits)."
      );
    } else if (normalised.length === 8 && normalised[3] === "-") {
      const prefix = normalised.slice(0, 3);
      const suffix = normalised.slice(4, 8);
      if (!/^[A-Z]{3}$/.test(prefix)) {
        errors.push(
          `Positions 1–3: expected 3 uppercase letters, got "${prefix}".`
        );
      }
      if (!/^[0-9]{4}$/.test(suffix)) {
        errors.push(`Positions 5–8: expected 4 digits, got "${suffix}".`);
        suggestions.push(...getDigitSuggestions("Positions 5–8", suffix));
      }
    } else {
      errors.push(
        "Invalid LLPIN format: expected XXX-0000 (3 uppercase letters, hyphen, 4 digits)."
      );
    }
  }

  return {
    raw,
    normalised,
    wasNormalised,
    entityType: "LLPIN",
    status: errors.length === 0 ? "valid" : "invalid",
    listing: "Not encoded",
    state: "Not encoded",
    year: "Not encoded",
    companyType: "LLP",
    errors,
    warnings: [],
    suggestions,
  };
}

/**
 * Normalises, classifies, and validates a single CIN or LLPIN string.
 */
export function parseIdentifier(raw: string): ParsedResult {
  const { normalised, wasNormalised } = normaliseIdentifier(raw);
  const entityType = detectEntityType(normalised);

  if (entityType === "FCRN") {
    return {
      raw,
      normalised,
      wasNormalised,
      entityType,
      status: "invalid",
      listing: "—",
      state: "—",
      year: "—",
      companyType: "Foreign Company (FCRN)",
      errors: [
        "Foreign Company Registration Numbers (FCRN, F + 5 digits) are not supported.",
      ],
      warnings: [],
      suggestions: [],
    };
  }

  if (entityType === "LLPIN") {
    return parseLlpin(raw, normalised, wasNormalised);
  }

  if (entityType === "CIN") {
    return parseCin(raw, normalised, wasNormalised);
  }

  return {
    raw,
    normalised,
    wasNormalised,
    entityType: "Unrecognised",
    status: "invalid",
    listing: "—",
    state: "—",
    year: "—",
    companyType: "—",
    errors: [
      "This doesn't look like a CIN or LLPIN. Enter a 21-character CIN or an LLPIN in XXX-0000 format.",
    ],
    warnings: [],
    suggestions: [],
  };
}
