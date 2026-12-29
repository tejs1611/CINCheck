# Validation Sources

CINCheck validates CIN and LLPIN formats only. It does not query the Ministry of Corporate Affairs (MCA) portal.

## Sources

1. **New Registrar of Companies (RoC) offices and effective date (Official)**
   - Source: Press Information Bureau (PIB), Government of India — <https://www.pib.gov.in/PressReleasePage.aspx?PRID=2210213&reg=3&lang=1>
   - Classification: **Official**, for the new offices and **16 February 2026** effective date only — **not** their two-letter CIN codes.
   - Registrar codes included (`PN` Pune, `TZ` Coimbatore, `DC` Delhi-II, `MR` Mumbai-II, `ME` Nagpur, `UW` Uttar Pradesh-II (Noida), `WR` Kolkata-II): **not yet checked on the MCA portal** (pending user confirmation).

2. **CIN structure, state codes, and company type codes (Secondary)**
   - Source: <https://www.falconebiz.com/blogs/cin-number-meaning-format-and-state-codes-explained.html>
   - Classification: **Secondary**, used for CIN 21-character layout, state codes, and company type abbreviations.

3. **LLPIN format (Secondary)**
   - Source: <https://www.indiafilings.com/llp-registration/registration-number>
   - Classification: **Secondary**, used for the `XXX-0000` (`^[A-Z]{3}-[0-9]{4}$`) LLPIN shape.
