import { userSlotReports } from "@/lib/mock-data";
import type { UserSlotReport } from "@/lib/types";

export async function GET() {
  return Response.json({
    data: userSlotReports,
    meta: {
      count: userSlotReports.length,
      generatedAt: new Date().toISOString(),
    },
  });
}

export async function POST(request: Request) {
  const body = (await request.json()) as Partial<UserSlotReport>;

  if (!body.country || !body.city || !body.visaType || !body.rawText) {
    return Response.json(
      {
        error: "country, city, visaType ve rawText zorunlu.",
      },
      { status: 400 },
    );
  }

  return Response.json(
    {
      data: {
        id: `usr-${crypto.randomUUID()}`,
        sourcePlatform: "Diger",
        reporterTrustScore: 35,
        duplicateCount: 1,
        status: "pending_review",
        submittedAt: new Date().toISOString(),
        ...body,
      },
      meta: {
        persisted: false,
        nextStep: "Veritabani baglaninca admin inceleme kuyruguna kaydedilecek.",
      },
    },
    { status: 202 },
  );
}
