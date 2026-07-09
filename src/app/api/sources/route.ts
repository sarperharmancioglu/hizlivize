import { sources } from "@/lib/mock-data";

export async function GET() {
  return Response.json({
    data: sources,
    meta: {
      count: sources.length,
    },
  });
}
