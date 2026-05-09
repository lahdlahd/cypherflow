export function SectionHeader({
  kicker,
  title,
  subtitle,
}: {
  kicker: string;
  title: string;
  subtitle: string;
}) {
  return (
    <div>
      <p className="text-xs uppercase tracking-[0.3em] text-slate-400">
        {kicker}
      </p>
      <h2 className="mt-2 text-2xl font-semibold text-slate-50">{title}</h2>
      <p className="mt-2 text-sm text-slate-300">{subtitle}</p>
    </div>
  );
}
