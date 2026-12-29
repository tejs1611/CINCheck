import { CheckCircle2, Copy, FileText, XCircle } from "lucide-react";
import type { BatchSummary } from "@/lib/types";

interface SummaryCardsProps {
  summary: BatchSummary;
}

export function SummaryCards({ summary }: SummaryCardsProps) {
  const cards = [
    {
      label: "Total",
      sublabel: "Valid + Invalid",
      value: summary.total,
      icon: FileText,
      accent: "text-[#102A43]",
      bg: "bg-slate-50",
    },
    {
      label: "Valid",
      sublabel: "Format passed",
      value: summary.valid,
      icon: CheckCircle2,
      accent: "text-[#15803D]",
      bg: "bg-emerald-50",
    },
    {
      label: "Invalid",
      sublabel: "Needs review",
      value: summary.invalid,
      icon: XCircle,
      accent: "text-[#DC2626]",
      bg: "bg-red-50",
    },
    {
      label: "Duplicate",
      sublabel: "Repeated lines",
      value: summary.duplicate,
      icon: Copy,
      accent: "text-amber-700",
      bg: "bg-amber-50",
    },
  ];

  return (
    <section
      aria-label="Validation summary"
      className="grid grid-cols-2 gap-3 md:grid-cols-4"
    >
      {cards.map((card) => {
        const Icon = card.icon;
        return (
          <div
            key={card.label}
            className="rounded-xl border border-[#E2E8F0] bg-white p-4 shadow-xs"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-semibold uppercase tracking-wide text-slate-600">
                {card.label}
              </span>
              <span className={`rounded-lg p-1.5 ${card.bg}`}>
                <Icon className={`h-4 w-4 ${card.accent}`} aria-hidden="true" />
              </span>
            </div>
            <p className={`mt-2 text-2xl font-bold ${card.accent}`}>
              {card.value.toLocaleString()}
            </p>
            <p className="mt-0.5 text-xs text-slate-500">{card.sublabel}</p>
          </div>
        );
      })}
    </section>
  );
}
