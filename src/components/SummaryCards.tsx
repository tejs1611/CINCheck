import { CheckCircle2, FileText, XCircle } from "lucide-react";
import type { BatchSummary } from "@/lib/types";

export type SummaryCardFilter = "all" | "valid" | "invalid";

interface SummaryCardsProps {
  summary: BatchSummary;
  selectedFilter: SummaryCardFilter;
  onSelectFilter: (filter: SummaryCardFilter) => void;
}

export function SummaryCards({
  summary,
  selectedFilter,
  onSelectFilter,
}: SummaryCardsProps) {
  const cards = [
    {
      label: "Total Identifiers",
      sublabel: "Records processed",
      value: summary.total,
      icon: FileText,
      accent: "text-[#102A43]",
      iconBg: "bg-slate-50",
      filter: "all" as const,
    },
    {
      label: "Valid Formats",
      sublabel: "Passed format checks",
      value: summary.valid,
      icon: CheckCircle2,
      accent: "text-[#15803D]",
      iconBg: "bg-emerald-50",
      filter: "valid" as const,
    },
    {
      label: "Invalid Formats",
      sublabel: "Need review",
      value: summary.invalid,
      icon: XCircle,
      accent: "text-[#DC2626]",
      iconBg: "bg-red-50",
      filter: "invalid" as const,
    },
  ];

  return (
    <section
      aria-label="Validation summary"
      className="grid grid-cols-1 gap-3 sm:grid-cols-3"
    >
      {cards.map((card) => {
        const Icon = card.icon;
        return (
          <button
            type="button"
            key={card.label}
            aria-pressed={selectedFilter === card.filter}
            onClick={() => onSelectFilter(card.filter)}
            className={`group rounded-xl border bg-white p-4 text-left shadow-xs transition-all duration-150 hover:-translate-y-0.5 hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E] ${
              selectedFilter === card.filter
                ? "border-[#0F766E] ring-2 ring-[#0F766E]/15"
                : "border-[#E2E8F0]"
            }`}
          >
            <div className="flex items-center justify-between gap-2">
              <span className="text-sm font-semibold text-slate-600">
                {card.label}
              </span>
              <span className={`rounded-xl p-2 ${card.iconBg}`}>
                <Icon className={`h-4 w-4 ${card.accent}`} aria-hidden="true" />
              </span>
            </div>
            <p className={`mt-2 text-3xl font-bold tracking-tight ${card.accent}`}>
              {card.value.toLocaleString()}
            </p>
            <p className="mt-1 text-xs text-slate-500">{card.sublabel}</p>
          </button>
        );
      })}
    </section>
  );
}
