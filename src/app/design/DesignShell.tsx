'use client';

import { useSearchParams } from 'next/navigation';
import { ReactNode, Suspense } from 'react';
import GuideLayout from './GuideLayout';

function DesignShellInner({ children }: { children: ReactNode }) {
  const guide = useSearchParams().get('guide');

  if (guide === 'sign-up-flow') {
    return (
      <div
        className="fixed inset-0 z-[100] flex h-dvh w-full flex-col overflow-hidden bg-[var(--bg)]"
        style={{ background: 'var(--bg)' }}
      >
        <div className="flex min-h-0 min-w-0 flex-1 flex-col">{children}</div>
      </div>
    );
  }

  return <GuideLayout>{children}</GuideLayout>;
}

export default function DesignShell({ children }: { children: ReactNode }) {
  return (
    <Suspense fallback={null}>
      <DesignShellInner>{children}</DesignShellInner>
    </Suspense>
  );
}
