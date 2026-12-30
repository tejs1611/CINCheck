# API Documentation

CINCheck exposes a single stateless endpoint that reuses the exact same validation logic as the browser UI. Nothing is logged or stored.

## `POST /api/validate`

### Request Headers
- `Content-Type: application/json` (required; returns `415` otherwise)

### Limits
- Maximum request body size: **256 KB** (`413 Payload Too Large` if exceeded)
- Maximum identifiers per request: **1,000** (`422 Unprocessable Entity` with `count` if exceeded)

### Request Body
Provide **either** `text` (string) or `identifiers` (array of strings). Both use the same parser as the browser: line breaks, commas, semicolons, and tabs can separate values; list prefixes such as `1. ` and surrounding quotes are removed. A recognized identifier header (for example `CIN Number`, `LLPIN`, or `identifier`) selects that column. Without a header, the most identifier-like column is used. Ties use the leftmost column; equally identifier-like columns are all used as separated identifier values.

```json
{
  "text": "L17110MH1973PLC019786\nAAA-1234"
}
```

or:

```json
{
  "identifiers": ["L17110MH1973PLC019786", "AAA-1234"]
}
```

### Responses

- `200 OK`:
```json
{
  "ok": true,
  "columnUsed": "CIN Number (column 2)",
  "skipped": [
    { "lineNumber": 2, "columnNumber": 1, "value": "Acme Ltd" }
  ],
  "summary": { "total": 2, "valid": 2, "invalid": 0, "duplicate": 0 },
  "results": [
    {
      "lineNumber": 1,
      "raw": "L17110MH1973PLC019786",
      "normalised": "L17110MH1973PLC019786",
      "wasNormalised": false,
      "entityType": "CIN",
      "status": "valid",
      "listing": "Listed (L)",
      "state": "MH (Maharashtra)",
      "year": "1973",
      "companyType": "PLC (Public Limited)",
      "errors": [],
      "warnings": [],
      "suggestions": [],
      "duplicateOfLine": null,
      "duplicateNote": null
    }
  ]
}
```

`columnUsed` identifies the selected source column. `skipped` contains every non-empty value not sent to validation, with its 1-based source line and column. The 1,000-item limit counts identifier values, not input lines.

- `400 Bad Request`: Invalid JSON, missing/wrong input type, empty input, or input with no identifier-like values. The response includes a plain-language `error` and any `skipped` values.
- `413 Payload Too Large`: Body exceeds 256 KB.
- `415 Unsupported Media Type`: `Content-Type` is not `application/json`.
- `422 Unprocessable Entity`: More than 1,000 non-blank identifiers provided.
