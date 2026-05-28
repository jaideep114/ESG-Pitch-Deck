export function ESGCubeScene() {
  return (
    <div className="relative min-h-[360px] overflow-hidden rounded-lg border border-cyan/20 bg-graphite/60 shadow-glow">
      <div className="absolute left-1/2 top-1/2 h-48 w-48 -translate-x-1/2 -translate-y-1/2 rotate-45 border border-cyan/50 bg-cyan/10 shadow-glow" />
      <div className="absolute left-1/2 top-1/2 h-36 w-36 -translate-x-[42%] -translate-y-[58%] rotate-45 border border-esg/40 bg-esg/10 shadow-green" />
      <p className="absolute bottom-8 left-8 text-xs font-semibold uppercase tracking-[0.24em] text-cyan">
        ESG Intelligence Layer
      </p>
    </div>
  );
}
