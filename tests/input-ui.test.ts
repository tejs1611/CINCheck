import { describe, expect, it } from "vitest";
import {
  formatValidationAnnouncement,
  shouldConfirmSampleLoad,
  truncateForDisplay,
} from "@/lib/input-ui";

describe("input UI helpers", () => {
  it("requires confirmation before replacing non-empty input with sample data", () => {
    expect(shouldConfirmSampleLoad("")).toBe(false);
    expect(shouldConfirmSampleLoad(" \n\t ")).toBe(false);
    expect(shouldConfirmSampleLoad("L17110MH1973PLC019786")).toBe(true);
  });

  it("truncates only values longer than the display limit", () => {
    expect(truncateForDisplay("short", 5)).toEqual({
      displayValue: "short",
      isTruncated: false,
    });
    expect(truncateForDisplay("long value", 5)).toEqual({
      displayValue: "long…",
      isTruncated: true,
    });
  });

  it("summarizes valid and attention counts in one line", () => {
    expect(
      formatValidationAnnouncement({
        total: 6,
        valid: 4,
        invalid: 2,
        duplicate: 0,
      })
    ).toBe("4 valid, 2 need attention.");
    expect(
      formatValidationAnnouncement({
        total: 4,
        valid: 4,
        invalid: 0,
        duplicate: 0,
      })
    ).toBe("4 valid, no errors found.");
  });
});
