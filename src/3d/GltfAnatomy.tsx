import { useLayoutEffect, useMemo } from "react";
import { useGLTF } from "@react-three/drei";
import type { Mesh, Object3D } from "three";

/**
 * Carga un GLTF/GLB y propaga clics por raycasting a `onOrganClick`.
 * Convención: cada malla debe tener `userData.organId` o nombre `ORG_<id>` en Blender.
 * Si ninguna malla tiene id, se asigna `demo` a la primera malla (útil para modelos de prueba).
 */
type Props = {
  url: string;
  onOrganClick: (organId: string) => void;
  position?: [number, number, number];
  scale?: number;
};

function applyOrganIds(root: Object3D) {
  let fallbackAssigned = false;
  root.traverse((obj) => {
    const mesh = obj as Mesh;
    if (!mesh.isMesh) return;
    const fromUserData = mesh.userData?.organId as string | undefined;
    const fromName =
      typeof mesh.name === "string" && mesh.name.startsWith("ORG_")
        ? mesh.name.slice(4)
        : undefined;
    const id = fromUserData ?? fromName;
    if (id) {
      mesh.userData.organId = id;
      return;
    }
    if (!fallbackAssigned) {
      mesh.userData.organId = "demo";
      fallbackAssigned = true;
    }
  });
}

export function GltfAnatomy({
  url,
  onOrganClick,
  position = [0, 0, 0],
  scale = 1,
}: Props) {
  const gltf = useGLTF(url);
  const scene = useMemo(() => gltf.scene.clone(), [gltf.scene]);

  useLayoutEffect(() => {
    applyOrganIds(scene);
  }, [scene]);

  return (
    <primitive
      object={scene}
      position={position}
      scale={scale}
      onClick={(e) => {
        e.stopPropagation();
        let o: Object3D | null = e.object;
        while (o) {
          const id = (o as Mesh).userData?.organId as string | undefined;
          if (id) {
            onOrganClick(id);
            return;
          }
          o = o.parent;
        }
      }}
    />
  );
}
