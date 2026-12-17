import type { ReactNode } from 'react';

export default function PageHeader({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <div className="relative overflow-hidden bg-petrol-deep text-white">
      <div aria-hidden="true" className="dot-grid absolute inset-0" />
      <div className="wrap relative py-16 md:py-24">
        <h1 className="max-w-4xl text-4xl font-bold leading-[1.08] tracking-[-0.02em] sm:text-5xl">{title}</h1>
        {children && <div className="mt-6 max-w-prose text-lg leading-relaxed text-white/75 sm:text-xl">{children}</div>}
      </div>
    </div>
  );
}
