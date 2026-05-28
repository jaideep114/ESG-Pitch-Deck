type TimelineStepProps = {
  number: string;
  title: string;
  description: string;
  accent?: 'cyan' | 'green' | 'blue';
};

const accentMap = {
  cyan: 'border-cyan/60 text-cyan',
  green: 'border-esg/60 text-esg',
  blue: 'border-blueedge/70 text-blue-300',
};

export function TimelineStep({ number, title, description, accent = 'cyan' }: TimelineStepProps) {
  return (
    <div className="relative pl-16">
      <div
        className={`absolute left-0 top-0 grid h-11 w-11 place-items-center rounded-md border bg-white/5 font-semibold ${accentMap[accent]}`}
      >
        {number}
      </div>
      <h3 className="text-lg font-semibold text-white">{title}</h3>
      <p className="mt-3 text-sm leading-7 text-steel">{description}</p>
    </div>
  );
}
