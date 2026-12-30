import { Download, Search } from "lucide-react";
import type { EntityType, ValidationStatus } from "@/lib/types";
import type { BatchSortKey } from "@/lib/results";

export type StatusFilter = "all" | ValidationStatus;
export type TypeFilter = "all" | EntityType;

interface FiltersProps {
  search: string;
  onSearchChange: (value: string) => void;
  statusFilter: StatusFilter;
  onStatusFilterChange: (value: StatusFilter) => void;
  typeFilter: TypeFilter;
  onTypeFilterChange: (value: TypeFilter) => void;
  sortBy: BatchSortKey;
  onSortByChange: (value: BatchSortKey) => void;
  showProblemsOnly: boolean;
  onShowProblemsOnlyChange: (value: boolean) => void;
  totalCount: number;
  filteredCount: number;
  onExportAll: () => void;
  onExportFiltered: () => void;
}

export function Filters({
  search,
  onSearchChange,
  statusFilter,
  onStatusFilterChange,
  typeFilter,
  onTypeFilterChange,
  sortBy,
  onSortByChange,
  showProblemsOnly,
  onShowProblemsOnlyChange,
  totalCount,
  filteredCount,
  onExportAll,
  onExportFiltered,
}: FiltersProps) {
  return (
    <div className="rounded-2xl border border-[#E2E8F0] bg-white p-4 shadow-sm">
      <div className="grid grid-cols-1 gap-3 md:grid-cols-12 md:items-end">
        <div className="md:col-span-5">
          <label
            htmlFor="results-search"
            className="block text-xs font-medium text-[#102A43]"
          >
            Search results
          </label>
          <div className="relative mt-1">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
              aria-hidden="true"
            />
            <input
              id="results-search"
              type="search"
              value={search}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search identifier, state, type, or error..."
              className="min-h-11 w-full rounded-lg border border-[#E2E8F0] bg-white py-2 pl-9 pr-3 text-base text-[#102A43] placeholder:text-slate-400 focus:border-[#0F766E] focus:outline-none focus:ring-2 focus:ring-[#0F766E]/20"
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 md:col-span-4">
          <div>
            <label
              htmlFor="status-filter"
              className="block text-xs font-medium text-[#102A43]"
            >
              Status
            </label>
            <select
              id="status-filter"
              value={statusFilter}
              onChange={(e) =>
                onStatusFilterChange(e.target.value as StatusFilter)
              }
              className="mt-1 min-h-11 w-full rounded-lg border border-[#E2E8F0] bg-white px-3 py-2 text-base text-[#102A43] focus:border-[#0F766E] focus:outline-none focus:ring-2 focus:ring-[#0F766E]/20"
            >
              <option value="all">All statuses</option>
              <option value="valid">Valid only</option>
              <option value="invalid">Invalid only</option>
            </select>
          </div>

          <div>
            <label
              htmlFor="type-filter"
              className="block text-xs font-medium text-[#102A43]"
            >
              Entity type
            </label>
            <select
              id="type-filter"
              value={typeFilter}
              onChange={(e) => onTypeFilterChange(e.target.value as TypeFilter)}
              className="mt-1 min-h-11 w-full rounded-lg border border-[#E2E8F0] bg-white px-3 py-2 text-base text-[#102A43] focus:border-[#0F766E] focus:outline-none focus:ring-2 focus:ring-[#0F766E]/20"
            >
              <option value="all">All types</option>
              <option value="CIN">CIN</option>
              <option value="LLPIN">LLPIN</option>
              <option value="FCRN">FCRN</option>
              <option value="Unrecognised">Unrecognised</option>
            </select>
          </div>
        </div>

        <div className="flex flex-col gap-2 sm:flex-row md:col-span-3 md:justify-end">
          <button
            type="button"
            onClick={onExportFiltered}
            disabled={filteredCount === 0}
            className="inline-flex min-h-11 w-full items-center justify-center gap-1.5 rounded-lg border border-[#E2E8F0] bg-white px-3 text-sm font-medium text-[#102A43] hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E]"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            <span>Export filtered ({filteredCount})</span>
          </button>
          <button
            type="button"
            onClick={onExportAll}
            disabled={totalCount === 0}
            className="inline-flex min-h-11 w-full items-center justify-center gap-1.5 rounded-lg border border-[#0F766E] bg-white px-3 text-sm font-medium text-[#0F766E] transition-colors duration-150 hover:bg-teal-50 disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E]"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            <span>Export Results ({totalCount})</span>
          </button>
        </div>
        <label className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-[#102A43] md:col-span-9">
          <input
            type="checkbox"
            checked={showProblemsOnly}
            onChange={(event) =>
              onShowProblemsOnlyChange(event.currentTarget.checked)
            }
            className="h-5 w-5 accent-[#0F766E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F766E]"
          />
          Show problems only
        </label>
        <div className="md:col-span-3">
          <label
            htmlFor="sort-results"
            className="block text-xs font-medium text-[#102A43]"
          >
            Sort by
          </label>
          <select
            id="sort-results"
            value={sortBy}
            onChange={(event) =>
              onSortByChange(event.currentTarget.value as BatchSortKey)
            }
            className="mt-1 min-h-11 w-full rounded-lg border border-[#E2E8F0] bg-white px-3 py-2 text-base text-[#102A43] focus:border-[#0F766E] focus:outline-none focus:ring-2 focus:ring-[#0F766E]/20"
          >
            <option value="line">Input order</option>
            <option value="identifier">Identifier</option>
            <option value="type">Type</option>
            <option value="status">Status</option>
          </select>
        </div>
      </div>
    </div>
  );
}
