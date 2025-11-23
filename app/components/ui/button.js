"use client";

const base =
  "inline-flex items-center gap-2 rounded-lg text-sm font-semibold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-300 disabled:cursor-not-allowed";

const variants = {
  primary:
    "bg-emerald-500 text-slate-900 shadow-md hover:bg-emerald-400 disabled:bg-emerald-500/40 disabled:text-slate-200",
  secondary:
    "bg-slate-800 text-slate-100 ring-1 ring-white/10 hover:bg-slate-700 disabled:bg-slate-800/60 disabled:text-slate-500",
  ghost:
    "bg-transparent text-slate-200 hover:bg-slate-800/50 ring-1 ring-transparent hover:ring-white/10 disabled:text-slate-500",
  link:
    "text-emerald-200 underline decoration-emerald-400/60 decoration-dotted underline-offset-4 hover:text-emerald-100 disabled:text-slate-500",
};

export default function Button({
  variant = "primary",
  className = "",
  children,
  type = "button",
  ...props
}) {
  const resolved = `${base} ${variants[variant] || variants.primary} ${className}`;
  return (
    <button className={resolved} type={type} {...props}>
      {children}
    </button>
  );
}
