"use client";

const cn = (...classes) => classes.filter(Boolean).join(" ");

export function TabList({ children, className = "" }) {
  return <div className={cn("flex flex-wrap gap-2", className)}>{children}</div>;
}

export function Tab({ isActive, children, className = "", type = "button", ...props }) {
  const base =
    "rounded-full px-3 py-1 text-sm font-medium transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-300";
  const state = isActive
    ? "bg-emerald-500 text-slate-900 shadow-lg"
    : "bg-slate-800 text-slate-200 hover:bg-slate-700";
  return (
    <button className={cn(base, state, className)} type={type} {...props}>
      {children}
    </button>
  );
}
