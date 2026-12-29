import {
  AlertTriangle,
  CheckCircle2,
  Copy,
  Info,
  Lightbulb,
  XCircle,
} from "lucide-react";
import type { BatchResultRow } from "@/lib/types";
import { CopyIdButton } from "./ResultsTable";

interface ResultCardProps {
  row: BatchResultRow;
}

export function ResultCard({ row }: ResultCardProps) {
  const isValid = row.status === "valid";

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
          <div className="mt-1.5 flex items-start gap-1">
            <p className="break-all font-mono text-sm font-semibold text-[#102A43]">
              {row.normalised}
            </p>
            <CopyIdButton value={row.normalised} />
          </div>
          {row.wasNormalised && (
            <p className="mt-0.5 break-all text-xs text-slate-500">
              Normalised from <span className="font-mono">{row.raw}</span>
            </p>
          )}
        </div>

        <span
          className={`inline-flex shrink-0 items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold ${
            isValid
              ? "bg-emerald-50 text-[#15803D]"
              : "bg-red-50 text-[#DC2626]"
          }`}
        >
          {isValid ? (
            <CheckCircle2 className="h-3.5 w-3.5 text-[#16A34A]" aria-hidden="true" />
          ) : (
            <XCircle className="h-3.5 w-3.5 text-[#DC2626]" aria-hidden="true" />
          )}
          <span>{isValid ? "Valid" : "Invalid"}</span>
        </span>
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
        <div className="mt-3 space-y-1.5 border-t border-[#E2E8F0] pt-3 text-xs">
          {row.errors.map((err, idx) => (
            <p key={idx} className="flex items-start gap-1.5 text-[#DC2626]">
              <XCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{err}</span>
            </p>
          ))}
          {row.warnings.map((warn, idx) => (
            <p key={idx} className="flex items-start gap-1.5 text-amber-800">
              <AlertTriangle
                className="mt-0.5 h-3.5 w-3.5 shrink-0"
                aria-hidden="true"
              />
              <span>{warn}</span>
            </p>
          ))}
          {row.suggestions.map((sug, idx) => (
            <p key={idx} className="flex items-start gap-1.5 text-[#0F766E]">
              <Lightbulb
                className="mt-0.5 h-3.5 w-3.5 shrink-0"
                aria-hidden="true"
              />
              <span>{sug}</span>
            </p>
          ))}
          {row.infoNote && (
            <p className="flex items-start gap-1.5 text-slate-600">
              <Info className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{row.infoNote}</span>
            </p>
          )}
        </div>
      )}
    </article>
  );
}
