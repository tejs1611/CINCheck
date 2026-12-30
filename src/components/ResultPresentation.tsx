import {
  AlertTriangle,
  CheckCircle2,
  Copy,
  Info,
  Lightbulb,
  XCircle,
} from "lucide-react";
import type { BatchResultRow, ValidationStatus } from "@/lib/types";
import { TruncatedText } from "./TruncatedText";

type ResultIssueKind =
  | "error"
  | "warning"
  | "suggestion"
  | "info"
  | "duplicate";
type ResultIssueView = "table" | "card" | "details";

interface ResultIssue {
  kind: ResultIssueKind;
  value: string;
}

interface ResultIssuesProps {
  row: BatchResultRow;
  view: ResultIssueView;
  includeDuplicate?: boolean;
  className?: string;
  ariaLabel?: string;
  showEmptyMessage?: boolean;
}

function getIssues(
  row: BatchResultRow,
  view: ResultIssueView,
  includeDuplicate: boolean
): { issues: ResultIssue[]; remainingErrors: number } {
  const errorLimit = view === "table" ? 2 : row.errors.length;
  const warningLimit = view === "table" ? 1 : row.warnings.length;
  const suggestionLimit = view === "table" ? 1 : row.suggestions.length;
  const issues: ResultIssue[] = [
    ...row.errors.slice(0, errorLimit).map((value) => ({ kind: "error" as const, value })),
    ...row.warnings
      .slice(0, warningLimit)
      .map((value) => ({ kind: "warning" as const, value })),
    ...row.suggestions
      .slice(0, suggestionLimit)
      .map((value) => ({ kind: "suggestion" as const, value })),
  ];

  if (row.infoNote) {
    issues.push({ kind: "info", value: row.infoNote });
  }
  if (includeDuplicate && row.duplicateNote) {
    const duplicateIssue = { kind: "duplicate" as const, value: row.duplicateNote };
    if (view === "details") {
      issues.unshift(duplicateIssue);
    } else {
      issues.push(duplicateIssue);
    }
  }

  return {
    issues,
    remainingErrors: Math.max(0, row.errors.length - errorLimit),
  };
}

function getIssuePresentation(kind: ResultIssueKind) {
  switch (kind) {
    case "error":
      return { Icon: XCircle, className: "text-red-700" };
    case "warning":
      return { Icon: AlertTriangle, className: "text-amber-800" };
    case "suggestion":
      return { Icon: Lightbulb, className: "text-[#0F766E]" };
    case "info":
      return { Icon: Info, className: "text-slate-600" };
    case "duplicate":
      return { Icon: Copy, className: "text-amber-800" };
  }
}

export function ResultStatus({
  status,
  view,
}: {
  status: ValidationStatus;
  view: "table" | "card";
}) {
  const isValid = status === "valid";
  const Icon = isValid ? CheckCircle2 : XCircle;
  const colorClass = isValid
    ? "bg-emerald-50 text-[#15803D]"
    : view === "table"
      ? "bg-red-50 text-[#B91C1C]"
      : "bg-red-50 text-[#DC2626]";

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full font-semibold ${
        view === "table"
          ? `min-h-11 px-3 text-sm ${colorClass}`
          : `shrink-0 px-2.5 py-1 text-xs ${colorClass}`
      }`}
    >
      <Icon
        className={`h-4 w-4 ${
          isValid
            ? view === "table"
              ? ""
              : "text-[#16A34A]"
            : view === "table"
              ? ""
              : "text-[#DC2626]"
        }`}
        aria-hidden="true"
      />
      {isValid ? "Valid" : "Invalid"}
    </span>
  );
}

export function ResultIssues({
  row,
  view,
  includeDuplicate = true,
  className,
  ariaLabel,
  showEmptyMessage = false,
}: ResultIssuesProps) {
  const { issues, remainingErrors } = getIssues(row, view, includeDuplicate);
  if (issues.length === 0 && !showEmptyMessage) return null;

  const defaultClassName =
    view === "table"
      ? "space-y-1.5"
      : view === "card"
        ? "space-y-1.5"
        : "space-y-2";

  return (
    <div className={className ?? defaultClassName} aria-label={ariaLabel}>
      {issues.map((issue, index) => {
        const { Icon: IssueIcon, className: colorClass } =
          getIssuePresentation(issue.kind);
        const messageColor =
          view === "card" && issue.kind === "error"
            ? "text-[#DC2626]"
            : colorClass;
        const Icon =
          view === "table" && issue.kind === "duplicate" ? null : IssueIcon;
        const iconClass =
          view === "card"
            ? "mt-0.5 h-3.5 w-3.5 shrink-0"
            : "mt-0.5 h-4 w-4 shrink-0";
        const gapClass = view === "details" ? "gap-2" : "gap-1.5";
        const textClass =
          issue.kind === "duplicate" && view !== "details"
            ? "text-xs font-medium"
            : view === "card"
              ? "text-xs"
              : "text-sm";

        return (
          <p
            key={`${issue.kind}-${index}`}
            className={`flex items-start ${gapClass} ${textClass} ${messageColor}`}
          >
            {Icon && <Icon className={iconClass} aria-hidden="true" />}
            <TruncatedText value={issue.value} />
          </p>
        );
      })}
      {remainingErrors > 0 && (
        <p className="text-xs font-medium text-red-700">
          +{remainingErrors} more error{remainingErrors === 1 ? "" : "s"} in
          details
        </p>
      )}
      {issues.length === 0 && showEmptyMessage && (
        <span className="text-sm text-slate-500">No errors</span>
      )}
    </div>
  );
}
