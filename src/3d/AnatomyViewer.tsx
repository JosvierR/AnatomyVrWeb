import { Suspense } from "react";
import * as THREE from "three";
import { Canvas } from "@react-three/fiber";
import {
  OrbitControls,
  Environment,
  ContactShadows,
  PerspectiveCamera,
} from "@react-three/drei";
import type { BodySystemId } from "@/data/systems";
import { AnatomyScene } from "./AnatomyScene";
import { GltfAnatomy } from "./GltfAnatomy";

type Props = {
  activeSystem: BodySystemId | "all";
  selectedId: string | null;
  hoveredId: string | null;
  onSelectOrgan: (id: string) => void;
  onHoverOrgan: (id: string | null) => void;
  showLabels: boolean;
  /** Modelo GLB propio (sustituye la escena por defecto). */
  gltfUrl: string | null;
  /** Silueta corporal GLB (solo modo por defecto). */
  showSkin: boolean;
  skinOpacity?: number;
};

function Loader() {
  return (
    <mesh>
      <sphereGeometry args={[0.2, 16, 16]} />
      <meshStandardMaterial color="#3b82f6" emissive="#1d4ed8" emissiveIntensity={0.4} />
    </mesh>
  );
}

export function AnatomyViewer({
  activeSystem,
  selectedId,
  hoveredId,
  onSelectOrgan,
  onHoverOrgan,
  showLabels,
  gltfUrl,
  showSkin,
  skinOpacity = 0.2,
}: Props) {
  return (
    <div className="relative h-full w-full min-h-[420px] overflow-hidden rounded-2xl border border-surface-border bg-gradient-to-b from-[#0c1018] to-[#06080c] shadow-panel">
      <Canvas
        shadows
        dpr={[1, 2]}
        gl={{
          antialias: true,
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1,
          outputColorSpace: THREE.SRGBColorSpace,
        }}
      >
        <color attach="background" args={["#0a0d12"]} />
        <PerspectiveCamera makeDefault position={[2.4, 1.2, 2.8]} fov={42} />
        <ambientLight intensity={0.38} />
        <directionalLight
          castShadow
          position={[4, 8, 4]}
          intensity={1.15}
          shadow-mapSize-width={2048}
          shadow-mapSize-height={2048}
        />
        <directionalLight position={[-3, 2, -2]} intensity={0.4} color="#a5c4ff" />
        <hemisphereLight args={["#cfe8ff", "#1a1510", 0.35]} />

        <Suspense fallback={<Loader />}>
          {gltfUrl ? (
            <GltfAnatomy
              url={gltfUrl}
              onOrganClick={onSelectOrgan}
              position={[0, -0.2, 0]}
              scale={0.35}
            />
          ) : (
            <AnatomyScene
              activeSystem={activeSystem}
              selectedId={selectedId}
              hoveredId={hoveredId}
              onSelect={onSelectOrgan}
              onHover={onHoverOrgan}
              showLabels={showLabels}
              showSkin={showSkin}
              skinOpacity={skinOpacity}
            />
          )}
          <Environment preset="city" />
          <ContactShadows
            position={[0, -0.9, 0]}
            opacity={0.5}
            scale={12}
            blur={2.2}
            far={5}
          />
        </Suspense>

        <OrbitControls
          enableDamping
          dampingFactor={0.08}
          minDistance={1.2}
          maxDistance={6}
          maxPolarAngle={Math.PI / 2 + 0.15}
          target={[0, 0.35, 0]}
        />
      </Canvas>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 flex justify-center pb-3">
        <p className="rounded-full bg-slate-900/70 px-3 py-1 text-[11px] text-slate-400 ring-1 ring-slate-700/80">
          Arrastra para rotar · Rueda para zoom · Clic en un órgano
        </p>
      </div>
    </div>
  );
}
