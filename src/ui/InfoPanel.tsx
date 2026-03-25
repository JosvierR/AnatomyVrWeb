import type { OrganRecord } from "@/data/organs";

type Props = {
  organ: OrganRecord | null;
};

export function InfoPanel({ organ }: Props) {
  return (
    <aside className="flex h-full flex-col rounded-2xl border border-surface-border bg-surface-raised/90 p-5 shadow-panel backdrop-blur-sm">
      <h2 className="text-sm font-semibold uppercase tracking-wide text-slate-400">
        Información
      </h2>
      {!organ ? (
        <p className="mt-4 text-sm leading-relaxed text-slate-500">
          Selecciona un órgano en el modelo 3D o en la lista para ver nombre,
          sistema, descripción y función principal.
        </p>
      ) : (
        <div className="mt-4 flex flex-1 flex-col gap-4 transition-opacity duration-300">
          <div>
            <p className="text-xs font-medium text-slate-500">Órgano</p>
            <p className="text-xl font-semibold text-white">{organ.name}</p>
          </div>
          <div>
            <p className="text-xs font-medium text-slate-500">Sistema</p>
            <p className="text-sm text-slate-200">{organ.systemLabel}</p>
          </div>
          <div>
            <p className="text-xs font-medium text-slate-500">Resumen</p>
            <p className="text-sm leading-relaxed text-slate-300">
              {organ.shortDescription}
            </p>
          </div>
          <div>
            <p className="text-xs font-medium text-slate-500">Función principal</p>
            <p className="text-sm leading-relaxed text-slate-300">
              {organ.mainFunction}
            </p>
          </div>
        </div>
      )}
    </aside>
  );
}
