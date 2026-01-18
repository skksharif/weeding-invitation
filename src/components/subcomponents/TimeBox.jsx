// src/components/subcomponents/TimeBox.jsx

export function TimeBox({ label, value }) {
  return (
    <div className="rounded-2xl border border-[#6B1B2A]/10 bg-white/70 px-3 py-4 text-center shadow-sm">
      <div className="text-xl sm:text-2xl md:text-3xl font-bold text-[#3d1e1e] tabular-nums">{value}</div>
      <div className="mt-1 text-[10px] sm:text-xs md:text-sm font-medium tracking-wide text-[#3d1e1e]/60">
        {label}
      </div>
    </div>
  );
}
