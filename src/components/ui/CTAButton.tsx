import { ArrowRight } from 'lucide-react';
import type { ReactNode } from 'react';

type CTAButtonProps = {
  children: ReactNode;
  href: string;
  variant?: 'primary' | 'secondary';
};

export function CTAButton({ children, href, variant = 'primary' }: CTAButtonProps) {
  const styles =
    variant === 'primary'
      ? 'border-cyan/70 bg-cyan/15 text-cyan shadow-glow hover:bg-cyan hover:text-ink'
      : 'border-white/15 bg-white/5 text-white hover:border-esg/70 hover:text-esg';

  return (
    <a
      href={href}
      className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-md border px-5 text-sm font-semibold transition ${styles}`}
    >
      <span>{children}</span>
      <ArrowRight aria-hidden="true" className="h-4 w-4" />
    </a>
  );
}
