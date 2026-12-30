import { describe, expect, it } from "vitest";
import { COMPANY_TYPES, REGISTRAR_CODES, STATE_CODES } from "@/lib/codes";
import {
  detectEntityType,
  getCurrentYearIST,
  normaliseIdentifier,
  parseIdentifier,
} from "@/lib/parser";

describe("normaliseIdentifier", () => {
  it("trims, uppercases, removes internal spaces, and converts long dashes", () => {
    const res = normaliseIdentifier("  l17110 mh 1973 plc 019786  ");
    expect(res.normalised).toBe("L17110MH1973PLC019786");
    expect(res.wasNormalised).toBe(true);

    const llp = normaliseIdentifier("aaa\u20131234");
    expect(llp.normalised).toBe("AAA-1234");
    expect(llp.wasNormalised).toBe(true);

    const emDash = normaliseIdentifier("AAA\u20141234");
    expect(emDash.normalised).toBe("AAA-1234");
    expect(emDash.wasNormalised).toBe(true);
  });

  it("sets wasNormalised to false when input is already clean", () => {
    const res = normaliseIdentifier("L17110MH1973PLC019786");
    expect(res.normalised).toBe("L17110MH1973PLC019786");
    expect(res.wasNormalised).toBe(false);
  });

  it("strips UTF-8 BOM and zero-width characters", () => {
    const res = normaliseIdentifier("\uFEFFL17110\u200BMH1973PLC019786");
    expect(res.normalised).toBe("L17110MH1973PLC019786");
    expect(res.wasNormalised).toBe(true);
  });
});

describe("detectEntityType", () => {
  it("detects FCRN, LLPIN, CIN, and Unrecognised in the expected order", () => {
    expect(detectEntityType("F12345")).toBe("FCRN");
    expect(detectEntityType("AAA-1234")).toBe("LLPIN");
    expect(detectEntityType("AAA1234")).toBe("LLPIN");
    expect(detectEntityType("LAA-1234")).toBe("LLPIN");
    expect(detectEntityType("L17110MH1973PLC019786")).toBe("CIN");
    expect(detectEntityType("U74999DL2020PTC123456")).toBe("CIN");
    expect(detectEntityType("X123456789012345")).toBe("CIN");
    expect(detectEntityType("ABC123")).toBe("Unrecognised");
  });
});

describe("parseIdentifier - FCRN and Unrecognised", () => {
  it("rejects FCRN with an unsupported message", () => {
    const res = parseIdentifier("F12345");
    expect(res.entityType).toBe("FCRN");
    expect(res.status).toBe("invalid");
    expect(res.errors[0]).toContain("not supported");
  });

  it("marks unrecognised inputs as invalid", () => {
    const res = parseIdentifier("HELLO");
    expect(res.entityType).toBe("Unrecognised");
    expect(res.status).toBe("invalid");
  });
});

