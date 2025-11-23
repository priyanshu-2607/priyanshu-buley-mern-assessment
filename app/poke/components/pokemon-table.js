"use client";

import capitalize from "@/app/utils/capitalize";
import Button from "../../components/ui/button";
import Chip from "../../components/ui/chip";

export default function PokemonTable({
  listLoading,
  listError,
  pokemonList,
  PAGE_SIZE,
  page,
  displayPage,
  fetchPokemonDetail,
  retryListFetch,
  startIndex,
  endIndex,
  totalCount,
  isFirstPage,
  isLastPage,
  onPrev,
  onNext,
}) {
  return (
    <section className="lg:col-span-2 rounded-2xl bg-slate-900/80 p-4 shadow-lg ring-1 ring-white/5 backdrop-blur">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
        <Chip tone="positive" className="text-xs">
          Live listing
        </Chip>
        <div className="text-xs font-medium text-slate-200">
          Page {displayPage}
        </div>
      </div>

      <div className="overflow-hidden rounded-xl border border-white/5">
        <table className="min-w-full divide-y divide-white/5 text-sm">
          <thead className="bg-slate-800">
            <tr>
              <th className="px-4 py-3 text-left font-semibold text-slate-200">
                Sr. Number
              </th>
              <th className="px-4 py-3 text-left font-semibold text-slate-200">
                Poke Name
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5 bg-slate-900/70">
            {listLoading &&
              Array.from({ length: PAGE_SIZE }).map((_, index) => (
                <tr key={`skeleton-${index}`} className="animate-pulse">
                  <td className="px-4 py-3">
                    <div className="h-4 w-12 rounded bg-slate-700/80" />
                  </td>
                  <td className="px-4 py-3">
                    <div className="h-4 w-32 rounded bg-slate-700/80" />
                  </td>
                </tr>
              ))}

            {!listLoading && listError && (
              <tr>
                <td
                  colSpan={2}
                  className="px-4 py-6 text-center text-sm text-amber-200"
                >
                  {listError}{" "}
                  <Button
                    onClick={retryListFetch}
                    variant="primary"
                    className="ml-2 rounded-full px-3 py-1 text-xs"
                  >
                    Retry
                  </Button>
                </td>
              </tr>
            )}

            {!listLoading && !listError && pokemonList.length === 0 && (
              <tr>
                <td
                  colSpan={2}
                  className="px-4 py-6 text-center text-sm text-slate-200"
                >
                  No Pokemon found right now. Please try another page.
                </td>
              </tr>
            )}

            {!listLoading &&
              !listError &&
              pokemonList.map((pokemon, index) => (
                <tr
                  key={pokemon.name}
                  className="transition hover:bg-slate-800/60"
                >
                  <td className="px-4 py-3 text-slate-200">
                    {(page - 1) * PAGE_SIZE + index + 1}
                  </td>
                  <td className="px-4 py-3">
                    <Button
                      onClick={() => fetchPokemonDetail(pokemon)}
                      variant="link"
                      className="p-0"
                    >
                      {capitalize(pokemon.name)}
                    </Button>
                  </td>
                </tr>
              ))}
          </tbody>
        </table>
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        <div className="text-xs text-slate-300">
          Showing {totalCount ? `${startIndex}-${endIndex}` : "..."} of{" "}
          {totalCount || "..."} Pokemon
        </div>
        <div className="flex items-center gap-2">
          <Button
            disabled={isFirstPage || listLoading}
            onClick={onPrev}
            variant="secondary"
            className="px-3 py-2"
          >
            Previous
          </Button>
          <Button
            disabled={isLastPage || listLoading}
            onClick={onNext}
            variant="primary"
            className="px-3 py-2"
          >
            Next
          </Button>
        </div>
      </div>
    </section>
  );
}
