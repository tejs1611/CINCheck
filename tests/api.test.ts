import { describe, expect, it } from "vitest";
import { POST } from "@/app/api/validate/route";
import { validateTextBatch } from "@/lib/batch";

const MAX_API_BODY_BYTES = 256 * 1024;

function makeRequest(
  body: string,
  contentType = "application/json",
  extraHeaders: Record<string, string> = {}
): Request {
  return new Request("http://localhost/api/validate", {
    method: "POST",
    headers: {
      "Content-Type": contentType,
      ...extraHeaders,
    },
    body,
  });
}

describe("POST /api/validate", () => {
  it("validates a text payload", async () => {
    const req = makeRequest(
      JSON.stringify({ text: "L17110MH1973PLC019786\nAAA-1234" })
    );
    const res = await POST(req);
    expect(res.status).toBe(200);
    const data = await res.json();
    expect(data.ok).toBe(true);
    expect(data.summary.total).toBe(2);
    expect(data.summary.valid).toBe(2);
  });

  it("matches browser parsing for delimited text and reports skipped cells", async () => {
    const text =
      "Acme Ltd\tL17110MH1973PLC019786\nBeta LLC\tAAA-1234";
    const browserResult = validateTextBatch(text);
    const response = await POST(
      makeRequest(JSON.stringify({ text }))
    );
    const apiResult = await response.json();

    expect(response.status).toBe(200);
    expect(apiResult.results.map((row: { raw: string }) => row.raw)).toEqual([
      "L17110MH1973PLC019786",
      "AAA-1234",
    ]);
    expect(apiResult.skipped).toEqual([
      { lineNumber: 1, columnNumber: 1, value: "Acme Ltd" },
      { lineNumber: 2, columnNumber: 1, value: "Beta LLC" },
    ]);
    expect(apiResult).toEqual(browserResult);
  });

  it("validates an identifiers array payload", async () => {
    const req = makeRequest(
      JSON.stringify({ identifiers: ["L17110MH1973PLC019786", "AAA1234"] })
    );
    const res = await POST(req);
    expect(res.status).toBe(200);
    const data = await res.json();
    expect(data.ok).toBe(true);
    expect(data.summary.valid).toBe(1);
    expect(data.summary.invalid).toBe(1);
  });

  it("rejects non-JSON content type and malformed JSON", async () => {
    const wrongType = await POST(makeRequest("{}", "text/plain"));
    expect(wrongType.status).toBe(415);

    const badJson = await POST(makeRequest("{not-json"));
    expect(badJson.status).toBe(400);
  });

  it("rejects wrong input types and empty input", async () => {
    const badField = await POST(makeRequest(JSON.stringify({ text: 123 })));
    expect(badField.status).toBe(400);

    const badArray = await POST(
      makeRequest(JSON.stringify({ identifiers: ["AAA-1234", 42] }))
    );
    expect(badArray.status).toBe(400);

    const empty = await POST(makeRequest(JSON.stringify({ text: "   " })));
    expect(empty.status).toBe(400);
  });

  it("rejects oversized request bodies", async () => {
    const oversized = JSON.stringify({
      text: "A".repeat(MAX_API_BODY_BYTES + 100),
    });
    const res = await POST(makeRequest(oversized));
    expect(res.status).toBe(413);
  });

  it("rejects batches with more than 1,000 identifiers", async () => {
    const items = Array.from({ length: 1001 }, () => "AAA-1234");
    const res = await POST(makeRequest(JSON.stringify({ identifiers: items })));
    expect(res.status).toBe(422);
    const data = await res.json();
    expect(data.ok).toBe(false);
    expect(data.count).toBe(1001);
  });
});
