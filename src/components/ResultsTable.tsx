"use client";

import { useState } from "react";
import {
  AlertTriangle,
  Check,
  CheckCircle2,
  Copy,
  Info,
  Lightbulb,
  XCircle,
} from "lucide-react";
import type { BatchResultRow } from "@/lib/types";

export function CopyIdButton({ value }: { value: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      // Clipboard API unavailable in non-secure contexts
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-label={copied ? `Copied ${value}` : `Copy ${value}`}
      title={copied ? "Copied" : "Copy normalised identifier"}
      className="inline-flex shrink-0 items-center rounded p-1 text-slate-400 hover:bg-slate-100 hover:text-[#102A43] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E]"
    >
      {copied ? (
        <Check className="h-3.5 w-3.5 text-[#16A34A]" aria-hidden="true" />
      ) : (
        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
      )}
    </button>
  );
}

interface ResultsTableProps {
  rows: BatchResultRow[];
}

export function ResultsTable({ rows }: ResultsTableProps) {
  return (
    <div className="overflow-x-auto rounded-xl border border-[#E2E8F0] bg-white shadow-xs">
      <table className="w-full border-collapse text-left text-sm">
        <thead className="border-b border-[#E2E8F0] bg-slate-50 text-xs font-semibold uppercase tracking-wide text-slate-600">
          <tr>
            <th scope="col" className="px-4 py-3">
              Line
            </th>
            <th scope="col" className="px-4 py-3">
              Identifier
            </th>
            <th scope="col" className="px-4 py-3">
              Type
            </th>
            <th scope="col" className="px-4 py-3">
              Status
            </th>
            <th scope="col" className="px-4 py-3">
              Listing
            </th>
            <th scope="col" className="px-4 py-3">
              State / Registrar
            </th>
            <th scope="col" className="px-4 py-3">
              Year
            </th>
            <th scope="col" className="px-4 py-3">
              Company Type
            </th>
            <th scope="col" className="px-4 py-3">
              Errors &amp; Warnings
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-[#E2E8F0]">
          {rows.map((row) => {
            const isValid = row.status === "valid";
            return (
              <tr
                key={`${row.lineNumber}-${row.raw}`}
                className="align-top hover:bg-slate-50/60"
              >
                <td className="whitespace-nowrap px-4 py-3 text-xs font-medium text-slate-500">
                  {row.lineNumber}
                </td>
                <td className="max-w-[230px] px-4 py-3">
                  <div className="flex items-start gap-1">
                    <span className="break-all font-mono text-xs font-semibold text-[#102A43]">
                      {row.normalised}
                    </span>
                    <CopyIdButton value={row.normalised} />
                  </div>
                  {row.wasNormalised && (
                    <div className="mt-0.5 break-all text-xs text-slate-500">
                      Normalised from{" "}
                      <span className="font-mono">{row.raw}</span>
                    </div>
                  )}
                  {row.duplicateNote && (
                    <span className="mt-1 inline-flex items-center gap-1 rounded bg-amber-50 px-2 py-0.5 text-xs font-medium text-amber-800">
                      <Copy className="h-3 w-3" aria-hidden="true" />
                      {row.duplicateNote}
                    </span>
                  )}
                </td>
                <td className="whitespace-nowrap px-4 py-3 text-xs font-medium text-[#102A43]">
                  {row.entityType}
                </td>
                <td className="whitespace-nowrap px-4 py-3">
                  <span
                    className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                      isValid
                        ? "bg-emerald-50 text-[#15803D]"
                        : "bg-red-50 text-[#DC2626]"
                    }`}
                  >
                    {isValid ? (
                      <CheckCircle2
                        className="h-3.5 w-3.5 text-[#16A34A]"
                        aria-hidden="true"
                      />
                    ) : (
                      <XCircle
                        className="h-3.5 w-3.5 text-[#DC2626]"
                        aria-hidden="true"
                      />
                    )}
                    <span>{isValid ? "Valid" : "Invalid"}</span>
                  </span>
                </td>
                <td className="whitespace-nowrap px-4 py-3 text-xs text-[#102A43]">
                  {row.listing}
                </td>
                <td className="px-4 py-3 text-xs text-[#102A43]">
                  {row.state}
                </td>
                <td className="whitespace-nowrap px-4 py-3 text-xs text-[#102A43]">
                  {row.year}
                </td>
                <td className="px-4 py-3 text-xs text-[#102A43]">
                  {row.companyType}
                </td>
                <td className="min-w-[220px] px-4 py-3 text-xs">
                  {row.errors.length === 0 &&
                  row.warnings.length === 0 &&
                  row.suggestions.length === 0 &&
                  !row.infoNote ? (
                    <span className="text-slate-400">—</span>
                  ) : (
                    <div className="space-y-1">
                      {row.errors.map((err, idx) => (
                        <p
                          key={idx}
                          className="flex items-start gap-1.5 text-[#DC2626]"
                        >
                          <XCircle
                            className="mt-0.5 h-3.5 w-3.5 shrink-0"
                            aria-hidden="true"
                          />
                          <span>{err}</span>
                        </p>
                      ))}
                      {row.warnings.map((warn, idx) => (
                        <p
                          key={idx}
                          className="flex items-start gap-1.5 text-amber-800"
                        >
                          <AlertTriangle
                            className="mt-0.5 h-3.5 w-3.5 shrink-0"
                            aria-hidden="true"
                          />
                          <span>{warn}</span>
                        </p>
                      ))}
                      {row.suggestions.map((sug, idx) => (
                        <p
                          key={idx}
                          className="flex items-start gap-1.5 text-[#0F766E]"
                        >
                          <Lightbulb
                            className="mt-0.5 h-3.5 w-3.5 shrink-0"
                            aria-hidden="true"
                          />
                          <span>{sug}</span>
                        </p>
                      ))}
                      {row.infoNote && (
                        <p className="flex items-start gap-1.5 text-slate-600">
                          <Info
                            className="mt-0.5 h-3.5 w-3.5 shrink-0"
                            aria-hidden="true"
                          />
                          <span>{row.infoNote}</span>
                        </p>
                      )}
                    </div>
                  )}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
