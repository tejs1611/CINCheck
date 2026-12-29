import { NextResponse } from "next/server";
import { validateBatchItems, validateTextBatch } from "@/lib/batch";
import type { BatchValidationResponse } from "@/lib/types";

const MAX_API_BODY_BYTES = 256 * 1024; // 256 KB

function isStringArray(value: unknown): value is string[] {
  return (
    Array.isArray(value) && value.every((item) => typeof item === "string")
  );
}

export async function POST(request: Request) {
  const contentType = request.headers.get("content-type") ?? "";
  if (!contentType.toLowerCase().includes("application/json")) {
    return NextResponse.json(
      { ok: false, error: "Content-Type must be application/json." },
      { status: 415 }
    );
  }

  const contentLengthHeader = request.headers.get("content-length");
  if (contentLengthHeader) {
    const contentLength = Number.parseInt(contentLengthHeader, 10);
    if (!Number.isNaN(contentLength) && contentLength > MAX_API_BODY_BYTES) {
      return NextResponse.json(
        {
          ok: false,
          error: "Request body exceeds the 256 KB size limit.",
        },
        { status: 413 }
      );
    }
  }

  let rawBody: string;
  try {
    rawBody = await request.text();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Could not read request body." },
      { status: 400 }
    );
  }

  if (Buffer.byteLength(rawBody, "utf8") > MAX_API_BODY_BYTES) {
    return NextResponse.json(
      {
        ok: false,
        error: "Request body exceeds the 256 KB size limit.",
      },
      { status: 413 }
    );
  }

  let payload: unknown;
  try {
    payload = JSON.parse(rawBody);
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid JSON payload." },
      { status: 400 }
    );
  }

  if (typeof payload !== "object" || payload === null || Array.isArray(payload)) {
    return NextResponse.json(
      {
        ok: false,
        error: 'Request body must be a JSON object with "text" or "identifiers".',
      },
      { status: 400 }
    );
  }

  const body = payload as Record<string, unknown>;
  let result: BatchValidationResponse;

  if (typeof body.text === "string") {
    result = validateTextBatch(body.text);
  } else if (isStringArray(body.identifiers)) {
    const items = body.identifiers
      .map((value, index) => ({ lineNumber: index + 1, value }))
      .filter((item) => item.value.trim() !== "");
    result = validateBatchItems(items);
  } else {
    return NextResponse.json(
      {
        ok: false,
        error:
          'Provide either "text" (string) or "identifiers" (array of strings).',
      },
      { status: 400 }
    );
  }

  if (!result.ok) {
    const status =
      result.count !== undefined && result.count > 1000 ? 422 : 400;
    return NextResponse.json(result, { status });
  }

  return NextResponse.json(result, { status: 200 });
}
