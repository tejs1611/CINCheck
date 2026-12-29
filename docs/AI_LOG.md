# AI & Role Log

This project was built across four checkpoints (A, B, C, D) by a single AI assistant performing each role in turn (separate subagents were not spawned).

## Review & Polish Pass

1. **Gap Audit**:
   - Identified that Excel-exported UTF-8 CSVs with a leading BOM (`\uFEFF`) or invisible zero-width spaces (`\u200B-\u200D`) could break CSV header detection and CIN length checks.
   - Identified missing `isParsingCsv` loading feedback, CSV export confirmation status, `Ctrl+Enter` / `Cmd+Enter` shortcut, and explicit format-only vs MCA verification badge in the hero.
2. **Fixes Applied**:
   - Stripped `\uFEFF` in `parseCsvText` (`src/lib/csv.ts`) and `[\u200B-\u200D\uFEFF]` in `normaliseIdentifier` (`src/lib/parser.ts`).
   - Added `isParsingCsv` loading state, `Ctrl+Enter`/`Cmd+Enter` validate shortcut, `SummaryCards` sublabels, export confirmation `role="status"` notice, and a hero format-only badge.
   - Added regression tests for UTF-8 BOM, zero-width characters, and 500-character inputs.
   - Added Mermaid architecture diagram in `docs/ARCHITECTURE.md` and full `docs/API.md` reference.

## Staged Git & Assessment Polish

- **Baseline commit (`bcd597d`)**: Initialised Git, verified `.gitignore` excludes `/node_modules`, `/.next/`, `.env*`, `/coverage`, `/out/`, `/build`, and `.vercel`, and committed the 37-file baseline.
- **Stage 2 (`cdab280`)**: Added `unverifiedOnMca: true` to the 7 registrar codes (`PN`, `TZ`, `DC`, `MR`, `ME`, `UW`, `WR`), surfaced `"Registrar code not yet checked on the MCA portal."` via `infoNote` in `ResultsTable` and `ResultCard` (without altering `valid` status or `warnings`), added `CopyIdButton`, and added regression assertions in `tests/parser.test.ts`.
- **Stage 3**: Synchronised `docs/TESTING.md` (38 tests across 5 files) and `docs/AI_LOG.md` with observed test/lint/build outputs.

## Roles Performed

1. **Planner**: Broke the build into Checkpoints A (setup, parser, tests), B (batch, CSV, API, tests), C (responsive UI & 360 px mobile layout), and D (integration tests, review, security checks, deployment check, docs).
2. **Coder**: Implemented strict TypeScript modules (`codes.ts`, `parser.ts`, `batch.ts`, `csv.ts`, `types.ts`), `POST /api/validate`, and modular React components (`Navbar`, `InputPanel`, `SummaryCards`, `Filters`, `ResultsTable`, `ResultCard`, `Footer`, `page.tsx`).
3. **Tester**: Wrote and ran Vitest suites (`parser.test.ts`, `batch.test.ts`, `csv.test.ts`, `api.test.ts`, `integration.test.ts`) plus `eslint` and `next build`.
4. **Reviewer**: Verified that the browser UI and `POST /api/validate` share the exact same parser/batch code, that CSV upload errors preserve previous results, and that 360 px layout uses `2x2` summary cards and `ResultCard` instead of a table without horizontal overflow.
5. **Security**:
   - Confirmed zero uses of `dangerouslySetInnerHTML` and zero secrets in the repository.
   - Verified formula-injection neutralisation on CSV export (`'` prefix for `=`, `+`, `-`, `@`, `\t`, `\r`).
   - Verified 1 MB CSV limit, 256 KB API body limit, and 1,000-item batch limit.
   - Ran `npm audit`: reported 5 transitive/dev vulnerabilities (4 in `vitest` / `@vitest/mocker` / `tinypool` devDependencies, 1 high in `next`'s `postcss` dependency requiring a breaking upgrade to Next 16).
