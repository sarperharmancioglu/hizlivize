import { parseRawSignal } from "@/lib/parser";
import type { RawSignal } from "@/lib/types";

const sourceId = "src-x-ucuzaucak";

export async function GET() {
  return Response.json({
    data: {
      handle: "ucuzaucak",
      sourceId,
      status: process.env.X_BEARER_TOKEN ? "ready" : "needs_x_api_token",
      ingestUrl: "/api/x/ucuzaucak",
    },
    meta: {
      note: "X API anahtari eklenince bu route son postlari okuyup uygun olanlari ingest hattina aktaracak.",
    },
  });
}

export async function POST(request: Request) {
  const body = (await request.json()) as {
    text?: string;
    tweetUrl?: string;
    postedAt?: string;
  };

  if (!body.text) {
    return Response.json(
      {
        error: "text zorunlu.",
      },
      { status: 400 },
    );
  }

  const rawSignal: RawSignal = {
    id: `raw-x-${crypto.randomUUID()}`,
    sourceId,
    rawText: body.text,
    detectedAt: body.postedAt ?? new Date().toISOString(),
    sourceUrl: body.tweetUrl ?? "https://x.com/ucuzaucak",
  };

  return Response.json(
    {
      data: parseRawSignal(rawSignal),
      meta: {
        persisted: false,
        nextStep: "X API polling ve veritabani kaydi baglanacak.",
      },
    },
    { status: 202 },
  );
}
