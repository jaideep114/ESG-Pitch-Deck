type FactoryNetworkSceneProps = {
  label?: string;
};

export function FactoryNetworkScene({ label = 'Enterprise ESG Command Center' }: FactoryNetworkSceneProps) {
  return (
    <div className="command-stage relative min-h-[420px] overflow-hidden rounded-lg border border-white/10 bg-graphite/65">
      <div className="absolute left-1/2 top-1/2 z-20 grid h-40 w-40 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-cyan/60 bg-cyan/14 p-5 text-center shadow-glow backdrop-blur-xl">
        <p className="text-sm font-semibold uppercase tracking-[0.16em] text-white">{label}</p>
      </div>
    </div>
  );
}
