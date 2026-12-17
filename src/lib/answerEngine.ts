import { ANSWERS, FALLBACK, type Answer } from "@/data/answers";
import projects from "@/data/projects.json";

export type Project = {
  id: string;
  title: string;
  category: string;
  thumbnail: string;
  url: string;
  menu?: string;
  tags: string[];
};

export type Reply = {
  text: string;
  cards: Project[];
  menu?: string;
};

/** 질문 → 키워드 매칭으로 가장 관련 높은 미리작성 답변을 고른다 (OpenAI 없이 로컬) */
export function answer(query: string): Reply {
  const q = query.trim().toLowerCase();
  let best: Answer | null = null;
  let bestScore = 0;

  for (const a of ANSWERS) {
    let score = 0;
    for (const k of a.keywords) {
      if (q.includes(k.toLowerCase())) score += k.length; // 긴 키워드일수록 가중
    }
    if (score > bestScore) {
      bestScore = score;
      best = a;
    }
  }

  const chosen = best ?? FALLBACK;
  const all = projects as Project[];
  const cards = (chosen.projects ?? [])
    .map((id) => all.find((p) => p.id === id))
    .filter((p): p is Project => Boolean(p));

  return { text: chosen.text, cards, menu: chosen.menu };
}
