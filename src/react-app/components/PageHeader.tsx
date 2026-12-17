import type { ReactNode } from 'react';

export default function PageHeader({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <div className="border-b border-line">
      <div className="wrap py-14 md:py-20">
        <h1 className="max-w-4xl text-4xl font-bold leading-[1.08] tracking-[-0.02em] text-petrol sm:text-5xl">{title}</h1>
        {children && <div className="mt-6 max-w-prose text-lg leading-relaxed text-ink-muted sm:text-xl">{children}</div>}
      </div>
    </div>
  );
}
