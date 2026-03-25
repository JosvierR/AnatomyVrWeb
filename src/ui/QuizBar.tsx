import { useCallback, useEffect, useState } from "react";
import type { OrganRecord } from "@/data/organs";

type Props = {
  organs: OrganRecord[];
  active: boolean;
  onToggle: (on: boolean) => void;
  selectedId: string | null;
  onClearSelection: () => void;
};

function pickRandom<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)]!;
}

export function QuizBar({
  organs,
  active,
  onToggle,
  selectedId,
  onClearSelection,
}: Props) {
  const [target, setTarget] = useState<OrganRecord | null>(null);
  const [feedback, setFeedback] = useState<"idle" | "correct" | "wrong">("idle");

  const nextQuestion = useCallback(() => {
    if (organs.length === 0) return;
    setFeedback("idle");
    onClearSelection();
    setTarget(pickRandom(organs));
  }, [organs, onClearSelection]);

  useEffect(() => {
    if (!active) {
      setTarget(null);
      setFeedback("idle");
      return;
    }
    if (organs.length === 0) return;
    setFeedback("idle");
    setTarget((t) => t ?? pickRandom(organs));
  }, [active, organs]);

  useEffect(() => {
    if (!active || !target || selectedId === null) return;
    setFeedback(selectedId === target.id ? "correct" : "wrong");
  }, [selectedId, target, active]);

  return (
    <div className="rounded-2xl border border-surface-border bg-surface-raised/80 p-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
            Modo quiz
          </p>
          <p className="text-sm text-slate-300">
            {active && target
              ? `Toca: ${target.name}`
              : "Activa el modo y localiza el órgano indicado en el modelo."}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {active && target && (
            <button
              type="button"
              onClick={nextQuestion}
              className="rounded-xl bg-slate-800 px-3 py-2 text-xs font-medium text-slate-200 ring-1 ring-slate-600 hover:bg-slate-700"
            >
              Otra pregunta
            </button>
          )}
          <button
            type="button"
            onClick={() => onToggle(!active)}
            className={`rounded-xl px-4 py-2 text-xs font-semibold transition ${
              active
                ? "bg-rose-600 text-white hover:bg-rose-500"
                : "bg-emerald-600 text-white hover:bg-emerald-500"
            }`}
          >
            {active ? "Salir del quiz" : "Iniciar quiz"}
          </button>
        </div>
      </div>
      {active && feedback !== "idle" && (
        <p
          className={`mt-3 text-sm font-medium ${
            feedback === "correct" ? "text-emerald-400" : "text-rose-400"
          }`}
        >
          {feedback === "correct" ? "¡Correcto!" : "Ese no es el órgano pedido."}
        </p>
      )}
    </div>
  );
}