describe("parseIdentifier - CIN rules", () => {
  it("validates standard listed and unlisted CINs", () => {
    const r1 = parseIdentifier("L17110MH1973PLC019786");
    expect(r1.status).toBe("valid");
    expect(r1.entityType).toBe("CIN");
    expect(r1.listing).toBe("Listed (L)");
    expect(r1.state).toBe("MH (Maharashtra)");
    expect(r1.year).toBe("1973");
    expect(r1.companyType).toBe("PLC (Public Limited)");
    expect(r1.errors).toEqual([]);
    expect(r1.warnings).toEqual([]);

    const r2 = parseIdentifier("L85110KA1981PLC013115");
    expect(r2.status).toBe("valid");
    expect(r2.state).toBe("KA (Karnataka)");
  });

  it("accepts all 40 state codes and all 7 registrar codes (showing state too)", () => {
    for (const code of Object.keys(STATE_CODES)) {
      const res = parseIdentifier(`U12345${code}2020PTC123456`);
      expect(res.status).toBe("valid");
      expect(res.state).toContain(code);
      expect(res.infoNote).toBeUndefined();
    }

    for (const [code, info] of Object.entries(REGISTRAR_CODES)) {
      // Also test with an old year (1973): must not reject or warn
      const res = parseIdentifier(`U12345${code}1973PTC123456`);
      expect(res.status).toBe("valid");
      expect(res.warnings).toEqual([]);
      expect(res.state).toBe(`${code} (${info.label}, ${info.state})`);
      expect(res.infoNote).toBe(
        "Registrar code not yet checked on the MCA portal."
      );
    }
  });

  it("accepts all 12 company types", () => {
    for (const typeCode of Object.keys(COMPANY_TYPES)) {
      const res = parseIdentifier(`U12345MH2020${typeCode}123456`);
      expect(res.status).toBe("valid");
      expect(res.companyType).toContain(typeCode);
    }
  });

  it("reports length and illegal characters (without position errors) when length is wrong", () => {
    const short = parseIdentifier("L17110MH1973PLC01978");
    expect(short.status).toBe("invalid");
    expect(short.errors).toEqual(["Expected 21 characters, got 20."]);

    const illegal = parseIdentifier("L17110MH-1973PLC@197");
    expect(illegal.status).toBe("invalid");
    expect(illegal.errors[0]).toContain("Expected 21 characters, got 20");
    expect(illegal.errors[1]).toContain('Illegal character(s): "-", "@"');
    expect(illegal.errors.some((e) => e.startsWith("Position"))).toBe(false);
  });

  it("handles very long inputs by reporting exact length without position errors", () => {
    const longInput = "L" + "1".repeat(499);
    const res = parseIdentifier(longInput);
    expect(res.status).toBe("invalid");
    expect(res.entityType).toBe("CIN");
    expect(res.errors).toEqual(["Expected 21 characters, got 500."]);
  });

  it("reports every positional fault on a 21-character CIN", () => {
    const nextYear = getCurrentYearIST() + 1;
    const bad = parseIdentifier(`X12AB5ZZ${nextYear}XYZ12345A`);
    expect(bad.status).toBe("invalid");
    expect(bad.errors).toHaveLength(6);
    expect(bad.errors[0]).toContain("Position 1");
    expect(bad.errors[1]).toContain("Positions 2–6");
    expect(bad.errors[2]).toContain("Positions 7–8");
    expect(bad.errors[3]).toContain("Positions 9–12");
    expect(bad.errors[4]).toContain("Positions 13–15");
    expect(bad.errors[5]).toContain("Positions 16–21");
  });

  it("rejects incorporation years before 1850", () => {
    const res = parseIdentifier("U12345MH1849PTC123456");
    expect(res.status).toBe("invalid");
    expect(res.errors[0]).toContain("between 1850");
  });

  it("suggests legacy state fixes and O->0 / I->1 without auto-applying", () => {
    const cg = parseIdentifier("U12345CG2020PTC123456");
    expect(cg.status).toBe("invalid");
    expect(cg.normalised).toBe("U12345CG2020PTC123456");
    expect(cg.suggestions[0]).toContain('"CT"');

    const uk = parseIdentifier("U12345UK2020PTC123456");
    expect(uk.status).toBe("invalid");
    expect(uk.suggestions[0]).toContain('"UT"');

    const la = parseIdentifier("U12345LA2020PTC123456");
    expect(la.status).toBe("invalid");
    expect(la.suggestions[0]).toContain('"LH"');

    const lookalikes = parseIdentifier("U12O45MH20I0PTC12345O");
    expect(lookalikes.status).toBe("invalid");
    expect(lookalikes.suggestions.some((s) => s.includes('"O" with digit "0"'))).toBe(true);
    expect(lookalikes.suggestions.some((s) => s.includes('"I" with digit "1"'))).toBe(true);
  });

  it("warns on L with PTC or OPC, and on 000000 registration, while staying valid", () => {
    const lPtc = parseIdentifier("L12345MH2020PTC123456");
    expect(lPtc.status).toBe("valid");
    expect(lPtc.warnings[0]).toContain("PTC");

    const lOpc = parseIdentifier("L12345MH2020OPC123456");
    expect(lOpc.status).toBe("valid");
    expect(lOpc.warnings[0]).toContain("OPC");

    const zeroReg = parseIdentifier("U12345MH2020PTC000000");
    expect(zeroReg.status).toBe("valid");
    expect(zeroReg.warnings[0]).toContain("000000");
  });
});

describe("parseIdentifier - LLPIN rules", () => {
  it("validates a proper LLPIN and marks state, year, and listing as Not encoded", () => {
    const res = parseIdentifier("AAA-1234");
    expect(res.status).toBe("valid");
    expect(res.entityType).toBe("LLPIN");
    expect(res.listing).toBe("Not encoded");
    expect(res.state).toBe("Not encoded");
    expect(res.year).toBe("Not encoded");
    expect(res.companyType).toBe("LLP");
    expect(res.errors).toEqual([]);
  });

  it("rejects missing hyphen and suggests the fixed form", () => {
    const res = parseIdentifier("AAA1234");
    expect(res.status).toBe("invalid");
    expect(res.entityType).toBe("LLPIN");
    expect(res.errors[0]).toContain("Missing hyphen");
    expect(res.suggestions).toContain('Did you mean "AAA-1234"?');
  });

  it("does not classify a plain word as an LLPIN or suggest inserting a hyphen", () => {
    const res = parseIdentifier("COMPANY");
    expect(res.entityType).toBe("Unrecognised");
    expect(res.suggestions).not.toContain('Did you mean "COM-PANY"?');
  });

  it("suggests a missing hyphen only when the suffix has at least two digits", () => {
    const res = parseIdentifier("ABC1DEF");
    expect(res.entityType).toBe("LLPIN");
    expect(res.suggestions).not.toContain('Did you mean "ABC-1DEF"?');

    const twoDigits = parseIdentifier("ABC12DE");
    expect(twoDigits.suggestions).toContain('Did you mean "ABC-12DE"?');
  });

  it("reports invalid characters and suggests O->0 / I->1 in LLPIN digits", () => {
    const res = parseIdentifier("A1A-12O4");
    expect(res.status).toBe("invalid");
    expect(res.errors).toHaveLength(2);
    expect(res.suggestions.some((s) => s.includes('"O" with digit "0"'))).toBe(true);
  });
});
