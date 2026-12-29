"use client";

import { useMemo, useState } from "react";
import { ChevronLeft, ChevronRight, FileCheck2 } from "lucide-react";
import { Filters, type StatusFilter, type TypeFilter } from "@/components/Filters";
import { Footer } from "@/components/Footer";
import { InputPanel } from "@/components/InputPanel";
import { Navbar } from "@/components/Navbar";
import { ResultCard } from "@/components/ResultCard";
import { ResultsTable } from "@/components/ResultsTable";
import { SummaryCards } from "@/components/SummaryCards";
import {
  extractLinesFromText,
  validateBatchItems,
  validateTextBatch,
} from "@/lib/batch";
import {
  exportResultsToCsv,
  getCsvTemplate,
  parseCsvText,
  validateCsvFileMeta,
} from "@/lib/csv";
import type { BatchResultRow, BatchSummary } from "@/lib/types";

const PAGE_SIZE = 50;

interface BatchData {
  summary: BatchSummary;
  results: BatchResultRow[];
}

function triggerCsvDownload(filename: string, csvContent: string) {
  const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export default function HomePage() {
  const [text, setText] = useState("");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [batchData, setBatchData] = useState<BatchData | null>(null);
  const [isLoadingSample, setIsLoadingSample] = useState(false);
  const [isParsingCsv, setIsParsingCsv] = useState(false);
  const [exportNotice, setExportNotice] = useState<string | null>(null);

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("all");
  const [typeFilter, setTypeFilter] = useState<TypeFilter>("all");
  const [page, setPage] = useState(1);

  const lineCount = useMemo(() => extractLinesFromText(text).length, [text]);

  const handleValidate = () => {
    const res = validateTextBatch(text);
    if (!res.ok) {
      setErrorMessage(res.error);
      return;
    }
    setErrorMessage(null);
    setBatchData({ summary: res.summary, results: res.results });
    setPage(1);
  };

  const handleCsvFile = async (file: File) => {
    const metaCheck = validateCsvFileMeta(file);
    if (!metaCheck.ok) {
      setErrorMessage(metaCheck.error);
      return;
    }

    setIsParsingCsv(true);
    try {
      const csvText = await file.text();
      const parsed = parseCsvText(csvText);
      if (!parsed.ok) {
        setErrorMessage(parsed.error);
        return;
      }

      const res = validateBatchItems(parsed.items);
      if (!res.ok) {
        setErrorMessage(res.error);
        return;
      }

      setText(parsed.items.map((item) => item.value).join("\n"));
      setErrorMessage(null);
      setBatchData({ summary: res.summary, results: res.results });
      setPage(1);
    } catch {
      setErrorMessage("Could not read the uploaded CSV file.");
    } finally {
      setIsParsingCsv(false);
    }
  };

  const handleLoadSample = async () => {
    setIsLoadingSample(true);
    try {
      const response = await fetch("/sample.csv");
      if (!response.ok) {
        throw new Error("Failed to fetch sample");
      }
      const csvText = await response.text();
      const parsed = parseCsvText(csvText);
      if (!parsed.ok) {
        setErrorMessage(parsed.error);
        return;
      }
      const res = validateBatchItems(parsed.items);
      if (!res.ok) {
        setErrorMessage(res.error);
        return;
      }
      setText(parsed.items.map((item) => item.value).join("\n"));
      setErrorMessage(null);
      setBatchData({ summary: res.summary, results: res.results });
      setPage(1);
    } catch {
      setErrorMessage("Could not load sample data.");
    } finally {
      setIsLoadingSample(false);
    }
  };

  const handleDownloadTemplate = () => {
    triggerCsvDownload("cincheck-template.csv", getCsvTemplate());
    setExportNotice("Downloaded cincheck-template.csv");
  };

  const handleClear = () => {
    setText("");
    setErrorMessage(null);
    setBatchData(null);
    setExportNotice(null);
    setSearch("");
    setStatusFilter("all");
    setTypeFilter("all");
    setPage(1);
  };

  const filteredResults = useMemo(() => {
    if (!batchData) return [];
    const query = search.trim().toLowerCase();

    return batchData.results.filter((row) => {
      if (statusFilter !== "all" && row.status !== statusFilter) {
        return false;
      }
      if (typeFilter !== "all" && row.entityType !== typeFilter) {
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
  }, [batchData, search, statusFilter, typeFilter]);

  const totalPages = Math.max(1, Math.ceil(filteredResults.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const paginatedRows = useMemo(() => {
    const start = (safePage - 1) * PAGE_SIZE;
    return filteredResults.slice(start, start + PAGE_SIZE);
  }, [filteredResults, safePage]);

  const handleSearchChange = (value: string) => {
    setSearch(value);
    setPage(1);
  };

  const handleStatusFilterChange = (value: StatusFilter) => {
    setStatusFilter(value);
    setPage(1);
  };

  const handleTypeFilterChange = (value: TypeFilter) => {
    setTypeFilter(value);
    setPage(1);
  };

  return (
    <div className="flex min-h-screen flex-col overflow-x-hidden bg-[#F8FAFC] text-[#102A43]">
      <Navbar />

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-6 sm:px-6 sm:py-8">
        {/* Hero & Input above the fold */}
        <section id="home" className="space-y-4">
          <div className="max-w-2xl">
            <h1 className="text-2xl font-bold tracking-tight text-[#102A43] sm:text-3xl">
              Validate CIN &amp; LLPIN in seconds
            </h1>
            <p className="mt-1.5 text-sm text-slate-600 sm:text-base">
              Bulk format checker for Chartered Accountants, company
              secretaries, lawyers, and founders. Up to 1,000 identifiers per
              batch, 100% in your browser.
            </p>
            <p className="mt-2 inline-flex items-center rounded-md border border-[#E2E8F0] bg-white px-2.5 py-1 text-xs font-medium text-[#102A43]">
              Format validation only &bull; Does not verify live MCA registration
            </p>
          </div>

          <InputPanel
            text={text}
            onTextChange={setText}
            lineCount={lineCount}
            errorMessage={errorMessage}
            onValidate={handleValidate}
            onCsvFile={handleCsvFile}
            onLoadSample={handleLoadSample}
            onDownloadTemplate={handleDownloadTemplate}
            onClear={handleClear}
            isLoadingSample={isLoadingSample}
            isParsingCsv={isParsingCsv}
          />
        </section>

        {/* Results or Empty State */}
        <section aria-label="Validation results" className="mt-8 space-y-4">
          {!batchData ? (
            <div className="rounded-xl border border-dashed border-[#E2E8F0] bg-white p-6 text-center shadow-xs sm:p-8">
              <FileCheck2
                className="mx-auto h-8 w-8 text-[#0F766E]"
                aria-hidden="true"
              />
              <h2 className="mt-3 text-base font-semibold text-[#102A43]">
                Ready to validate your list
              </h2>
              <p className="mx-auto mt-1 max-w-md text-sm text-slate-600">
                Paste CINs or LLPINs above, upload a CSV file, or click{" "}
                <span className="font-medium text-[#102A43]">Load sample</span>{" "}
                to see instant position-by-position checks.
              </p>
            </div>
          ) : (
            <>
              <SummaryCards summary={batchData.summary} />

              <Filters
                search={search}
                onSearchChange={handleSearchChange}
                statusFilter={statusFilter}
                onStatusFilterChange={handleStatusFilterChange}
                typeFilter={typeFilter}
                onTypeFilterChange={handleTypeFilterChange}
                totalCount={batchData.results.length}
                filteredCount={filteredResults.length}
                onExportAll={() => {
                  triggerCsvDownload(
                    "cincheck-results-all.csv",
                    exportResultsToCsv(batchData.results)
                  );
                  setExportNotice(
                    `Exported ${batchData.results.length.toLocaleString()} rows to cincheck-results-all.csv`
                  );
                }}
                onExportFiltered={() => {
                  triggerCsvDownload(
                    "cincheck-results-filtered.csv",
                    exportResultsToCsv(filteredResults)
                  );
                  setExportNotice(
                    `Exported ${filteredResults.length.toLocaleString()} rows to cincheck-results-filtered.csv`
                  );
                }}
              />

              {exportNotice && (
                <p
                  role="status"
                  aria-live="polite"
                  className="text-xs font-medium text-[#0F766E]"
                >
                  {exportNotice}
                </p>
              )}

              {filteredResults.length === 0 ? (
                <div className="rounded-xl border border-[#E2E8F0] bg-white p-6 text-center shadow-xs">
                  <p className="text-sm font-medium text-[#102A43]">
                    No results match your current search or filters.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSearch("");
                      setStatusFilter("all");
                      setTypeFilter("all");
                      setPage(1);
                    }}
                    className="mt-3 rounded-lg border border-[#E2E8F0] px-3 py-1.5 text-xs font-medium text-[#0F766E] hover:bg-teal-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E]"
                  >
                    Reset filters
                  </button>
                </div>
              ) : (
                <>
                  {/* Desktop Table */}
                  <div className="hidden md:block">
                    <ResultsTable rows={paginatedRows} />
                  </div>

                  {/* Mobile Cards (360px+) */}
                  <div className="space-y-3 md:hidden">
                    {paginatedRows.map((row) => (
                      <ResultCard
                        key={`${row.lineNumber}-${row.raw}`}
                        row={row}
                      />
                    ))}
                  </div>

                  {/* Pagination */}
                  {filteredResults.length > PAGE_SIZE && (
                    <nav
                      aria-label="Results pagination"
                      className="flex flex-col items-center justify-between gap-3 rounded-xl border border-[#E2E8F0] bg-white px-4 py-3 text-sm sm:flex-row"
                    >
                      <p className="text-xs text-slate-600">
                        Showing {(safePage - 1) * PAGE_SIZE + 1}–
                        {Math.min(
                          safePage * PAGE_SIZE,
                          filteredResults.length
                        )}{" "}
                        of {filteredResults.length.toLocaleString()} results
                      </p>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => setPage((p) => Math.max(1, p - 1))}
                          disabled={safePage <= 1}
                          className="inline-flex items-center gap-1 rounded-lg border border-[#E2E8F0] px-3 py-1.5 text-xs font-medium text-[#102A43] hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E]"
                        >
                          <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Previous</span>
                        </button>
                        <span className="text-xs font-medium text-slate-600">
                          Page {safePage} of {totalPages}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            setPage((p) => Math.min(totalPages, p + 1))
                          }
                          disabled={safePage >= totalPages}
                          className="inline-flex items-center gap-1 rounded-lg border border-[#E2E8F0] px-3 py-1.5 text-xs font-medium text-[#102A43] hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E]"
                        >
                          <span>Next</span>
                          <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      </div>
                    </nav>
                  )}
                </>
              )}
            </>
          )}
        </section>

        {/* How it works */}
        <section
          id="how-it-works"
          className="mt-12 rounded-xl border border-[#E2E8F0] bg-white p-6 shadow-xs"
        >
          <h2 className="text-lg font-bold text-[#102A43]">How it works</h2>
          <div className="mt-4 grid grid-cols-1 gap-6 md:grid-cols-2">
            <div>
              <h3 className="text-sm font-semibold text-[#0F766E]">
                CIN Structure (21 characters)
              </h3>
              <ul className="mt-2 space-y-1.5 text-sm text-slate-600">
                <li>
                  <span className="font-mono font-semibold text-[#102A43]">
                    Pos 1:
                  </span>{" "}
                  Listing status (L = Listed, U = Unlisted)
                </li>
                <li>
                  <span className="font-mono font-semibold text-[#102A43]">
                    Pos 2–6:
                  </span>{" "}
                  5-digit NIC industry code
                </li>
                <li>
                  <span className="font-mono font-semibold text-[#102A43]">
                    Pos 7–8:
                  </span>{" "}
                  2-letter MCA state or registrar code
                </li>
                <li>
                  <span className="font-mono font-semibold text-[#102A43]">
                    Pos 9–12:
                  </span>{" "}
                  Incorporation year (1850 to current year in IST)
                </li>
                <li>
                  <span className="font-mono font-semibold text-[#102A43]">
                    Pos 13–15:
                  </span>{" "}
                  Company type (PTC, PLC, OPC, NPL, GOI, SGC, etc.)
                </li>
                <li>
                  <span className="font-mono font-semibold text-[#102A43]">
                    Pos 16–21:
                  </span>{" "}
                  6-digit RoC registration number
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-[#0F766E]">
                LLPIN &amp; Smart Checks
              </h3>
              <ul className="mt-2 space-y-1.5 text-sm text-slate-600">
                <li>
                  <span className="font-semibold text-[#102A43]">LLPIN:</span>{" "}
                  7 characters + hyphen in{" "}
                  <span className="font-mono">XXX-0000</span> format. State,
                  year, and listing are not encoded.
                </li>
                <li>
                  <span className="font-semibold text-[#102A43]">
                    Normalisation:
                  </span>{" "}
                  Trims spaces, uppercases letters, and converts long dashes to{" "}
                  <span className="font-mono">-</span>.
                </li>
                <li>
                  <span className="font-semibold text-[#102A43]">
                    Suggestions:
                  </span>{" "}
                  Flags legacy state codes (CG→CT, UK→UT, LA→LH) and O/I digit
                  lookalikes without altering your input.
                </li>
                <li>
                  <span className="font-semibold text-[#102A43]">
                    Warnings:
                  </span>{" "}
                  Highlights unusual combinations (like Listed + PTC/OPC or
                  000000) without marking them invalid.
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* About */}
        <section
          id="about"
          className="mt-6 rounded-xl border border-[#E2E8F0] bg-white p-6 shadow-xs"
        >
          <h2 className="text-lg font-bold text-[#102A43]">About CINCheck</h2>
          <p className="mt-2 text-sm text-slate-600">
            CINCheck is a zero-storage, format-only validator built for Indian
            chartered accountants, company secretaries, legal teams, and
            founders. All browser validations run locally on your device, and
            the stateless <span className="font-mono">POST /api/validate</span>{" "}
            endpoint reuses the exact same TypeScript parser without storing any
            data.
          </p>
        </section>
      </main>

      <Footer />
    </div>
  );
}
