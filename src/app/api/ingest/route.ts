import { parseRawSignal } from "@/lib/parser";
import type { RawSignal } from "@/lib/types";

export async function POST(request: Request) {
  const body = (await request.json()) as Partial<RawSignal>;

  if (!body.rawText || !body.sourceId) {
    return Response.json(
      {
        error: "rawText ve sourceId zorunlu.",
      },
      { status: 400 },
    );
  }

  const rawSignal: RawSignal = {
    id: body.id ?? `raw-${crypto.randomUUID()}`,
    sourceId: body.sourceId,
    rawText: body.rawText,
    detectedAt: body.detectedAt ?? new Date().toISOString(),
    sourceUrl: body.sourceUrl,
  };

  return Response.json(
    {
      data: parseRawSignal(rawSignal),
      meta: {
        persisted: false,
        nextStep: "Queue, dedupe ve notification worker baglanacak.",
      },
    },
    { status: 202 },
  );
}
