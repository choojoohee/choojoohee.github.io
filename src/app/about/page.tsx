import Link from "next/link";
import { profile } from "@/data/profile";
import { serif } from "@/styles/tokens";

export default function AboutPage() {
  return (
    <main className="min-h-screen px-8 py-16 sm:px-12" style={{ backgroundColor: "var(--bg-page)", color: "var(--ink)" }}>
      <Link href="/" className="text-[15px] text-neutral-500 hover:text-neutral-900">
        메인
      </Link>
      <h1 className="mt-10 font-semibold leading-[0.95] text-neutral-900" style={{ fontFamily: serif, fontSize: "clamp(48px, 8vw, 92px)" }}>
        {profile.nameEn}
      </h1>
      <p className="mt-6 text-[18px] text-neutral-800">{profile.name} · {profile.role}</p>
      <p className="mt-3 max-w-[520px] text-[16px] leading-relaxed text-neutral-600">{profile.description}</p>
    </main>
  );
}
