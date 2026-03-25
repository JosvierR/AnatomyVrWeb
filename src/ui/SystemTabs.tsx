import { SYSTEMS } from "@/data/systems";
import type { BodySystemId } from "@/data/systems";

type Props = {
  value: BodySystemId | "all";
  onChange: (v: BodySystemId | "all") => void;
};

export function SystemTabs({ value, onChange }: Props) {
  return (
    <div className="flex flex-wrap gap-2">
      <button
        type="button"
        onClick={() => onChange("all")}
        className={`rounded-full px-3 py-1.5 text-xs font-medium transition ${
          value === "all"
            ? "bg-white text-surface"
            : "bg-slate-800 text-slate-300 hover:bg-slate-700"
        }`}
      >
        Todos
      </button>
      {SYSTEMS.map((s) => (
        <button
          key={s.id}
          type="button"
          onClick={() => onChange(s.id)}
          className={`rounded-full px-3 py-1.5 text-xs font-medium transition ${
            value === s.id
              ? "text-white ring-2 ring-white/30"
              : "bg-slate-800 text-slate-300 hover:bg-slate-700"
          }`}
          style={
            value === s.id
              ? { backgroundColor: s.color }
              : { borderLeft: `3px solid ${s.color}` }
          }
        >
          {s.label}
        </button>
      ))}
    </div>
  );
}
