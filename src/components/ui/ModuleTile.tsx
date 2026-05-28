import type { LucideIcon } from 'lucide-react';

type ModuleTileProps = {
  title: string;
  description: string;
  icon: LucideIcon;
  active?: boolean;
  onClick?: () => void;
};

export function ModuleTile({ title, description, icon: Icon, active = false, onClick }: ModuleTileProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`group h-full rounded-lg border p-5 text-left transition ${
        active
          ? 'border-cyan/70 bg-cyan/12 shadow-glow'
          : 'border-white/10 bg-white/[0.055] hover:border-esg/60 hover:bg-white/[0.085]'
      }`}
    >
      <div className="flex items-center gap-3">
        <span className="grid h-11 w-11 place-items-center rounded-md border border-white/10 bg-white/5 text-cyan group-hover:text-esg">
          <Icon aria-hidden="true" className="h-5 w-5" />
        </span>
        <h3 className="text-base font-semibold text-white">{title}</h3>
      </div>
      <p className="mt-4 text-sm leading-6 text-steel">{description}</p>
    </button>
  );
}
