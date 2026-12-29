"use client";

import { useRef } from "react";
import {
  AlertCircle,
  CheckCircle,
  Download,
  FileSpreadsheet,
  Sparkles,
  Trash2,
  Upload,
} from "lucide-react";
import { MAX_BATCH_SIZE } from "@/lib/batch";

interface InputPanelProps {
  text: string;
  onTextChange: (value: string) => void;
  lineCount: number;
  errorMessage: string | null;
  onValidate: () => void;
  onCsvFile: (file: File) => void;
  onLoadSample: () => void;
  onDownloadTemplate: () => void;
  onClear: () => void;
  isLoadingSample?: boolean;
  isParsingCsv?: boolean;
}

export function InputPanel({
  text,
  onTextChange,
  lineCount,
  errorMessage,
  onValidate,
  onCsvFile,
  onLoadSample,
  onDownloadTemplate,
  onClear,
  isLoadingSample = false,
  isParsingCsv = false,
}: InputPanelProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const isOverLimit = lineCount > MAX_BATCH_SIZE;

  const handleKeyDown = (event: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if ((event.ctrlKey || event.metaKey) && event.key === "Enter") {
      event.preventDefault();
      onValidate();
    }
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      onCsvFile(file);
    }
    // Reset input so re-uploading the same file triggers onChange
    event.target.value = "";
  };

  return (
    <section
      aria-label="Identifier input"
      className="rounded-xl border border-[#E2E8F0] bg-white p-4 shadow-xs sm:p-6"
    >
      <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
        <label
          htmlFor="identifiers-input"
          className="text-sm font-semibold text-[#102A43]"
        >
          Paste CIN or LLPIN values (one per line)
        </label>
        <span
          className={`text-xs font-medium ${
            isOverLimit ? "text-[#DC2626]" : "text-slate-600"
          }`}
          aria-live="polite"
        >
          {lineCount.toLocaleString()} / {MAX_BATCH_SIZE.toLocaleString()}{" "}
          identifiers
        </span>
      </div>

      <textarea
        id="identifiers-input"
        rows={6}
        value={text}
        onChange={(e) => onTextChange(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder={
          "L17110MH1973PLC019786\nL85110KA1981PLC013115\nAAA-1234"
        }
        spellCheck={false}
        autoComplete="off"
        className="mt-2 w-full rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2.5 font-mono text-sm text-[#102A43] placeholder:text-slate-400 focus:border-[#0F766E] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0F766E]/20"
      />

      {errorMessage && (
        <div
          role="alert"
          className="mt-3 flex items-start gap-2 rounded-lg border border-red-200 bg-red-50 px-3 py-2.5 text-sm text-[#DC2626]"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{errorMessage}</span>
        </div>
      )}

      <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-center">
        <button
          type="button"
          onClick={onValidate}
          className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#0F766E] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#0D655E] sm:w-auto focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E] focus-visible:ring-offset-2"
        >
          <CheckCircle className="h-4 w-4" aria-hidden="true" />
          <span>Validate</span>
        </button>

        <input
          ref={fileInputRef}
          type="file"
          accept=".csv,text/csv"
          onChange={handleFileChange}
          className="sr-only"
          aria-label="Upload CSV file"
        />
        <button
          type="button"
          onClick={() => fileInputRef.current?.click()}
          disabled={isParsingCsv}
          className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-[#E2E8F0] bg-white px-4 py-2.5 text-sm font-medium text-[#102A43] hover:bg-slate-50 disabled:opacity-50 sm:w-auto focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E]"
        >
          <Upload className="h-4 w-4" aria-hidden="true" />
          <span>{isParsingCsv ? "Reading CSV..." : "Upload CSV"}</span>
        </button>

        <button
          type="button"
          onClick={onLoadSample}
          disabled={isLoadingSample}
          className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-[#E2E8F0] bg-white px-4 py-2.5 text-sm font-medium text-[#102A43] hover:bg-slate-50 disabled:opacity-50 sm:w-auto focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E]"
        >
          <Sparkles className="h-4 w-4 text-[#0F766E]" aria-hidden="true" />
          <span>{isLoadingSample ? "Loading..." : "Load sample"}</span>
        </button>

        <button
          type="button"
          onClick={onDownloadTemplate}
          className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-[#E2E8F0] bg-white px-4 py-2.5 text-sm font-medium text-[#102A43] hover:bg-slate-50 sm:w-auto focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E]"
        >
          <Download className="h-4 w-4" aria-hidden="true" />
          <span>Template CSV</span>
        </button>

        <button
          type="button"
          onClick={onClear}
          className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-[#E2E8F0] bg-white px-4 py-2.5 text-sm font-medium text-slate-600 hover:bg-slate-50 hover:text-[#102A43] sm:ml-auto sm:w-auto focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0F766E]"
        >
          <Trash2 className="h-4 w-4" aria-hidden="true" />
          <span>Clear</span>
        </button>
      </div>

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
