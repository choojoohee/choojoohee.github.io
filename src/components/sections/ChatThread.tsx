"use client";

import type { RefObject } from "react";
import type { Project } from "@/lib/answerEngine";

export type ChatMessage =
  | { role: "user"; text: string }
  | { role: "typing" }
  | { role: "bot"; text: string; cards: Project[] };

const rise = { animation: "bubbleRise .35s cubic-bezier(.22,1,.36,1) both" } as const;

export default function ChatThread({
  messages,
  onCard,
  bottomRef,
}: {
  messages: ChatMessage[];
  onCard: (p: Project) => void;
  bottomRef?: RefObject<HTMLDivElement | null>;
}) {
  return (
    <div className="mb-4 flex max-h-[52vh] flex-col gap-3 overflow-y-auto pr-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
      {messages.map((m, i) => {
        if (m.role === "user") {
          return (
            <div key={i} className="flex justify-end" style={rise}>
              <div className="max-w-[80%] rounded-2xl rounded-br-sm bg-neutral-800 px-4 py-2.5 text-[15px] text-white">{m.text}</div>
            </div>
          );
        }
        if (m.role === "typing") {
          return (
            <div key={i} className="flex justify-start" style={rise}>
              <div className="rounded-2xl rounded-bl-sm bg-white px-4 py-3 shadow-[0_6px_20px_rgba(0,0,0,0.08)]">
                <Dots />
              </div>
            </div>
          );
        }
        return (
          <div key={i} className="flex flex-col items-start gap-2" style={rise}>
            <div className="max-w-[90%] rounded-2xl rounded-bl-sm bg-white px-4 py-3 text-[15px] leading-relaxed text-neutral-800 shadow-[0_6px_20px_rgba(0,0,0,0.08)]">
              {m.text}
            </div>
            {m.cards.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {m.cards.map((c) => (
                  <ProjectCard key={c.id} p={c} onClick={() => onCard(c)} />
                ))}
              </div>
            )}
          </div>
        );
      })}
      <div ref={bottomRef} />
    </div>
  );
}

function ProjectCard({ p, onClick }: { p: Project; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="flex items-center gap-2.5 rounded-xl border border-neutral-200 bg-white px-3 py-2 text-left transition hover:-translate-y-0.5 hover:shadow-[0_8px_22px_rgba(0,0,0,0.12)]"
    >
      <span className="flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-md bg-neutral-100">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={p.thumbnail}
          alt=""
          className="h-full w-full object-cover"
          onError={(e) => {
            e.currentTarget.style.display = "none";
          }}
        />
      </span>
      <span className="min-w-0">
        <span className="block text-[13px] font-semibold text-neutral-800">{p.title}</span>
        <span className="block text-[11px] text-neutral-400">{p.category}</span>
      </span>
    </button>
  );
}

function Dots() {
  return (
    <span className="flex items-center gap-1">
      {[0, 1, 2].map((i) => (
        <span
          key={i}
          className="h-1.5 w-1.5 rounded-full bg-neutral-400"
          style={{ animation: "chatDot 1s ease-in-out infinite", animationDelay: `${i * 0.15}s` }}
        />
      ))}
    </span>
  );
}
