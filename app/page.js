import Link from "next/link";

export default function Home() {
  return (
    <div className="space-y-4 rounded-2xl bg-slate-900/80 p-8 text-slate-100 shadow-lg ring-1 ring-white/5">
      <h1 className="text-3xl font-semibold">Welcome to PokéExplorer</h1>
      <p className="text-sm text-slate-300">
        Head over to the interactive Pokédex to browse Pokémon, paginate
        through the list, and inspect details with type tabs.
      </p>
      <Link
        href="/poke"
        className="inline-flex items-center gap-2 rounded-lg bg-emerald-500 px-4 py-2 text-sm font-semibold text-slate-900 shadow-md transition hover:bg-emerald-400"
      >
        Open Pokédex
      </Link>
    </div>
  );
}
