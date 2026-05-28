type ProgressSection = {
  id: string;
  label: string;
};

type ProgressIndicatorProps = {
  sections: ProgressSection[];
  activeSection: string;
  scrollProgress: number;
};

export function ProgressIndicator({ sections, activeSection, scrollProgress }: ProgressIndicatorProps) {
  return (
    <aside className="fixed right-4 top-1/2 z-30 hidden -translate-y-1/2 items-center gap-3 lg:flex">
      <div className="relative h-72 w-1 overflow-hidden rounded-full bg-white/10">
        <div
          className="absolute left-0 top-0 w-full rounded-full bg-gradient-to-b from-cyan via-blueedge to-esg transition-all duration-200"
          style={{ height: `${scrollProgress * 100}%` }}
        />
      </div>
      <div className="flex flex-col gap-2">
        {sections.map((section, index) => (
          <a
            key={section.id}
            href={`#${section.id}`}
            aria-label={`Go to ${section.label}`}
            className={`h-2.5 w-2.5 rounded-full border transition ${
              activeSection === section.id
                ? 'scale-125 border-cyan bg-cyan shadow-glow'
                : 'border-white/30 bg-white/10 hover:border-esg hover:bg-esg'
            }`}
            title={`${String(index + 1).padStart(2, '0')} ${section.label}`}
          />
        ))}
      </div>
    </aside>
  );
}
