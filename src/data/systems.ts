export type BodySystemId =
  | "oseo"
  | "muscular"
  | "nervioso"
  | "circulatorio"
  | "digestivo";

export const SYSTEMS: { id: BodySystemId; label: string; color: string }[] = [
  { id: "oseo", label: "Óseo", color: "#94a3b8" },
  { id: "muscular", label: "Muscular", color: "#f87171" },
  { id: "nervioso", label: "Nervioso", color: "#a78bfa" },
  { id: "circulatorio", label: "Circulatorio", color: "#fb7185" },
  { id: "digestivo", label: "Digestivo", color: "#34d399" },
];
