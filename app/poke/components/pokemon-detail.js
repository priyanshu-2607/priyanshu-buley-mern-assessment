"use client";

import Chip from "../../components/ui/chip";
import StatPill from "./stat-pill";
import { Tab, TabList } from "../../components/ui/tabs";
import capitalize from "@/app/utils/capitalize";
import formatMeasure from "@/app/utils/formatMeasure";

export default function PokemonDetail({
  detail,
  activeType,
  setActiveType,
  detailLoading,
  detailError,
  selectedPokemon,
  activeTypeContent,
}) {
  return (
    <aside className="rounded-2xl bg-slate-900/80 p-4 shadow-lg ring-1 ring-white/5 backdrop-blur">
      <div className="mb-3 flex items-center justify-between">
        <h2 className="text-lg font-semibold text-slate-100">
          Pokemon details
        </h2>
        {detailLoading && (
          <span className="text-xs text-emerald-200">Loading...</span>
        )}
      </div>

      {!selectedPokemon && (
        <p className="text-sm text-slate-300">
          Select a Pokemon to see its type tabs, game indices, and move totals.
        </p>
      )}

      {detailError && (
        <div className="mt-2 rounded-lg bg-amber-500/20 px-3 py-2 text-sm text-amber-100 ring-1 ring-amber-500/30">
          {detailError}
        </div>
      )}

      {detailLoading && (
        <div className="mt-4 space-y-3">
          <div className="h-5 w-40 animate-pulse rounded bg-slate-700/80" />
          <div className="h-10 w-full animate-pulse rounded bg-slate-700/80" />
          <div className="h-20 w-full animate-pulse rounded bg-slate-700/80" />
        </div>
      )}

      {!detailLoading && detail && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.2em] text-slate-400">
                #{detail.id}
              </p>
              <h3 className="text-2xl font-semibold text-slate-50">
                {capitalize(detail.name)}
              </h3>
            </div>
            <Chip className="text-xs" tone="default">
              Base XP: {detail.base_experience ?? "--"}
            </Chip>
          </div>

          <TabList>
            {detail.types?.map(({ type }) => (
              <Tab
                key={type.name}
                isActive={activeType === type.name}
                onClick={() => setActiveType(type.name)}
              >
                {capitalize(type.name)}
              </Tab>
            ))}
          </TabList>

          {activeTypeContent && (
            <div className="space-y-3 rounded-xl bg-slate-800/70 p-4 ring-1 ring-white/5 transition">
              <div className="flex items-center justify-between text-sm text-slate-300">
                <span>Active type</span>
                <span className="font-semibold text-emerald-200">
                  {capitalize(activeType)}
                </span>
              </div>
              <div className="grid grid-cols-2 gap-3 text-sm text-slate-200">
                <StatPill
                  label="Game indices"
                  value={activeTypeContent.gameIndices}
                />
                <StatPill label="Total moves" value={activeTypeContent.moves} />
                <StatPill
                  label="Height"
                  value={formatMeasure(activeTypeContent.height, "dm")}
                />
                <StatPill
                  label="Weight"
                  value={formatMeasure(activeTypeContent.weight, "hg")}
                />
              </div>
            </div>
          )}

          {!activeTypeContent && (
            <p className="text-sm text-slate-300">
              No type data available for this Pokemon.
            </p>
          )}
        </div>
      )}
    </aside>
  );
}
