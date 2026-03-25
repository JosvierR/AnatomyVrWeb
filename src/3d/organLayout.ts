import type { BodySystemId } from "@/data/systems";

/** Posiciones aproximadas para un cuerpo estilizado (metros). */
export type OrganLayout = {
  id: string;
  system: BodySystemId;
  position: [number, number, number];
  scale: [number, number, number];
  shape: "box" | "sphere" | "capsule";
  color: string;
};

export const ORGAN_LAYOUT: OrganLayout[] = [
  {
    id: "brain",
    system: "nervioso",
    position: [0, 1.55, 0.08],
    scale: [0.22, 0.18, 0.24],
    shape: "sphere",
    color: "#a78bfa",
  },
  {
    id: "skull",
    system: "oseo",
    position: [0, 1.52, 0.05],
    scale: [0.26, 0.22, 0.28],
    shape: "box",
    color: "#cbd5e1",
  },
  {
    id: "spinal_cord",
    system: "nervioso",
    position: [0, 1.05, -0.06],
    scale: [0.06, 0.55, 0.06],
    shape: "capsule",
    color: "#c4b5fd",
  },
  {
    id: "spine",
    system: "oseo",
    position: [0, 1.05, -0.02],
    scale: [0.14, 0.58, 0.12],
    shape: "box",
    color: "#94a3b8",
  },
  {
    id: "lungs",
    system: "circulatorio",
    position: [0, 1.18, 0.12],
    scale: [0.42, 0.32, 0.22],
    shape: "box",
    color: "#fb7185",
  },
  {
    id: "heart",
    system: "circulatorio",
    position: [0.08, 1.12, 0.14],
    scale: [0.14, 0.14, 0.12],
    shape: "sphere",
    color: "#f43f5e",
  },
  {
    id: "liver",
    system: "digestivo",
    position: [-0.12, 0.95, 0.12],
    scale: [0.22, 0.14, 0.18],
    shape: "box",
    color: "#22c55e",
  },
  {
    id: "stomach",
    system: "digestivo",
    position: [0.05, 0.88, 0.14],
    scale: [0.16, 0.12, 0.14],
    shape: "sphere",
    color: "#4ade80",
  },
  {
    id: "intestines",
    system: "digestivo",
    position: [0, 0.72, 0.12],
    scale: [0.28, 0.2, 0.2],
    shape: "sphere",
    color: "#16a34a",
  },
  {
    id: "kidneys",
    system: "circulatorio",
    position: [-0.18, 0.95, -0.05],
    scale: [0.1, 0.14, 0.08],
    shape: "sphere",
    color: "#e11d48",
  },
  {
    id: "femur",
    system: "oseo",
    position: [0.12, 0.45, 0.02],
    scale: [0.1, 0.45, 0.1],
    shape: "capsule",
    color: "#64748b",
  },
  {
    id: "biceps",
    system: "muscular",
    position: [0.32, 1.15, 0.08],
    scale: [0.1, 0.22, 0.1],
    shape: "capsule",
    color: "#f87171",
  },
  {
    id: "quadriceps",
    system: "muscular",
    position: [0.14, 0.55, 0.12],
    scale: [0.16, 0.28, 0.14],
    shape: "box",
    color: "#ef4444",
  },
];
