"use client";

import type { ReactNode } from "react";
import { ChevronLeft, ChevronRight, FileCheck2 } from "lucide-react";
import { Filters } from "@/components/Filters";
import { InputPanel } from "@/components/InputPanel";
import { Navbar } from "@/components/Navbar";
import { ResultCard } from "@/components/ResultCard";
import { ResultsTable } from "@/components/ResultsTable";
import { SummaryCards } from "@/components/SummaryCards";
import { Toast } from "@/components/Toast";
import { formatValidationAnnouncement } from "@/lib/input-ui";
import { PAGE_SIZE, useValidator } from "@/hooks/useValidator";

interface ValidatorAppProps {
  children: ReactNode;
}

export function ValidatorApp({ children }: ValidatorAppProps) {
  const {
    text,
    errorMessage,
    batchData,
    isLoadingSample,
    isParsingCsv,
    isValidating,
    exportNotice,
    toast,
    search,
    statusFilter,
    typeFilter,
    sortBy,
    showProblemsOnly,
    summaryRef,
    inputFeedback,
    undoAvailable,
    lineCount,
    characterCount,
    dismissToast,
    handleValidate,
    handleCsvFile,
    handleLoadSample,
    handleDownloadTemplate,
    handleClear,
    handleUndo,
    handleTextChange,
    handleSearchChange,
    handleStatusFilterChange,
    handleTypeFilterChange,
    handleShowProblemsOnlyChange,
    handleSortByChange,
    handleSummaryCardFilter,
    handleResetFilters,
    handleExportAll,
    handleExportFiltered,
    handlePreviousPage,
    handleNextPage,
    filteredResults,
    paginatedRows,
    identifierCounts,
    totalPages,
    safePage,
  } = useValidator();

  return (
    <>
      <Navbar />
      {toast && <Toast toast={toast} onDismiss={dismissToast} />}

      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-4 sm:px-6 sm:py-8">
        <section id="home" className="space-y-4 sm:space-y-6">
          <div className="max-w-4xl">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#0F766E]">
              CINCheck · Company format analysis
            </p>
            <h1 className="mt-2 text-2xl font-bold tracking-tight text-[#102A43] sm:text-4xl">
              Smart CIN &amp; LLPIN Validator
            </h1>
            <p className="mt-1 text-base font-semibold text-[#0F766E] sm:text-lg">
              Check Company Identifiers. Instantly.
            </p>
            <p className="mt-2 max-w-3xl text-sm leading-6 text-slate-600 sm:text-base">
              Validate company identification numbers in seconds. Check up to
              1,000 CIN and LLPIN entries in one batch with instant format
              analysis, right in your browser.
            </p>
          </div>

          <p className="inline-flex items-start gap-2 rounded-xl border border-[#E2E8F0] bg-white px-3 py-2.5 text-sm text-slate-600 shadow-xs">
            <FileCheck2
              className="mt-0.5 h-4 w-4 shrink-0 text-[#0F766E]"
              aria-hidden="true"
            />
            <span>
              Format validation only. This tool does not verify live MCA
              registration.
            </span>
          </p>

          <InputPanel
            text={text}
            onTextChange={handleTextChange}
            lineCount={lineCount}
            characterCount={characterCount}
            errorMessage={errorMessage}
            columnUsed={inputFeedback.columnUsed}
            skipped={inputFeedback.skipped}
            undoAvailable={undoAvailable}
            onValidate={handleValidate}
            onCsvFile={handleCsvFile}
            onLoadSample={handleLoadSample}
            onDownloadTemplate={handleDownloadTemplate}
            onClear={handleClear}
            onUndo={handleUndo}
            isLoadingSample={isLoadingSample}
            isParsingCsv={isParsingCsv}
            isValidating={isValidating}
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
        </section>

        <section
          aria-label="Validation results"
          className="mt-6 space-y-4 sm:mt-8 sm:space-y-5"
        >
          {!batchData ? (
            <div className="flex items-start gap-4 rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-sm sm:p-6">
              <span className="rounded-xl bg-teal-50 p-2.5">
                <FileCheck2
                  className="h-5 w-5 text-[#0F766E]"
                  aria-hidden="true"
                />
              </span>
              <div>
                <h2 className="text-base font-semibold text-[#102A43]">
                  Your validation summary will appear here
                </h2>
                <p className="mt-1 text-sm leading-6 text-slate-600">
                  Enter identifiers above or use Load Sample to explore the
                  format checks.
                </p>
              </div>
            </div>
          ) : (
            <>
              <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <h2 className="text-xl font-bold tracking-tight text-[#102A43] sm:text-2xl">
                    Validation Results
                  </h2>
                  <p className="mt-1 text-sm text-slate-600">
                    {batchData.summary.total.toLocaleString()} records processed
                    <span className="mx-2 text-slate-400" aria-hidden="true">
                      ·
                    </span>
                    {identifierCounts.cin.toLocaleString()} CIN
                    <span className="mx-2 text-slate-400" aria-hidden="true">
                      ·
                    </span>
                    {identifierCounts.llpin.toLocaleString()} LLPIN
                  </p>
                </div>
              </div>
              <p
                ref={summaryRef}
                tabIndex={-1}
                role="status"
                aria-live="polite"
                className="scroll-mt-4 text-base font-semibold text-[#102A43] focus:outline-none"
              >
                {formatValidationAnnouncement(batchData.summary)}
              </p>
              <SummaryCards
                summary={batchData.summary}
                selectedFilter={statusFilter}
                onSelectFilter={handleSummaryCardFilter}
              />

              <Filters
                search={search}
                onSearchChange={handleSearchChange}
                statusFilter={statusFilter}
                onStatusFilterChange={handleStatusFilterChange}
                typeFilter={typeFilter}
                onTypeFilterChange={handleTypeFilterChange}
                sortBy={sortBy}
                onSortByChange={handleSortByChange}
                showProblemsOnly={showProblemsOnly}
                onShowProblemsOnlyChange={handleShowProblemsOnlyChange}
                totalCount={batchData.results.length}
                filteredCount={filteredResults.length}
                onExportAll={handleExportAll}
                onExportFiltered={handleExportFiltered}
              />

              {filteredResults.length === 0 ? (
                <div className="rounded-xl border border-[#E2E8F0] bg-white p-6 text-center shadow-xs">
                  <p className="text-sm font-medium text-[#102A43]">
                    No results match your current search or filters.
                  </p>
                  <button
                    type="button"
                    onClick={handleResetFilters}
                    className="mt-3 inline-flex min-h-11 items-center rounded-lg border border-[#E2E8F0] px-3 text-sm font-medium text-[#0F766E] hover:bg-teal-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E]"
                  >
                    Reset filters
                  </button>
                </div>
              ) : (
                <>
                  <div className="hidden md:block">
                    <ResultsTable rows={paginatedRows} />
                  </div>

                  <div className="space-y-3 md:hidden">
                    {paginatedRows.map((row) => (
                      <ResultCard
                        key={`${row.lineNumber}-${row.raw}`}
                        row={row}
                      />
                    ))}
                  </div>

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
                        {filteredResults.length.toLocaleString()} results
                      </p>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={handlePreviousPage}
                          disabled={safePage <= 1}
                          className="inline-flex min-h-11 items-center gap-1 rounded-lg border border-[#E2E8F0] px-3 text-sm font-medium text-[#102A43] hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E]"
                        >
                          <ChevronLeft
                            className="h-3.5 w-3.5"
                            aria-hidden="true"
                          />
                          <span>Previous</span>
                        </button>
                        <span className="text-sm font-medium text-slate-600">
                          Page {safePage} of {totalPages}
                        </span>
                        <button
                          type="button"
                          onClick={handleNextPage}
                          disabled={safePage >= totalPages}
                          className="inline-flex min-h-11 items-center gap-1 rounded-lg border border-[#E2E8F0] px-3 text-sm font-medium text-[#102A43] hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E]"
                        >
                          <span>Next</span>
                          <ChevronRight
                            className="h-3.5 w-3.5"
                            aria-hidden="true"
                          />
                        </button>
                      </div>
                    </nav>
                  )}
                </>
              )}
            </>
          )}
        </section>

        {children}
      </main>
    </>
  );
}
