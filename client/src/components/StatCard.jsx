export default function StatCard({ title, value, icon: Icon, subtitle }) {
  return (
    <div className="soft-card p-5">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-semibold text-slate-500">{title}</p>
          <h3 className="mt-2 text-3xl font-extrabold text-slate-950">{value}</h3>
          {subtitle && <p className="mt-1 text-xs text-slate-500">{subtitle}</p>}
        </div>
        {Icon && (
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-violet-100 text-violet-700">
            <Icon size={22} />
          </div>
        )}
      </div>
    </div>
  );
}
