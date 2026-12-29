# API Documentation

CINCheck exposes a single stateless endpoint that reuses the exact same validation logic as the browser UI. Nothing is logged or stored.

## `POST /api/validate`

### Request Headers
- `Content-Type: application/json` (required; returns `415` otherwise)

### Limits
- Maximum request body size: **256 KB** (`413 Payload Too Large` if exceeded)
- Maximum identifiers per request: **1,000** (`422 Unprocessable Entity` with `count` if exceeded)

### Request Body
Provide **either** `text` (multiline string) **or** `identifiers` (array of strings):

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

- `400 Bad Request`: Invalid JSON, missing/wrong input type, or empty input.
- `413 Payload Too Large`: Body exceeds 256 KB.
- `415 Unsupported Media Type`: `Content-Type` is not `application/json`.
- `422 Unprocessable Entity`: More than 1,000 non-blank identifiers provided.
