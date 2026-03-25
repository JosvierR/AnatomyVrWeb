import type { BodySystemId } from "@/data/systems";
import { REALISTIC_SKIN_GLTF_URL } from "@/constants";
import { AnatomySkin } from "./AnatomySkin";
import { ProceduralOrgans } from "./ProceduralOrgans";

type Props = {
  activeSystem: BodySystemId | "all";
  selectedId: string | null;
  hoveredId: string | null;
  onSelect: (id: string) => void;
  onHover: (id: string | null) => void;
  showLabels: boolean;
  showSkin: boolean;
  skinUrl?: string;
  skinOpacity?: number;
};

/**
 * Silueta corporal (GLB realista) + órganos con materiales físicos sobre el mismo espacio.
 */
export function AnatomyScene({
  activeSystem,
  selectedId,
  hoveredId,
  onSelect,
  onHover,
  showLabels,
  showSkin,
  skinUrl = REALISTIC_SKIN_GLTF_URL,
  skinOpacity = 0.2,
}: Props) {
  return (
    <group position={[0, -0.9, 0]}>
      {showSkin && <AnatomySkin url={skinUrl} opacity={skinOpacity} />}
      <ProceduralOrgans
        activeSystem={activeSystem}
        selectedId={selectedId}
        hoveredId={hoveredId}
        onSelect={onSelect}
        onHover={onHover}
        showLabels={showLabels}
      />
    </group>
  );
}
