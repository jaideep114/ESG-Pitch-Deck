type MetricCardProps = {
  value: string;
  label: string;
  detail: string;
};

export function MetricCard({ value, label, detail }: MetricCardProps) {
  return (
    <div className="rounded-lg border border-white/10 bg-graphite/80 p-5">
      <p className="text-3xl font-semibold text-white">{value}</p>
      <p className="mt-2 text-sm font-semibold text-cyan">{label}</p>
      <p className="mt-3 text-sm leading-6 text-steel">{detail}</p>
    </div>
  );
}
