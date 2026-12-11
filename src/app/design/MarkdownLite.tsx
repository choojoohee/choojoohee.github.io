'use client';

import type { ReactNode } from 'react';

/** 아주 가벼운 마크다운 렌더러 — DESIGN.md 같은 내부 문서 표시 전용. 범용 마크다운 스펙을 목표로 하지 않습니다. */

function renderInline(text: string, keyPrefix: string) {
  // `code`, **bold**, [label](url) 순으로 분해
  const parts: ReactNode[] = [];
  const regex = /(`[^`]+`|\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let i = 0;
  while ((match = regex.exec(text))) {
    if (match.index > lastIndex) parts.push(text.slice(lastIndex, match.index));
    const token = match[0];
    if (token.startsWith('`')) {
      parts.push(
        <code
          key={`${keyPrefix}-${i++}`}
          className="rounded px-[5px] py-[1px] text-[0.9em]"
          style={{ background: 'var(--bg700)', color: 'var(--info)' }}
        >
          {token.slice(1, -1)}
        </code>,
      );
    } else if (token.startsWith('**')) {
      parts.push(
        <strong key={`${keyPrefix}-${i++}`} style={{ color: 'var(--wh100)' }}>
          {token.slice(2, -2)}
        </strong>,
      );
    } else {
      const m = token.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
      if (m) {
        parts.push(
          <a
            key={`${keyPrefix}-${i++}`}
            href={m[2]}
            target="_blank"
            rel="noreferrer"
            className="underline underline-offset-2"
            style={{ color: 'var(--primary)' }}
          >
            {m[1]}
          </a>,
        );
      }
    }
    lastIndex = match.index + token.length;
  }
  if (lastIndex < text.length) parts.push(text.slice(lastIndex));
  return parts;
}

function renderTable(lines: string[], key: string) {
  const rows = lines
    .filter((l) => !/^\|?\s*-+\s*\|/.test(l))
    .map((l) => l.trim().replace(/^\||\|$/g, '').split('|').map((c) => c.trim()));
  const [head, ...body] = rows;
  return (
    <div key={key} className="mb-4 overflow-x-auto rounded-lg border" style={{ borderColor: 'var(--bg600)' }}>
      <table className="w-full text-[13px]">
        <thead>
          <tr style={{ background: 'var(--bg800)', borderBottom: '1px solid var(--bg600)' }}>
            {head.map((h, i) => (
              <th key={i} className="px-3 py-2 text-left font-semibold" style={{ color: 'var(--bg200)' }}>
                {renderInline(h, `${key}-h${i}`)}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {body.map((row, ri) => (
            <tr key={ri} className="border-b last:border-0" style={{ borderColor: 'var(--bg700)' }}>
              {row.map((cell, ci) => (
                <td key={ci} className="px-3 py-2 align-top" style={{ color: 'var(--bg100)' }}>
                  {renderInline(cell, `${key}-${ri}-${ci}`)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function MarkdownLite({ text }: { text: string }) {
  const lines = text.split('\n');
  const blocks: ReactNode[] = [];
  let i = 0;
  let key = 0;

  while (i < lines.length) {
    const line = lines[i];

    if (line.startsWith('```')) {
      const codeLines: string[] = [];
      i++;
      while (i < lines.length && !lines[i].startsWith('```')) {
        codeLines.push(lines[i]);
        i++;
      }
      i++;
      blocks.push(
        <pre
          key={key++}
          className="scrollbar-custom mb-4 overflow-x-auto rounded-lg p-4 text-[12.5px] leading-relaxed"
          style={{ background: 'var(--bg900)', color: 'var(--bg100)' }}
        >
          <code>{codeLines.join('\n')}</code>
        </pre>,
      );
      continue;
    }

    if (/^\|.*\|$/.test(line.trim())) {
      const tableLines: string[] = [];
      while (i < lines.length && /^\|.*\|$/.test(lines[i].trim())) {
        tableLines.push(lines[i]);
        i++;
      }
      blocks.push(renderTable(tableLines, `t${key++}`));
      continue;
    }

    if (line.startsWith('# ')) {
      blocks.push(
        <h1 key={key++} className="mb-4 mt-2 text-[26px] font-bold tracking-tight" style={{ color: 'var(--wh100)' }}>
          {renderInline(line.slice(2), `${key}`)}
        </h1>,
      );
      i++;
      continue;
    }
    if (line.startsWith('## ')) {
      blocks.push(
        <h2
          key={key++}
          className="mb-3 mt-8 border-t pt-6 text-[20px] font-bold tracking-tight first:mt-0 first:border-0 first:pt-0"
          style={{ color: 'var(--wh100)', borderColor: 'var(--bg700)' }}
        >
          {renderInline(line.slice(3), `${key}`)}
        </h2>,
      );
      i++;
      continue;
    }
    if (line.startsWith('### ')) {
      blocks.push(
        <h3 key={key++} className="mb-2 mt-5 text-[15px] font-semibold" style={{ color: 'var(--wh100)' }}>
          {renderInline(line.slice(4), `${key}`)}
        </h3>,
      );
      i++;
      continue;
    }

    if (line.trim() === '---') {
      blocks.push(<div key={key++} className="my-6 h-px" style={{ background: 'var(--bg700)' }} />);
      i++;
      continue;
    }

    if (line.startsWith('> ')) {
      const quoteLines: string[] = [];
      while (i < lines.length && lines[i].startsWith('> ')) {
        quoteLines.push(lines[i].slice(2));
        i++;
      }
      blocks.push(
        <blockquote
          key={key++}
          className="mb-4 rounded-r-lg border-l-2 px-4 py-2 text-[13px] leading-relaxed"
          style={{ borderColor: 'var(--primary)', background: 'var(--bg800)', color: 'var(--bg100)' }}
        >
          {quoteLines.map((l, li) => (
            <p key={li}>{renderInline(l, `${key}-${li}`)}</p>
          ))}
        </blockquote>,
      );
      continue;
    }

    if (/^-\s+/.test(line)) {
      const items: string[] = [];
      while (i < lines.length && /^-\s+/.test(lines[i])) {
        items.push(lines[i].replace(/^-\s+/, ''));
        i++;
      }
      blocks.push(
        <ul key={key++} className="mb-4 list-disc space-y-1 pl-5 text-[14px] leading-relaxed" style={{ color: 'var(--bg100)' }}>
          {items.map((it, ii) => (
            <li key={ii}>{renderInline(it, `${key}-${ii}`)}</li>
          ))}
        </ul>,
      );
      continue;
    }

    if (/^\d+\.\s+/.test(line)) {
      const items: string[] = [];
      while (i < lines.length && /^\d+\.\s+/.test(lines[i])) {
        items.push(lines[i].replace(/^\d+\.\s+/, ''));
        i++;
      }
      blocks.push(
        <ol key={key++} className="mb-4 list-decimal space-y-1 pl-5 text-[14px] leading-relaxed" style={{ color: 'var(--bg100)' }}>
          {items.map((it, ii) => (
            <li key={ii}>{renderInline(it, `${key}-${ii}`)}</li>
          ))}
        </ol>,
      );
      continue;
    }

    if (line.trim() === '') {
      i++;
      continue;
    }

    blocks.push(
      <p key={key++} className="mb-4 text-[14px] leading-relaxed" style={{ color: 'var(--bg100)' }}>
        {renderInline(line, `${key}`)}
      </p>,
    );
    i++;
  }

  return <div>{blocks}</div>;
}

export default MarkdownLite;
