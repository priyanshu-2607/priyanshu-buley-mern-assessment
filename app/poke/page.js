"use client";

import { useEffect, useMemo, useState } from "react";
import Chip from "../components/ui/chip";
import PokemonDetail from "./components/pokemon-detail";
import PokemonTable from "./components/pokemon-table";

const PAGE_SIZE = 10;
const API_BASE = "https://pokeapi.co/api/v2/pokemon";

const formatMeasure = (value, unit) =>
  typeof value === "number" ? `${value} ${unit}` : value;

export default function PokePage() {
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(0);
  const [totalCount, setTotalCount] = useState(0);
  const [refreshKey, setRefreshKey] = useState(0);

  const [pokemonList, setPokemonList] = useState([]);
  const [listLoading, setListLoading] = useState(false);
  const [listError, setListError] = useState("");

  const [selectedPokemon, setSelectedPokemon] = useState(null);
  const [detail, setDetail] = useState(null);
  const [detailLoading, setDetailLoading] = useState(false);
  const [detailError, setDetailError] = useState("");
  const [activeType, setActiveType] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    const loadPage = async () => {
      setListLoading(true);
      setListError("");
      try {
        const offset = (page - 1) * PAGE_SIZE;
        const response = await fetch(
          `${API_BASE}?offset=${offset}&limit=${PAGE_SIZE}`,
          { signal: controller.signal }
        );
        if (!response.ok) {
          throw new Error("Unable to reach PokeAPI.");
        }
        const payload = await response.json();
        const total = payload.count || 0;
        const pages = Math.max(1, Math.ceil(total / PAGE_SIZE));
        setTotalCount(total);
        setTotalPages(pages);
        if (page > pages) {
          setPage(pages);
          return;
        }
        setPokemonList(payload.results || []);
      } catch (error) {
        if (error.name === "AbortError") return;
        setListError("Failed to load Pokemon. Please try again.");
      } finally {
        setListLoading(false);
      }
    };

    loadPage();
    return () => controller.abort();
  }, [page, refreshKey]);

  const fetchPokemonDetail = async (pokemon) => {
    setSelectedPokemon(pokemon);
    setDetail(null);
    setDetailError("");
    setActiveType("");
    if (!pokemon?.url) return;

    setDetailLoading(true);
    try {
      const response = await fetch(pokemon.url);
      if (!response.ok) {
        throw new Error("Unable to reach PokeAPI.");
      }
      const payload = await response.json();
      setDetail(payload);
      setActiveType(payload.types?.[0]?.type?.name || "");
    } catch (error) {
      setDetailError("Could not load that Pokemon right now. Please retry.");
    } finally {
      setDetailLoading(false);
    }
  };

  const activeTypeContent = useMemo(() => {
    if (!detail || !activeType) return null;
    return {
      gameIndices: detail.game_indices?.length || 0,
      moves: detail.moves?.length || 0,
      height: detail.height ?? "--",
      weight: detail.weight ?? "--",
    };
  }, [detail, activeType]);

  const isFirstPage = page <= 1;
  const isLastPage = totalPages ? page >= totalPages : false;
  const displayPage = totalPages ? `${page} / ${totalPages}` : "...";
  const startIndex = totalCount ? (page - 1) * PAGE_SIZE + 1 : 0;
  const endIndex = totalCount
    ? Math.min(totalCount, (page - 1) * PAGE_SIZE + pokemonList.length)
    : 0;

  const retryListFetch = () => setRefreshKey((key) => key + 1);

  return (
    <section className="w-full max-w-6xl space-y-6">
      <header className="space-y-2 rounded-2xl bg-slate-900/80 p-6 shadow-lg ring-1 ring-white/5 backdrop-blur">
        <p className="text-sm uppercase tracking-[0.2em] text-amber-200">
          Pokedex Explorer
        </p>
        <div className="flex flex-col gap-2 text-slate-100 md:flex-row md:items-center md:justify-between">
          <h1 className="text-3xl font-semibold">
            Browse Pokemon with instant details
          </h1>
          <Chip tone="positive">Live data via pokeapi.co</Chip>
        </div>
        <p className="max-w-3xl text-sm text-slate-300">
          Paginate through the Pokedex, open any Pokemon to inspect its types,
          moves, and where it appears in the games. Loading states and friendly
          errors keep the experience smooth even when the API slows down.
        </p>
      </header>

      <div className="grid gap-6 lg:grid-cols-3">
        <PokemonTable
          listLoading={listLoading}
          listError={listError}
          pokemonList={pokemonList}
          PAGE_SIZE={PAGE_SIZE}
          page={page}
          displayPage={displayPage}
          fetchPokemonDetail={fetchPokemonDetail}
          retryListFetch={retryListFetch}
          startIndex={startIndex}
          endIndex={endIndex}
          totalCount={totalCount}
          isFirstPage={isFirstPage}
          isLastPage={isLastPage}
          onPrev={() => setPage((prev) => Math.max(1, prev - 1))}
          onNext={() => setPage((prev) => prev + 1)}
        />

        <PokemonDetail
          detail={detail}
          activeType={activeType}
          setActiveType={setActiveType}
          detailLoading={detailLoading}
          detailError={detailError}
          selectedPokemon={selectedPokemon}
          activeTypeContent={activeTypeContent}
          formatMeasure={formatMeasure}
        />
      </div>
    </section>
  );
}
