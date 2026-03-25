import { useMemo, type ReactElement } from "react";
import { RoundedBox } from "@react-three/drei";
import type { BodySystemId } from "@/data/systems";
import { ORGAN_LAYOUT } from "./organLayout";
import { getOrganById } from "@/data/organs";
import { FloatingLabel } from "@/components/FloatingLabel";

type Props = {
  activeSystem: BodySystemId | "all";
  selectedId: string | null;
  hoveredId: string | null;
  onSelect: (id: string) => void;
  onHover: (id: string | null) => void;
  showLabels: boolean;
};

function dimForSystem(
  organSystem: BodySystemId,
  active: BodySystemId | "all"
): number {
  if (active === "all") return 1;
  return organSystem === active ? 1 : 0.2;
}

function organMatProps(
  base: string,
  dim: number,
  isSel: boolean,
  isHover: boolean
) {
  const emissive = isSel || isHover ? base : "#000000";
  const emissiveIntensity = isSel ? 0.45 : isHover ? 0.28 : 0;
  const opacity = Math.min(1, 0.38 + dim * 0.62);
  return {
    color: base,
    emissive,
    emissiveIntensity,
    metalness: 0.06,
    roughness: 0.32,
    clearcoat: 0.35,
    clearcoatRoughness: 0.35,
    transmission: 0.08,
    thickness: 0.35,
    ior: 1.36,
    transparent: true,
    opacity,
  };
}

export function ProceduralOrgans({
  activeSystem,
  selectedId,
  hoveredId,
  onSelect,
  onHover,
  showLabels,
}: Props) {
  const items = useMemo(() => ORGAN_LAYOUT, []);

  return (
    <group>
      {items.map((o) => {
        const organ = getOrganById(o.id);
        const dim = dimForSystem(o.system, activeSystem);
        const isSel = selectedId === o.id;
        const isHover = hoveredId === o.id;
        const base = o.color;
        const matProps = organMatProps(base, dim, isSel, isHover);

        const meshProps = {
          castShadow: true,
          receiveShadow: true,
          renderOrder: 1,
          onPointerOver: (e: { stopPropagation: () => void }) => {
            e.stopPropagation();
            onHover(o.id);
            document.body.style.cursor = "pointer";
          },
          onPointerOut: () => {
            onHover(null);
            document.body.style.cursor = "auto";
          },
          onClick: (e: { stopPropagation: () => void }) => {
            e.stopPropagation();
            onSelect(o.id);
          },
        };

        const showTag =
          showLabels &&
          organ &&
          (selectedId === o.id || hoveredId === o.id);

        let body: ReactElement;
        if (o.shape === "sphere") {
          body = (
            <mesh {...meshProps} userData={{ organId: o.id }}>
              <sphereGeometry args={[0.5, 48, 48]} />
              <meshPhysicalMaterial {...matProps} />
            </mesh>
          );
        } else if (o.shape === "capsule") {
          body = (
            <mesh {...meshProps} userData={{ organId: o.id }}>
              <capsuleGeometry args={[0.5, 1, 12, 24]} />
              <meshPhysicalMaterial {...matProps} />
            </mesh>
          );
        } else {
          body = (
            <RoundedBox
              args={[1, 1, 1]}
              radius={0.14}
              smoothness={5}
              {...meshProps}
              userData={{ organId: o.id }}
            >
              <meshPhysicalMaterial {...matProps} />
            </RoundedBox>
          );
        }

        return (
          <group key={o.id} position={o.position} scale={o.scale}>
            {body}
            {showTag && organ && <FloatingLabel text={organ.name} />}
          </group>
        );
      })}
    </group>
  );
}
