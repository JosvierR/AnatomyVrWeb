import { useCallback, useMemo, useState } from "react";
import { AnatomyViewer } from "@/3d/AnatomyViewer";
import { Sidebar } from "@/ui/Sidebar";
import { InfoPanel } from "@/ui/InfoPanel";
import { SystemTabs } from "@/ui/SystemTabs";
import { QuizBar } from "@/ui/QuizBar";
import {
  filterOrgansBySystem,
  getOrganById,
  listOrgans,
} from "@/data/organs";
import type { BodySystemId } from "@/data/systems";
import { DEMO_GLTF_URL } from "@/constants";

export default function App() {
  const allOrgans = useMemo(() => listOrgans(), []);
  const [activeSystem, setActiveSystem] = useState<BodySystemId | "all">("all");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [showLabels, setShowLabels] = useState(true);
  const [showSkin, setShowSkin] = useState(true);
  const [quizActive, setQuizActive] = useState(false);
  const [gltfDemo, setGltfDemo] = useState(false);

  const envGltf = import.meta.env.VITE_GLTF_URL?.trim();
  const gltfUrl =
    gltfDemo ? DEMO_GLTF_URL : envGltf && envGltf.length > 0 ? envGltf : null;

  const showSkinLayer = showSkin && !gltfUrl;

  const sidebarOrgans = useMemo(
    () =>
      filterOrgansBySystem(activeSystem).filter((o) => o.id !== "demo"),
    [activeSystem]
  );

  const quizOrgans = useMemo(
    () => allOrgans.filter((o) => o.id !== "demo"),
    [allOrgans]
  );

  const handleSelectOrgan = useCallback((id: string) => {
    setSelectedId(id);
  }, []);

  const handleQuizToggle = useCallback((on: boolean) => {
    setQuizActive(on);
    if (on) setSelectedId(null);
  }, []);

  const selectedOrgan = selectedId ? getOrganById(selectedId) : null;

  return (
    <div className="flex min-h-full flex-col">
      <header className="border-b border-surface-border bg-surface-raised/60 px-6 py-5 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1600px] flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-accent">
              Tutor interactivo
            </p>
            <h1 className="mt-1 text-2xl font-bold tracking-tight text-white md:text-3xl">
              Anatomía humana en 3D
            </h1>
            <p className="mt-2 max-w-xl text-sm text-slate-400">
              Explora sistemas, selecciona órganos en el modelo o en la lista, y
              repasa con el modo quiz.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <label className="flex cursor-pointer items-center gap-2 rounded-xl border border-surface-border bg-surface px-3 py-2 text-xs text-slate-300">
              <input
                type="checkbox"
                checked={showLabels}
                onChange={(e) => setShowLabels(e.target.checked)}
                className="rounded border-slate-600"
              />
              Etiquetas 3D
            </label>
            <label
              className={`flex cursor-pointer items-center gap-2 rounded-xl border px-3 py-2 text-xs ${
                gltfUrl
                  ? "cursor-not-allowed border-slate-700 text-slate-600"
                  : "border-surface-border bg-surface text-slate-300"
              }`}
              title={
                gltfUrl
                  ? "Desactiva el modelo GLB externo o el demo del pato para usar la silueta corporal."
                  : "Avatar humano (GLB de ejemplo three.js) como guía visual."
              }
            >
              <input
                type="checkbox"
                checked={showSkin && !gltfUrl}
                disabled={Boolean(gltfUrl)}
                onChange={(e) => setShowSkin(e.target.checked)}
                className="rounded border-slate-600"
              />
              Silueta corporal realista
            </label>
            <label className="flex cursor-pointer items-center gap-2 rounded-xl border border-surface-border bg-surface px-3 py-2 text-xs text-slate-300">
              <input
                type="checkbox"
                checked={gltfDemo}
                onChange={(e) => setGltfDemo(e.target.checked)}
                className="rounded border-slate-600"
              />
              Demo GLTF (Pato)
            </label>
          </div>
        </div>
        <div className="mx-auto mt-4 max-w-[1600px]">
          <SystemTabs value={activeSystem} onChange={setActiveSystem} />
        </div>
      </header>

      <main className="mx-auto flex w-full max-w-[1600px] flex-1 flex-col gap-4 px-4 py-6 lg:flex-row lg:gap-6">
        <div className="order-2 flex min-h-0 w-full flex-col gap-4 lg:order-1 lg:w-[300px] lg:shrink-0">
          <Sidebar
            organs={sidebarOrgans}
            selectedId={selectedId}
            activeSystem={activeSystem}
            onSelectOrgan={handleSelectOrgan}
          />
        </div>

        <div className="order-1 flex min-h-[480px] flex-1 flex-col gap-4 lg:order-2">
          <AnatomyViewer
            activeSystem={activeSystem}
            selectedId={selectedId}
            hoveredId={hoveredId}
            onSelectOrgan={handleSelectOrgan}
            onHoverOrgan={setHoveredId}
            showLabels={showLabels}
            gltfUrl={gltfUrl}
            showSkin={showSkinLayer}
            skinOpacity={0.2}
          />
          <QuizBar
            organs={quizOrgans}
            active={quizActive}
            onToggle={handleQuizToggle}
            selectedId={selectedId}
            onClearSelection={() => setSelectedId(null)}
          />
        </div>

        <div className="order-3 w-full lg:w-[340px] lg:shrink-0">
          <InfoPanel organ={selectedOrgan ?? null} />
        </div>
      </main>
    </div>
  );
}
