import {
  Copy,
} from "lucide-react";
import type { BatchResultRow } from "@/lib/types";
import { ResultIssues, ResultStatus } from "./ResultPresentation";
import { CopyIdButton } from "./ResultsTable";
import { TruncatedText } from "./TruncatedText";

interface ResultCardProps {
  row: BatchResultRow;
}

export function ResultCard({ row }: ResultCardProps) {
  return (
    <article className="rounded-xl border border-[#E2E8F0] bg-white p-4 shadow-xs">
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-medium text-slate-500">
              Line {row.lineNumber}
            </span>
            <span className="rounded bg-slate-100 px-2 py-0.5 text-xs font-medium text-[#102A43]">
              {row.entityType}
            </span>
            {row.duplicateNote && (
              <span className="inline-flex items-center gap-1 rounded bg-amber-50 px-2 py-0.5 text-xs font-medium text-amber-800">
                <Copy className="h-3 w-3" aria-hidden="true" />
                {row.duplicateNote}
              </span>
            )}
          </div>
          <div className="mt-1.5 flex min-w-0 items-start gap-1">
            <p className="min-w-0 flex-1 break-all font-mono text-sm font-semibold text-[#102A43]">
              <TruncatedText value={row.normalised} />
            </p>
            <CopyIdButton value={row.normalised} />
          </div>
          {row.wasNormalised && (
            <p className="mt-0.5 min-w-0 break-all text-xs text-slate-500">
              Normalised from{" "}
              <TruncatedText value={row.raw} className="font-mono" />
            </p>
          )}
        </div>

        <ResultStatus status={row.status} view="card" />
      </div>

      <dl className="mt-3 grid grid-cols-2 gap-x-4 gap-y-2 border-t border-[#E2E8F0] pt-3 text-xs">
        <div>
          <dt className="text-slate-500">Listing</dt>
          <dd className="font-medium text-[#102A43]">{row.listing}</dd>
        </div>
        <div>
          <dt className="text-slate-500">Year</dt>
          <dd className="font-medium text-[#102A43]">{row.year}</dd>
        </div>
        <div className="col-span-2">
          <dt className="text-slate-500">State / Registrar</dt>
          <dd className="font-medium text-[#102A43]">{row.state}</dd>
        </div>
        <div className="col-span-2">
          <dt className="text-slate-500">Company Type</dt>
          <dd className="font-medium text-[#102A43]">{row.companyType}</dd>
        </div>
      </dl>

      {(row.errors.length > 0 ||
        row.warnings.length > 0 ||
        row.suggestions.length > 0 ||
        Boolean(row.infoNote)) && (
        <ResultIssues
          row={row}
          view="card"
          includeDuplicate={false}
          className="mt-3 space-y-1.5 border-t border-[#E2E8F0] pt-3 text-xs"
        />
      )}
    </article>
  );
}
