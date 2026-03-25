import { useMemo, useState } from "react";
import type { OrganRecord } from "@/data/organs";
import type { BodySystemId } from "@/data/systems";

type Props = {
  organs: OrganRecord[];
  selectedId: string | null;
  activeSystem: BodySystemId | "all";
  onSelectOrgan: (id: string) => void;
};

export function Sidebar({
  organs,
  selectedId,
  activeSystem,
  onSelectOrgan,
}: Props) {
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return organs.filter((o) => {
      const inSystem = activeSystem === "all" || o.system === activeSystem;
      if (!inSystem) return false;
      if (!q) return true;
      return (
        o.name.toLowerCase().includes(q) ||
        o.systemLabel.toLowerCase().includes(q) ||
        o.shortDescription.toLowerCase().includes(q)
      );
    });
  }, [organs, query, activeSystem]);

  return (
    <aside className="flex h-full min-h-0 flex-col rounded-2xl border border-surface-border bg-surface-raised/90 shadow-panel backdrop-blur-sm">
      <div className="border-b border-surface-border p-4">
        <h2 className="text-sm font-semibold uppercase tracking-wide text-slate-400">
          Órganos
        </h2>
        <label className="mt-3 block">
          <span className="sr-only">Buscar</span>
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Buscar por nombre o sistema..."
            className="w-full rounded-xl border border-surface-border bg-surface px-3 py-2 text-sm text-slate-100 placeholder:text-slate-600 outline-none ring-accent/0 transition focus:border-accent/60 focus:ring-2 focus:ring-accent/30"
          />
        </label>
      </div>
      <ul className="min-h-0 flex-1 overflow-y-auto p-2">
        {filtered.map((o) => {
          const active = selectedId === o.id;
          return (
            <li key={o.id}>
              <button
                type="button"
                onClick={() => onSelectOrgan(o.id)}
                className={`mb-1 w-full rounded-xl px-3 py-2.5 text-left text-sm transition ${
                  active
                    ? "bg-accent/20 text-white ring-1 ring-accent/50"
                    : "text-slate-300 hover:bg-slate-800/80"
                }`}
              >
                <span className="font-medium">{o.name}</span>
                <span className="mt-0.5 block text-[11px] text-slate-500">
                  {o.systemLabel}
                </span>
              </button>
            </li>
          );
        })}
        {filtered.length === 0 && (
          <li className="px-3 py-6 text-center text-sm text-slate-500">
            No hay resultados para esta búsqueda o sistema.
          </li>
        )}
      </ul>
    </aside>
  );
}
