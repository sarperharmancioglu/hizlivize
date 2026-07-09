import { documentChecklists } from "@/lib/mock-data";

export async function GET() {
  return Response.json({
    data: documentChecklists,
    meta: {
      count: documentChecklists.length,
      generatedAt: new Date().toISOString(),
    },
  });
}
