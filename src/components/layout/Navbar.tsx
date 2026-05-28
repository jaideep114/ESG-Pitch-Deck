import { Sparkles } from 'lucide-react';
import { CTAButton } from '../ui/CTAButton';

type NavSection = {
  id: string;
  label: string;
};

type NavbarProps = {
  sections: NavSection[];
  activeSection: string;
  activeIndex: number;
};

export function Navbar({ sections, activeSection, activeIndex }: NavbarProps) {
  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-white/10 bg-ink/88 backdrop-blur-2xl">
      <div className="mx-auto flex min-h-16 max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <a href="#hero" className="flex shrink-0 items-center gap-3" aria-label="Df-OS ESG overview">
          <span className="grid h-10 w-10 place-items-center rounded-md border border-cyan/50 bg-cyan/10 text-cyan shadow-glow">
            <Sparkles className="h-5 w-5" aria-hidden="true" />
          </span>
          <span>
            <span className="block text-sm font-semibold tracking-[0.18em] text-white">Df-OS ESG</span>
            <span className="block text-xs text-steel">Manufacturing ESG OS</span>
          </span>
        </a>

        <div className="hidden items-center gap-3 sm:flex">
          <span className="text-xs text-steel">
            {String(activeIndex + 1).padStart(2, '0')} / {String(sections.length).padStart(2, '0')}
          </span>
          <CTAButton href="#partner-model" variant="secondary">
            Book ESG Data Assessment
          </CTAButton>
        </div>
      </div>

      <nav
        className="nav-scrollbar mx-auto flex max-w-7xl gap-1 overflow-x-auto px-4 pb-3 sm:px-6 lg:px-8"
        aria-label="Deck navigation"
      >
        {sections.map((section) => (
          <a
            key={section.id}
            href={`#${section.id}`}
            className={`shrink-0 rounded-md px-3 py-2 text-xs font-semibold transition ${
              activeSection === section.id
                ? 'bg-cyan/13 text-cyan shadow-glow'
                : 'text-steel hover:bg-white/5 hover:text-white'
            }`}
          >
            {section.label}
          </a>
        ))}
        <a
          href="#partner-model"
          className="ml-2 inline-flex min-h-9 shrink-0 items-center rounded-md border border-esg/60 bg-esg/12 px-3 py-2 text-xs font-semibold text-esg transition hover:bg-esg hover:text-ink lg:hidden"
        >
          Book ESG Data Assessment
        </a>
      </nav>
    </header>
  );
}
