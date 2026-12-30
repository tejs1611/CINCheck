"use client";

import { Fragment, useState } from "react";
import { Check, Copy } from "lucide-react";
import { getCinBreakdown } from "@/lib/cin-breakdown";
import type { BatchResultRow } from "@/lib/types";
import { ResultIssues, ResultStatus } from "./ResultPresentation";
import { TruncatedText } from "./TruncatedText";

export function CopyIdButton({ value }: { value: string }) {
  const [copied, setCopied] = useState(false);
  const [copyError, setCopyError] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      setCopyError(false);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      setCopied(false);
      setCopyError(true);
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={handleCopy}
        aria-label={copied ? `Copied ${value}` : `Copy ${value}`}
        title={copied ? "Copied" : "Copy normalised identifier"}
        className="inline-flex min-h-11 min-w-11 shrink-0 items-center justify-center rounded p-1 text-slate-400 hover:bg-slate-100 hover:text-[#102A43] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E]"
      >
        {copied ? (
          <Check className="h-3.5 w-3.5 text-[#16A34A]" aria-hidden="true" />
        ) : (
          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
        )}
      </button>
      {copyError && (
        <span role="status" aria-live="polite" className="sr-only">
          Copy is not available here. Select the identifier and copy it manually.
        </span>
      )}
    </>
  );
}

interface ResultsTableProps {
  rows: BatchResultRow[];
}

function CinPositionBreakdown({ row }: { row: BatchResultRow }) {
  const breakdown = getCinBreakdown(row.normalised, row.errors);

  return (
    <section aria-label="CIN character positions" className="mt-4">
      <h4 className="text-sm font-semibold text-[#102A43]">
        CIN character positions
      </h4>
      <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-3 xl:grid-cols-6">
        {breakdown.segments.map((segment) => (
          <div
            key={segment.positions}
            role="group"
            aria-label={`${segment.label}, positions ${segment.positions}${segment.hasError ? ", needs attention" : ""}`}
            className={`min-w-0 rounded-lg border p-2 ${
              segment.hasError
                ? "border-red-300 bg-red-50 text-red-900"
                : "border-[#E2E8F0] bg-white text-[#102A43]"
            }`}
          >
            <p className="text-xs font-medium">{segment.label}</p>
            <p className="text-[11px] text-slate-500">
              Positions {segment.positions}
            </p>
            <p className="mt-1 break-all font-mono text-sm font-semibold">
              {segment.value || "—"}
            </p>
          </div>
        ))}
      </div>
      {breakdown.lengthMismatch && (
        <p className="mt-2 text-sm text-red-700">
          This CIN has {breakdown.actualLength} characters; it should have{" "}
          {breakdown.expectedLength}.
        </p>
      )}
    </section>
  );
}

function ResultDetails({ row }: { row: BatchResultRow }) {
  return (
    <div className="rounded-lg bg-slate-50 p-4">
      <dl className="grid grid-cols-2 gap-x-6 gap-y-3 text-sm sm:grid-cols-4">
        <div>
          <dt className="text-xs text-slate-500">Entity Type</dt>
          <dd className="font-medium text-[#102A43]">{row.entityType}</dd>
        </div>
        <div>
          <dt className="text-xs text-slate-500">Listing</dt>
          <dd className="font-medium text-[#102A43]">{row.listing}</dd>
        </div>
        <div>
          <dt className="text-xs text-slate-500">State / Registrar</dt>
          <dd className="font-medium text-[#102A43]">{row.state}</dd>
        </div>
        <div>
          <dt className="text-xs text-slate-500">Year</dt>
          <dd className="font-medium text-[#102A43]">{row.year}</dd>
        </div>
        <div>
          <dt className="text-xs text-slate-500">Company Type</dt>
          <dd className="font-medium text-[#102A43]">{row.companyType}</dd>
        </div>
      </dl>

      {row.entityType === "CIN" && <CinPositionBreakdown row={row} />}

      {(row.errors.length > 0 ||
        row.warnings.length > 0 ||
        row.suggestions.length > 0 ||
        row.infoNote ||
        row.duplicateNote) && (
        <ResultIssues
          row={row}
          view="details"
          className="mt-4 space-y-2 border-t border-[#E2E8F0] pt-3 text-sm"
          ariaLabel="Validation details"
        />
      )}
    </div>
  );
}

export function ResultsTable({ rows }: ResultsTableProps) {
  const [expandedRow, setExpandedRow] = useState<string | null>(null);

  return (
    <div className="overflow-x-auto rounded-2xl border border-[#E2E8F0] bg-white shadow-sm">
      <table className="w-full min-w-190 border-collapse text-left text-sm">
        <caption className="sr-only">
          Validation results; expand a row for more detail
        </caption>
        <thead className="border-b border-[#E2E8F0] bg-slate-50 text-xs font-semibold uppercase tracking-wide text-slate-600">
          <tr>
            <th scope="col" className="px-4 py-3.5">
              Identifier
            </th>
            <th scope="col" className="px-4 py-3.5">
              Type
            </th>
            <th scope="col" className="px-4 py-3.5">
              Format Status
            </th>
            <th scope="col" className="px-4 py-3.5">
              Error Message
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-[#E2E8F0]">
          {rows.map((row, index) => {
            const rowId = `${row.lineNumber}-${index}`;
            const detailsId = `result-details-${rowId}`;
            const isExpanded = expandedRow === rowId;
            const problemCount =
              row.errors.length +
              row.warnings.length +
              row.suggestions.length +
              (row.duplicateNote ? 1 : 0);

            return (
              <Fragment key={rowId}>
                <tr className="align-top transition-colors duration-150 hover:bg-slate-50/60">
                  <th scope="row" className="max-w-85 px-4 py-3 text-left">
                    <div className="flex min-w-0 items-start gap-1">
                      <span className="min-w-0 flex-1 break-all font-mono text-sm font-semibold text-[#102A43]">
                        <TruncatedText value={row.normalised} />
                      </span>
                      <CopyIdButton value={row.normalised} />
                    </div>
                    <p className="mt-1 text-xs font-normal text-slate-500">
                      Line {row.lineNumber}
                      {row.wasNormalised && (
                        <>
                          {" · "}From{" "}
                          <TruncatedText
                            value={row.raw}
                            className="font-mono"
                          />
                        </>
                      )}
                    </p>
                  </th>
                  <td className="px-4 py-3">
                    <span className="inline-flex min-h-8 items-center rounded-full bg-slate-100 px-2.5 text-xs font-semibold text-[#102A43]">
                      {row.entityType}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <ResultStatus status={row.status} view="table" />
                  </td>
                  <td className="max-w-110 px-4 py-3">
                    <ResultIssues
                      row={row}
                      view="table"
                      showEmptyMessage={problemCount === 0}
                    />
                    <button
                      type="button"
                      aria-expanded={isExpanded}
                      aria-controls={detailsId}
                      onClick={() => setExpandedRow(isExpanded ? null : rowId)}
                      className="mt-2 inline-flex min-h-11 items-center rounded-lg px-2 text-sm font-semibold text-[#0F766E] transition-colors duration-150 hover:bg-teal-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E]"
                    >
                      {isExpanded ? "Hide details" : `View details (${problemCount})`}
                    </button>
                  </td>
                </tr>
                <tr id={detailsId} hidden={!isExpanded}>
                  <td colSpan={4} className="px-4 pb-4">
                    <ResultDetails row={row} />
                  </td>
                </tr>
              </Fragment>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
