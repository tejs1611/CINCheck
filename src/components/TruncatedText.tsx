"use client";

import { useState } from "react";
import { truncateForDisplay } from "@/lib/input-ui";

interface TruncatedTextProps {
  value: string;
  className?: string;
}

export function TruncatedText({ value, className = "" }: TruncatedTextProps) {
  const [showFull, setShowFull] = useState(false);
  const { displayValue, isTruncated } = truncateForDisplay(value);

  return (
    <span
      className={`min-w-0 max-w-full [overflow-wrap:anywhere] ${className}`}
    >
      <span>{showFull || !isTruncated ? value : displayValue}</span>
      {isTruncated && (
        <button
          type="button"
          className="ml-1 inline-flex min-h-11 items-center px-1 text-xs font-medium text-[#0F766E] underline"
          aria-expanded={showFull}
          onClick={() => setShowFull((current) => !current)}
        >
          {showFull ? "Show less" : "Show full"}
        </button>
      )}
    </span>
  );
}
