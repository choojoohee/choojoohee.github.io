import { explore } from "@/data/navigation";
import type { Project } from "@/types/project";

export const projects: Project[] = explore.map((item) => ({
  slug: item.slug,
  title: item.label,
  summary: item.hint ?? "",
  status: item.status,
}));

export function getProject(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}
