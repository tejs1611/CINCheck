# Architecture

CINCheck is a stateless Next.js (App Router) application with zero database and zero login.

```mermaid
flowchart LR
  User["Browser UI (page.tsx)"] -->|"CSV upload / export"| CSV["src/lib/csv.ts"]
  User -->|"Paste / Validate"| Batch["src/lib/batch.ts"]
  API["POST /api/validate"] -->|"JSON { text | identifiers }"| Batch
  CSV -->|"Parsed items"| Batch
  Batch -->|"Per-item check"| Parser["src/lib/parser.ts"]
  Parser -->|"Lookups"| Codes["src/lib/codes.ts"]
```

## Directory Structure

- `src/lib/` — Pure TypeScript domain logic shared by the browser UI and the API route:
  - `types.ts`: Shared TypeScript interfaces (`ParsedResult`, `BatchResultRow`, `BatchSummary`, `BatchValidationResponse`).
  - `codes.ts`: Lookup maps for 40 MCA state/UT codes, 7 registrar codes (with states), 12 company types, and 3 legacy state suggestions (`CG→CT`, `UK→UT`, `LA→LH`).
  - `parser.ts`: `normaliseIdentifier` (strips BOM/zero-width chars, trims, uppercases, removes spaces, normalises dashes), `detectEntityType`, `getCurrentYearIST`, and `parseIdentifier`.
  - `batch.ts`: `extractLinesFromText`, `validateBatchItems`, and `validateTextBatch` (1,000-item limit, blank-line skipping with original line numbers, duplicate detection).
  - `csv.ts`: `validateCsvFileMeta`, `parseCsvText` (Papa Parse, BOM-safe), `sanitiseCsvCell` (formula-injection prefixing), `exportResultsToCsv`, and `getCsvTemplate`.
- `src/app/` — Next.js App Router:
  - `layout.tsx` & `globals.css`: Base layout and Tailwind CSS v4 styles.
  - `page.tsx`: Client-side one-page UI running validation locally in the browser.
  - `api/validate/route.ts`: Stateless `POST /api/validate` endpoint validating `Content-Type`, 256 KB body size, JSON payload shape, and reusing `batch.ts`.
- `src/components/` — Modular UI components (`Navbar`, `InputPanel`, `SummaryCards`, `Filters`, `ResultsTable`, `ResultCard`, `Footer`).
- `public/sample.csv` — Sample dataset for quick testing.
