import type { ReactNode } from 'react';

type SectionContainerProps = {
  id: string;
  eyebrow?: string;
  title: string;
  intro?: string;
  children: ReactNode;
  className?: string;
};

export function SectionContainer({
  id,
  eyebrow,
  title,
  intro,
  children,
  className = '',
}: SectionContainerProps) {
  return (
    <section id={id} className={`min-h-screen border-t border-white/8 px-5 py-24 sm:px-8 ${className}`}>
      <div className="mx-auto w-full max-w-7xl">
        <div className="max-w-3xl">
          {eyebrow && (
            <p className="text-xs font-semibold uppercase tracking-[0.32em] text-esg">{eyebrow}</p>
          )}
          <h2 className="mt-4 text-3xl font-semibold leading-tight text-white sm:text-5xl">{title}</h2>
          {intro && <p className="mt-5 text-base leading-8 text-steel sm:text-lg">{intro}</p>}
        </div>
        <div className="mt-12">{children}</div>
      </div>
    </section>
  );
}
