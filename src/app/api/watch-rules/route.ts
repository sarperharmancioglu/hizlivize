import { watchRules } from "@/lib/mock-data";
import type { WatchRule } from "@/lib/types";

export async function GET() {
  return Response.json({
    data: watchRules,
    meta: {
      count: watchRules.length,
    },
  });
}

export async function POST(request: Request) {
  const body = (await request.json()) as Partial<WatchRule>;

  return Response.json(
    {
      data: {
        id: `rule-${crypto.randomUUID()}`,
        active: true,
        minConfidence: 70,
        channels: ["push"],
        ...body,
      },
      meta: {
        persisted: false,
        note: "MVP route: veritabani baglaninca kalici kayit yapacak.",
      },
    },
    { status: 201 },
  );
}
