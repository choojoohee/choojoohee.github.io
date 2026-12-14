"use client";

import Link from "next/link";
import BooksShelf from "@/components/sections/BooksShelf";
import ProcessBoard from "@/components/sections/ProcessBoard";
import type { Project } from "@/types/project";

export function ProjectDetail({ project }: { project: Project }) {
  return (
    <div className="min-h-screen" style={{ backgroundColor: "var(--bg-page)", color: "var(--ink)" }}>
      <header className="flex items-center justify-between px-8 py-7 sm:px-12">
        <Link href="/" className="text-[15px] text-neutral-500 hover:text-neutral-900">
          메인
        </Link>
        <Link href="/projects" className="text-[15px] text-neutral-500 hover:text-neutral-900">
          목록
        </Link>
      </header>
      {project.slug === "books" ? (
        <div className="h-[calc(100vh-76px)]">
          <BooksShelf />
        </div>
      ) : project.slug === "branding" ? (
        <div className="h-[calc(100vh-76px)]">
          <ProcessBoard />
        </div>
      ) : (
        <main className="mx-auto max-w-[640px] px-8 py-16">
          <p className="text-[13px] uppercase tracking-[0.12em] text-neutral-400">{project.status === "ready" ? "Work" : "준비 중"}</p>
          <h1 className="mt-3 text-[40px] font-semibold text-neutral-900">{project.title}</h1>
          <p className="mt-4 text-[16px] leading-relaxed text-neutral-600">{project.summary}</p>
        </main>
      )}
    </div>
  );
}
