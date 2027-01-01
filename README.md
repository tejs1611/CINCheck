# CINCheck

Bulk CIN (Corporate Identity Number) and LLPIN (Limited Liability Partnership Identification Number) format validator built for Chartered Accountants, company secretaries, lawyers, and business owners.

**Live URL:** _Not yet deployed — run `npx vercel` to deploy to Vercel._

---

## Features

- **In-browser validation**: Paste up to 1,000 CINs or LLPINs, or upload a `.csv` file (up to 1 MB).
- **Flexible input**: Accepts comma-, semicolon-, and tab-separated values, quoted values, and numbered lists. CSV uploads match common CIN/LLPIN headers or choose the most identifier-like column; the app reports the selected column and all skipped values.
- **Clear input states**: Empty and over-limit input gets actionable feedback, editing clears old results, Clear offers Undo, and loading sample data asks before replacing typed values.
- **Expandable results**: Long values are truncated on screen with a Show full control. The downloadable template labels its sample CIN and LLPIN rows as examples.
- **Normalisation**: Trims whitespace, uppercases, removes internal spaces, and converts long dashes (`–`, `—`, `−`) to `-`. Shows a note whenever an input was normalised.
- **Type detection**: Distinguishes `CIN` (21 chars), `LLPIN` (`XXX-0000`), unsupported `FCRN` (`F` + 5 digits), and `Unrecognised` inputs.
- **Position-by-position CIN diagnostics**: Reports length/illegal-character errors or every positional fault, plus non-fatal warnings (`L` with `PTC`/`OPC`, `000000` registration) and suggestions (`CG→CT`, `UK→UT`, `LA→LH`, `O→0`, `I→1`).
- **Duplicate tracking**: Marks repeats as `Duplicate of line N` while preserving each row's own validity.
- **CSV export**: Exports all or filtered rows with formula-injection protection (`'` prefix on `=`, `+`, `-`, `@`, tab, or carriage return).
- **Stateless API**: `POST /api/validate` reuses the same input parser and validation logic as the browser with input-type, 256 KB body-size, and 1,000-identifier checks. Nothing is stored.

---

## Setup

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

### Scripts

- `npm run dev` — Start local Next.js dev server
- `npm run build` — Production build
- `npm run lint` — Run ESLint
- `npm run test:run` — Run Vitest suite once

---

## Limits & Disclaimer

- **Batch limit**: Maximum **1,000** identifiers per validation run (larger batches are refused with the exact count, never truncated).
- **CSV upload limit**: `.csv` files up to **1 MB**.
- **API body limit**: **256 KB** (`POST /api/validate`).
- **Format-only check**: CINCheck checks format rules only. It does not query the MCA portal or confirm registration or active status.

---

## Documentation

- [Architecture](docs/ARCHITECTURE.md)
- [API Reference](docs/API.md)
- [Validation Sources](docs/VALIDATION_SOURCES.md)
- [Testing](docs/TESTING.md)
- [AI & Role Log](docs/AI_LOG.md)
- [Consolidated AI conversation records](ai-chats/) — user-consolidated ChatGPT and Claude material; not claimed to be complete original exports.
