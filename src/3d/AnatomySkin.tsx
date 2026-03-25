import { useGLTF } from "@react-three/drei";
import { useLayoutEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import type { Mesh } from "three";
import { REALISTIC_SKIN_GLTF_URL } from "@/constants";

type Props = {
  url: string;
  /** Opacidad de la piel (fantasma); no intercepta clics. */
  opacity?: number;
};

function makeSkinMaterial(std: THREE.Material, opacity: number) {
  const s = std as THREE.MeshStandardMaterial;
  return new THREE.MeshPhysicalMaterial({
    map: s.map ?? undefined,
    normalMap: s.normalMap ?? undefined,
    aoMap: s.aoMap ?? undefined,
    color: s.color?.clone() ?? new THREE.Color(0xffe4d4),
    roughness: 0.48,
    metalness: 0.04,
    transparent: true,
    opacity,
    depthWrite: false,
    side: THREE.DoubleSide,
    clearcoat: 0.12,
    clearcoatRoughness: 0.45,
  });
}

/**
 * Cuerpo humano (GLB) como capa visual; las mallas no participan en raycasting
 * para que los órganos reciban el clic.
 */
export function AnatomySkin({ url, opacity = 0.22 }: Props) {
  const gltf = useGLTF(url);
  const scene = useMemo(() => gltf.scene.clone(true), [gltf.scene]);
  const lastFittedId = useRef<string | null>(null);

  useLayoutEffect(() => {
    if (lastFittedId.current === scene.uuid) return;
    lastFittedId.current = scene.uuid;
    scene.updateMatrixWorld(true);
    const box = new THREE.Box3().setFromObject(scene);
    const size = new THREE.Vector3();
    const center = new THREE.Vector3();
    box.getSize(size);
    box.getCenter(center);
    const targetH = 1.78;
    const s = targetH / Math.max(size.y, 1e-6);
    scene.scale.setScalar(s);
    scene.position.set(-center.x * s, -center.y * s, -center.z * s);
  }, [scene]);

  useLayoutEffect(() => {
    scene.traverse((obj) => {
      const mesh = obj as Mesh;
      if (!mesh.isMesh) return;
      mesh.raycast = () => {};
      mesh.renderOrder = -2;

      if (mesh.userData.skinShellReady) {
        const mats = Array.isArray(mesh.material)
          ? mesh.material
          : [mesh.material];
        mats.forEach((m) => {
          if (m instanceof THREE.MeshPhysicalMaterial) {
            m.opacity = opacity;
            m.transparent = true;
          }
        });
        return;
      }

      mesh.userData.skinShellReady = true;
      const m = mesh.material;
      if (Array.isArray(m)) {
        mesh.material = m.map((mat) => makeSkinMaterial(mat, opacity));
      } else {
        mesh.material = makeSkinMaterial(m, opacity);
      }
    });
  }, [scene, opacity]);

  return <primitive object={scene} />;
}

useGLTF.preload(REALISTIC_SKIN_GLTF_URL);
