"use client";

export default function Chip({ children, className = "", tone = "default" }) {
  const palette = {
    default: "bg-slate-800 text-slate-200 ring-white/10",
    positive: "bg-emerald-500/10 text-emerald-200 ring-emerald-500/30",
    warning: "bg-amber-500/20 text-amber-100 ring-amber-500/30",
  };

  const color = palette[tone] || palette.default;
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold ring-1 ${color} ${className}`}
    >
      {children}
    </span>
  );
}
