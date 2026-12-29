# Testing

All automated tests use **Vitest** (`npm run test:run`). Current suite: **38 tests across 5 test files**.

## Test Suites

- `tests/parser.test.ts` (**18 tests**) — Normalisation (trim, uppercase, internal spaces, long dashes, UTF-8 BOM & zero-width stripping), entity type detection (`FCRN`, `LLPIN`, `CIN`, `Unrecognised`), 21-char CIN rules, wrong-length short-circuit with illegal characters (including 500-char input), `Asia/Kolkata` year bounds, all 40 state codes, all 7 registrar codes (including old incorporation years and the `"Registrar code not yet checked on the MCA portal."` `infoNote`), all 12 company types, legacy state suggestions (`CG→CT`, `UK→UT`, `LA→LH`), `O→0` / `I→1` digit suggestions, warnings (`L` + `PTC`/`OPC`, `000000`), and LLPIN rules (valid, missing-hyphen suggestion, invalid chars).
- `tests/batch.test.ts` (**4 tests**) — Empty/whitespace input, blank-line skipping with original line numbers, mixed CIN & LLPIN, duplicate detection (`Duplicate of line N` preserving each row's validity), and the 1,000 / 1,001 batch limit.
- `tests/csv.test.ts` (**8 tests**) — File extension and 1 MB size validation, headered (`CIN`, `LLPIN`, `identifier`) and headerless CSV parsing, UTF-8 BOM CSV header/value handling, empty/malformed CSV error handling, `public/sample.csv` parsing, and CSV export formula-injection protection (`=`, `+`, `-`, `@`, `\t`, `\r` prefixed with `'`).
- `tests/api.test.ts` (**6 tests**) — `POST /api/validate` for `{ text }` and `{ identifiers }`, `415` non-JSON, `400` malformed JSON / invalid types / empty input, `413` oversized body (> 256 KB), and `422` over 1,000 items.
- `tests/integration.test.ts` (**2 tests**) — End-to-end `public/sample.csv` flow (`parseCsvText` → `validateBatchItems` → `exportResultsToCsv`) and parity check between client-side `validateTextBatch` and `POST /api/validate`.
