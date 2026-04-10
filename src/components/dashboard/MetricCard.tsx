interface Props {
  title: string;
  value: string;
}

export default function MetricCard({ title, value }: Props) {
  return (
    <div className="p-5 rounded-xl bg-zinc-800 border border-zinc-700 shadow-sm hover:shadow-md transition">
      <p className="text-sm text-zinc-400 mb-1">
        {title}
      </p>

      <p className="text-2xl font-semibold text-white tracking-tight">
        {value}
      </p>
    </div>
  );
}