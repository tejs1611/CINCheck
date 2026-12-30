export interface CinSegment {
  label: string;
  positions: string;
  value: string;
  hasError: boolean;
}

export interface CinBreakdown {
  actualLength: number;
  expectedLength: number;
  lengthMismatch: boolean;
  segments: CinSegment[];
}

const CIN_SEGMENTS = [
  { label: "Listing", positions: "1", start: 1, end: 1 },
  { label: "Industry code", positions: "2–6", start: 2, end: 6 },
  { label: "State / registrar", positions: "7–8", start: 7, end: 8 },
  { label: "Incorporation year", positions: "9–12", start: 9, end: 12 },
  { label: "Company type", positions: "13–15", start: 13, end: 15 },
  { label: "Registration number", positions: "16–21", start: 16, end: 21 },
];

export function getCinBreakdown(
  identifier: string,
  errors: string[]
): CinBreakdown {
  const errorRanges = errors.flatMap((error) => {
    const match = error.match(/Positions? (\d+)(?:[–-](\d+))?/i);
    if (!match) return [];

    return [
      {
        start: Number.parseInt(match[1], 10),
        end: Number.parseInt(match[2] ?? match[1], 10),
      },
    ];
  });
  const illegalCharacterError = errors.some((error) =>
    error.toLowerCase().includes("illegal character")
  );
  const lengthMismatch = identifier.length !== 21;

  const segments = CIN_SEGMENTS.map((segment) => {
    const value = identifier.slice(segment.start - 1, segment.end);
    const positionError = errorRanges.some(
      (range) => range.start <= segment.end && range.end >= segment.start
    );
    const illegalCharacter =
      illegalCharacterError && /[^A-Z0-9]/.test(value);
    const incomplete = identifier.length < segment.end;
    const excess = segment.end === 21 && identifier.length > 21;

    return {
      label: segment.label,
      positions: segment.positions,
      value,
      hasError: positionError || illegalCharacter || incomplete || excess,
    };
  });

  return {
    actualLength: identifier.length,
    expectedLength: 21,
    lengthMismatch,
    segments,
  };
}
