import { Html } from "@react-three/drei";

type Props = {
  text: string;
  offsetY?: number;
};

/** Etiqueta HTML que sigue al objeto 3D (útil sobre el modelo). */
export function FloatingLabel({ text, offsetY = 0.55 }: Props) {
  return (
    <Html
      center
      distanceFactor={6}
      style={{ pointerEvents: "none" }}
      position={[0, offsetY, 0]}
    >
      <span className="rounded-md bg-slate-900/90 px-2 py-0.5 text-[10px] font-medium text-slate-200 shadow-panel ring-1 ring-slate-600/60">
        {text}
      </span>
    </Html>
  );
}
