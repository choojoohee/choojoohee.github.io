import { searchRoutes } from "@/data/navigation";

export const dynamic = "force-static";

export function GET() {
  return Response.json({ routes: searchRoutes });
}
