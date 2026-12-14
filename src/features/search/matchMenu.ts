import { searchRoutes } from "@/data/navigation";

export function matchMenu(query: string): string | null {
  const text = query.trim().toLowerCase();
  if (!text) return null;
  for (const route of searchRoutes) {
    if (route.keywords.some((keyword) => text.includes(keyword.toLowerCase()))) {
      return route.menu;
    }
  }
  return null;
}
