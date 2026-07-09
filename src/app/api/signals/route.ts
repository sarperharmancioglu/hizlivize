import { slotSignals } from "@/lib/mock-data";

export async function GET() {
  return Response.json({
    data: slotSignals,
    meta: {
      count: slotSignals.length,
      generatedAt: new Date().toISOString(),
    },
  });
}
