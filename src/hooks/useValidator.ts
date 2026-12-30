"use client";

import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import type { Dispatch, SetStateAction } from "react";
import {
  extractIdentifierItemsFromText,
  validateBatchItems,
  validateTextBatch,
} from "@/lib/batch";
import {
  exportResultsToCsv,
  getCsvTemplate,
  parseCsvText,
  validateCsvFileMeta,
} from "@/lib/csv";
import {
  filterBatchResults,
  sortBatchResults,
  type BatchSortKey,
} from "@/lib/results";
import type {
  BatchResultRow,
  BatchSummary,
  EntityType,
  SkippedInput,
  ValidationStatus,
} from "@/lib/types";
import type { ToastMessage } from "@/components/Toast";

export const PAGE_SIZE = 50;

type StatusFilter = ValidationStatus | "all";
type TypeFilter = EntityType | "all";
type SummaryCardFilter = "all" | "valid" | "invalid";

interface BatchData {
  summary: BatchSummary;
  results: BatchResultRow[];
}

interface InputFeedback {
  columnUsed: string | null;
  skipped: SkippedInput[];
}

interface UndoSnapshot {
  text: string;
  errorMessage: string | null;
  batchData: BatchData | null;
  inputFeedback: InputFeedback;
  exportNotice: string | null;
  search: string;
  statusFilter: StatusFilter;
  typeFilter: TypeFilter;
  sortBy: BatchSortKey;
  showProblemsOnly: boolean;
  page: number;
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

export function useValidator() {
  const [text, setText] = useState("");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [batchData, setBatchData] = useState<BatchData | null>(null);
  const [isLoadingSample, setIsLoadingSample] = useState(false);
  const [isParsingCsv, setIsParsingCsv] = useState(false);
  const [isValidating, setIsValidating] = useState(false);
  const [exportNotice, setExportNotice] = useState<string | null>(null);
  const [toast, setToast] = useState<ToastMessage | null>(null);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("all");
  const [typeFilter, setTypeFilter] = useState<TypeFilter>("all");
  const [sortBy, setSortBy] = useState<BatchSortKey>("line");
  const [showProblemsOnly, setShowProblemsOnly] = useState(false);
  const [page, setPage] = useState(1);
  const [shouldFocusSummary, setShouldFocusSummary] = useState(false);
  const [inputFeedback, setInputFeedback] = useState<InputFeedback>({
    columnUsed: null,
    skipped: [],
  });
  const [undoSnapshot, setUndoSnapshot] = useState<UndoSnapshot | null>(null);
  const summaryRef = useRef<HTMLParagraphElement>(null);

  const lineCount = useMemo(
    () => extractIdentifierItemsFromText(text).length,
    [text]
  );
  const characterCount = [...text].length;
  const dismissToast = useCallback(() => setToast(null), []);

  const resetResultFilters = () => {
    setSearch("");
    setStatusFilter("all");
    setTypeFilter("all");
    setSortBy("line");
    setShowProblemsOnly(false);
    setPage(1);
  };

  const handleValidate = async () => {
    if (isValidating) return;

    const textToValidate = text;
    setIsValidating(true);
    await new Promise<void>((resolve) => {
      window.requestAnimationFrame(() => resolve());
    });

    try {
      const result = validateTextBatch(textToValidate);
      setInputFeedback({
        columnUsed: result.columnUsed ?? null,
        skipped: result.skipped ?? [],
      });
      if (!result.ok) {
        setBatchData(null);
        setExportNotice(null);
        setErrorMessage(result.error);
        return;
      }

      setErrorMessage(null);
      setExportNotice(null);
      setUndoSnapshot(null);
      setBatchData({ summary: result.summary, results: result.results });
      resetResultFilters();
      setShouldFocusSummary(true);
      setToast({ type: "success", message: "Format check complete." });
    } finally {
      setIsValidating(false);
    }
  };

  useEffect(() => {
    if (!shouldFocusSummary || !batchData) return;

    const summary = summaryRef.current;
    if (summary) {
      summary.focus();
      summary.scrollIntoView({
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
          ? "auto"
          : "smooth",
        block: "start",
      });
    }
    setShouldFocusSummary(false);
  }, [batchData, shouldFocusSummary]);

  useEffect(() => {
    if (errorMessage) {
      setToast({ type: "error", message: `Action failed: ${errorMessage}` });
    }
  }, [errorMessage]);

  useEffect(() => {
    if (exportNotice) {
      setToast({ type: "success", message: exportNotice });
    }
  }, [exportNotice]);

  const resetForCsvImport = () => {
    setUndoSnapshot(null);
    setBatchData(null);
    setErrorMessage(null);
    setExportNotice(null);
    setInputFeedback({ columnUsed: null, skipped: [] });
  };

  const importCsv = async (
    readCsv: () => Promise<string>,
    source: "CSV" | "Sample",
    setLoading: Dispatch<SetStateAction<boolean>>,
    readError: string
  ) => {
    setLoading(true);
    try {
      const csvText = await readCsv();
      const parsed = parseCsvText(csvText);
      setInputFeedback({
        columnUsed: parsed.columnUsed ?? null,
        skipped: parsed.skipped,
      });
      if (!parsed.ok) {
        setErrorMessage(parsed.error);
        return;
      }

      const result = validateBatchItems(parsed.items);
      if (!result.ok) {
        setErrorMessage(result.error);
        return;
      }

      setText(parsed.items.map((item) => item.value).join("\n"));
      setErrorMessage(null);
      setBatchData({ summary: result.summary, results: result.results });
      resetResultFilters();
      setToast({
        type: "success",
        message: `${source} loaded. ${result.summary.total.toLocaleString()} identifiers checked.`,
      });
    } catch {
      setErrorMessage(readError);
    } finally {
      setLoading(false);
    }
  };

  const handleCsvFile = async (file: File) => {
    resetForCsvImport();
    const metaCheck = validateCsvFileMeta(file);
    if (!metaCheck.ok) {
      setErrorMessage(metaCheck.error);
      return;
    }

    await importCsv(
      () => file.text(),
      "CSV",
      setIsParsingCsv,
      "We couldn't read this CSV file. Check that it is a valid CSV and try uploading it again."
    );
  };

  const handleLoadSample = async () => {
    resetForCsvImport();
    await importCsv(
      async () => {
        const response = await fetch("/sample.csv");
        if (!response.ok) {
          throw new Error("Failed to fetch sample");
        }
        return response.text();
      },
      "Sample",
      setIsLoadingSample,
      "We couldn't load the sample data. Check your connection and try again."
    );
  };

  const handleDownloadTemplate = () => {
    triggerCsvDownload("cincheck-template.csv", getCsvTemplate());
    setExportNotice(
      "Downloaded cincheck-template.csv. Its CIN and LLPIN rows are examples; replace them with your own values."
    );
  };

  const handleClear = () => {
    if (!undoSnapshot) {
      setUndoSnapshot({
        text,
        errorMessage,
        batchData,
        inputFeedback,
        exportNotice,
        search,
        statusFilter,
        typeFilter,
        sortBy,
        showProblemsOnly,
        page,
      });
    }
    setText("");
    setErrorMessage(null);
    setBatchData(null);
    setInputFeedback({ columnUsed: null, skipped: [] });
    setExportNotice(null);
    resetResultFilters();
    setToast({ type: "success", message: "Input and results cleared." });
  };

  const handleUndo = () => {
    if (!undoSnapshot) return;

    setText(undoSnapshot.text);
    setErrorMessage(undoSnapshot.errorMessage);
    setBatchData(undoSnapshot.batchData);
    setInputFeedback(undoSnapshot.inputFeedback);
    setExportNotice(undoSnapshot.exportNotice);
    setSearch(undoSnapshot.search);
    setStatusFilter(undoSnapshot.statusFilter);
    setTypeFilter(undoSnapshot.typeFilter);
    setSortBy(undoSnapshot.sortBy);
    setShowProblemsOnly(undoSnapshot.showProblemsOnly);
    setPage(undoSnapshot.page);
    setUndoSnapshot(null);
    setToast({ type: "success", message: "Previous input and results restored." });
  };

  const handleTextChange = (value: string) => {
    setText(value);
    setBatchData(null);
    setErrorMessage(null);
    setInputFeedback({ columnUsed: null, skipped: [] });
    setExportNotice(null);
    setToast(null);
    setUndoSnapshot(null);
    resetResultFilters();
  };

  const filteredResults = useMemo(() => {
    if (!batchData) return [];
    return filterBatchResults(batchData.results, {
      search,
      statusFilter,
      typeFilter,
      showProblemsOnly,
    });
  }, [batchData, search, statusFilter, typeFilter, showProblemsOnly]);
  const sortedResults = useMemo(
    () => sortBatchResults(filteredResults, sortBy),
    [filteredResults, sortBy]
  );
  const identifierCounts = useMemo(
    () => ({
      cin:
        batchData?.results.filter((row) => row.entityType === "CIN").length ??
        0,
      llpin:
        batchData?.results.filter((row) => row.entityType === "LLPIN").length ??
        0,
    }),
    [batchData]
  );
  const totalPages = Math.max(1, Math.ceil(sortedResults.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const paginatedRows = useMemo(() => {
    const start = (safePage - 1) * PAGE_SIZE;
    return sortedResults.slice(start, start + PAGE_SIZE);
  }, [sortedResults, safePage]);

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

  const handleShowProblemsOnlyChange = (value: boolean) => {
    setShowProblemsOnly(value);
    setPage(1);
  };

  const handleSortByChange = (value: BatchSortKey) => {
    setSortBy(value);
    setPage(1);
  };

  const handleSummaryCardFilter = (filter: SummaryCardFilter) => {
    setStatusFilter(filter);
    setSearch("");
    setTypeFilter("all");
    setShowProblemsOnly(false);
    setPage(1);
  };

  const handleResetFilters = () => {
    setSearch("");
    setStatusFilter("all");
    setTypeFilter("all");
    setShowProblemsOnly(false);
    setPage(1);
  };

  const handleExportAll = () => {
    if (!batchData) return;
    triggerCsvDownload(
      "cincheck-results-all.csv",
      exportResultsToCsv(batchData.results)
    );
    setExportNotice(
      `Exported ${batchData.results.length.toLocaleString()} rows to cincheck-results-all.csv`
    );
  };

  const handleExportFiltered = () => {
    triggerCsvDownload(
      "cincheck-results-filtered.csv",
      exportResultsToCsv(filteredResults)
    );
    setExportNotice(
      `Exported ${filteredResults.length.toLocaleString()} rows to cincheck-results-filtered.csv`
    );
  };

  const handlePreviousPage = () => {
    setPage((currentPage) => Math.max(1, currentPage - 1));
  };

  const handleNextPage = () => {
    setPage((currentPage) => Math.min(totalPages, currentPage + 1));
  };

  return {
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
    page,
    shouldFocusSummary,
    summaryRef,
    inputFeedback,
    undoAvailable: undoSnapshot !== null,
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
  };
}
