import Link from "next/link";
import { projects } from "@/data/projects";
import { serif } from "@/styles/tokens";

export default function ProjectsPage() {
  return (
    <main className="min-h-screen px-8 py-16 sm:px-12" style={{ backgroundColor: "var(--bg-page)", color: "var(--ink)" }}>
      <Link href="/" className="text-[15px] text-neutral-500 hover:text-neutral-900">
        메인
      </Link>
      <h1 className="mt-10 font-semibold text-neutral-900" style={{ fontFamily: serif, fontSize: "clamp(40px, 7vw, 72px)" }}>
        Projects
      </h1>
      <ul className="mt-10 max-w-[720px] divide-y divide-neutral-200">
        {projects.map((project) => (
          <li key={project.slug}>
            <Link href={`/projects/${project.slug}`} className="flex items-baseline justify-between gap-6 py-5 hover:text-neutral-950">
              <span className="text-[22px] text-neutral-900">{project.title}</span>
              <span className="text-[14px] text-neutral-500">{project.summary}</span>
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
