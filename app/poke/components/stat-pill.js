"use client";

export default function StatPill({ label, value }) {
  return (
    <div className="flex items-center justify-between rounded-lg bg-slate-900 px-3 py-2 ring-1 ring-white/5">
      <span className="text-slate-400">{label}</span>
      <span className="font-semibold text-slate-100">{value}</span>
    </div>
  );
}
