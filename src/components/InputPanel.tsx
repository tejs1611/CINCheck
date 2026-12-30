"use client";

import { useEffect, useRef, useState } from "react";
import {
  AlertCircle,
  CheckCircle,
  Download,
  FileSpreadsheet,
  LoaderCircle,
  Sparkles,
  Trash2,
  Upload,
} from "lucide-react";
import { MAX_BATCH_SIZE } from "@/lib/batch";
import { shouldConfirmSampleLoad } from "@/lib/input-ui";
import type { SkippedInput } from "@/lib/types";
import { TruncatedText } from "./TruncatedText";

interface InputPanelProps {
  text: string;
  onTextChange: (value: string) => void;
  lineCount: number;
  characterCount: number;
  errorMessage: string | null;
  columnUsed: string | null;
  skipped: SkippedInput[];
  undoAvailable: boolean;
  onValidate: () => void;
  onCsvFile: (file: File) => void;
  onLoadSample: () => void;
  onDownloadTemplate: () => void;
  onClear: () => void;
  onUndo: () => void;
  isLoadingSample?: boolean;
  isParsingCsv?: boolean;
  isValidating?: boolean;
}

export function InputPanel({
  text,
  onTextChange,
  lineCount,
  characterCount,
  errorMessage,
  columnUsed,
  skipped,
  undoAvailable,
  onValidate,
  onCsvFile,
  onLoadSample,
  onDownloadTemplate,
  onClear,
  onUndo,
  isLoadingSample = false,
  isParsingCsv = false,
  isValidating = false,
}: InputPanelProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const [confirmSampleLoad, setConfirmSampleLoad] = useState(false);
  const isOverLimit = lineCount > MAX_BATCH_SIZE;

  useEffect(() => {
    if (errorMessage && text.trim().length === 0) {
      textareaRef.current?.focus();
    }
  }, [errorMessage, text]);

  const handleValidate = () => {
    if (!text.trim()) textareaRef.current?.focus();
    onValidate();
  };

  const handleSampleLoad = () => {
    if (shouldConfirmSampleLoad(text)) {
      setConfirmSampleLoad(true);
    } else {
      onLoadSample();
    }
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if ((event.ctrlKey || event.metaKey) && event.key === "Enter") {
      event.preventDefault();
      handleValidate();
    }
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setConfirmSampleLoad(false);
      onCsvFile(file);
    }
    // Reset input so re-uploading the same file triggers onChange
    event.target.value = "";
  };

  return (
    <section
      aria-label="Identifier input"
      className="rounded-2xl border border-[#E2E8F0] bg-white p-4 shadow-sm sm:p-6"
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h2 className="text-lg font-semibold tracking-tight text-[#102A43]">
            Enter Company Identifiers
          </h2>
          <label htmlFor="identifiers-input" className="sr-only">
            Enter Company Identifiers
          </label>
          <p id="input-help" className="mt-1 text-sm text-slate-600">
            Paste CIN or LLPIN values, one per line.
          </p>
        </div>
        <div
          className={`flex flex-wrap gap-x-3 gap-y-1 text-xs font-medium ${
            isOverLimit ? "text-[#DC2626]" : "text-slate-600"
          }`}
          aria-live="polite"
        >
          <span>
            {isOverLimit
              ? `${lineCount.toLocaleString()} identifiers; remove ${(lineCount - MAX_BATCH_SIZE).toLocaleString()} to continue`
              : `${lineCount.toLocaleString()} / ${MAX_BATCH_SIZE.toLocaleString()} identifiers`}
          </span>
          <span>{characterCount.toLocaleString()} characters</span>
        </div>
      </div>

      <textarea
        ref={textareaRef}
        id="identifiers-input"
        rows={4}
        disabled={isValidating}
        value={text}
        onChange={(e) => {
          setConfirmSampleLoad(false);
          onTextChange(e.target.value);
        }}
        onKeyDown={handleKeyDown}
        aria-invalid={Boolean(errorMessage)}
        aria-describedby={
          errorMessage ? "input-help input-error" : "input-help"
        }
        placeholder="Paste CIN or LLPIN values (one per line)"
        spellCheck={false}
        autoComplete="off"
        className="mt-3 min-h-32 w-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-4 py-3 font-mono text-base text-[#102A43] placeholder:text-slate-400 focus:border-[#0F766E] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0F766E]/20 disabled:cursor-wait disabled:opacity-70 sm:min-h-40"
      />

      {errorMessage && (
        <div
          id="input-error"
          role="alert"
          className="mt-3 flex items-start gap-2 rounded-lg border border-red-200 bg-red-50 px-3 py-2.5 text-sm text-[#DC2626]"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{errorMessage}</span>
        </div>
      )}

      {columnUsed && (
        <p
          role="status"
          className="mt-3 text-xs font-medium text-slate-600"
        >
          Using {columnUsed} for identifiers.
        </p>
      )}

      {skipped.length > 0 && (
        <div
          role="status"
          className="mt-3 rounded-lg border border-amber-200 bg-amber-50 px-3 py-2.5 text-sm text-amber-900"
        >
          <p className="font-medium">
            Skipped {skipped.length.toLocaleString()} non-identifier value
            {skipped.length === 1 ? "" : "s"}:
          </p>
          <ul className="mt-1 list-inside list-disc wrap-break-word text-xs">
            {skipped.map((item, index) => (
              <li key={`${item.lineNumber}-${item.columnNumber}-${index}`}>
                Line {item.lineNumber}, column {item.columnNumber}:{" "}
                <TruncatedText value={item.value} />
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="mt-4 space-y-2.5">
        <button
          type="button"
          onClick={handleValidate}
          disabled={isValidating}
          className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-[#0F766E] px-5 text-base font-semibold text-white transition-colors duration-150 hover:bg-[#0D655E] disabled:cursor-wait disabled:opacity-75 sm:w-auto focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E] focus-visible:ring-offset-2"
        >
          {isValidating ? (
            <LoaderCircle
              className="h-4 w-4 motion-safe:animate-spin"
              aria-hidden="true"
            />
          ) : (
            <CheckCircle className="h-4 w-4" aria-hidden="true" />
          )}
          <span>{isValidating ? "Checking formats..." : "Check Formats"}</span>
        </button>

        <input
          ref={fileInputRef}
          type="file"
          accept=".csv,text/csv"
          onChange={handleFileChange}
          className="sr-only"
          aria-label="Upload CSV file"
        />
        <div className="grid grid-cols-2 gap-2 sm:flex">
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            disabled={isParsingCsv || isValidating}
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-[#E2E8F0] bg-white px-3 text-sm font-medium text-[#102A43] transition-colors duration-150 hover:bg-slate-50 disabled:opacity-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E]"
          >
            <Upload className="h-4 w-4" aria-hidden="true" />
            <span>{isParsingCsv ? "Reading CSV..." : "Upload CSV"}</span>
          </button>

          <button
            type="button"
            onClick={handleSampleLoad}
            disabled={isLoadingSample || isValidating}
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-[#E2E8F0] bg-white px-3 text-sm font-medium text-[#102A43] transition-colors duration-150 hover:bg-slate-50 disabled:opacity-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E]"
          >
            <Sparkles className="h-4 w-4 text-[#0F766E]" aria-hidden="true" />
            <span>{isLoadingSample ? "Loading..." : "Load Sample"}</span>
          </button>
        </div>

        <div className="flex items-center justify-between">
          <button
            type="button"
            onClick={onDownloadTemplate}
            disabled={isValidating}
            className="inline-flex min-h-11 items-center gap-1.5 px-2 text-sm font-medium text-[#0F766E] underline transition-colors duration-150 hover:text-[#0D655E] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E]"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            <span>Download Template</span>
          </button>

          <button
            type="button"
            disabled={isValidating}
            onClick={() => {
              setConfirmSampleLoad(false);
              onClear();
            }}
            className="inline-flex min-h-11 items-center gap-1.5 px-2 text-sm font-medium text-slate-600 underline transition-colors duration-150 hover:text-[#102A43] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E]"
          >
            <Trash2 className="h-4 w-4" aria-hidden="true" />
            <span>Clear All</span>
          </button>
        </div>
      </div>

      {confirmSampleLoad && (
        <div
          role="group"
          aria-label="Confirm replacing input with sample data"
          className="mt-3 flex flex-wrap items-center gap-2 rounded-lg border border-amber-200 bg-amber-50 px-3 py-2.5 text-sm text-amber-900"
        >
          <span className="mr-auto">
            Loading the sample will replace your input and results.
          </span>
          <button
            type="button"
            onClick={() => {
              setConfirmSampleLoad(false);
              onLoadSample();
            }}
            className="inline-flex min-h-11 items-center rounded border border-amber-300 bg-white px-3 text-sm font-semibold transition-colors duration-150 hover:bg-amber-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E]"
          >
            Replace with sample
          </button>
          <button
            type="button"
            onClick={() => setConfirmSampleLoad(false)}
            className="inline-flex min-h-11 items-center rounded px-3 text-sm font-medium underline focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E]"
          >
            Cancel
          </button>
        </div>
      )}

      {undoAvailable && (
        <p
          role="status"
          className="mt-3 text-xs font-medium text-slate-600"
        >
          Input and results cleared.{" "}
          <button
            type="button"
            onClick={onUndo}
            className="inline-flex min-h-11 items-center px-2 text-sm text-[#0F766E] underline"
          >
            Undo
          </button>
        </p>
      )}

      <p className="mt-3 flex items-center gap-1.5 text-xs text-slate-500">
        <FileSpreadsheet className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        <span>
          CSV files up to 1 MB are supported (with or without a CIN, LLPIN, or
          identifier header). Tip: press Ctrl+Enter (Cmd+Enter on Mac) to
          validate.
        </span>
      </p>
    </section>
  );
}
