import raw from "./organs.json";
import type { BodySystemId } from "./systems";

export type OrganRecord = {
  id: string;
  name: string;
  system: BodySystemId;
  systemLabel: string;
  shortDescription: string;
  mainFunction: string;
};

const organs = raw as OrganRecord[];

export function getOrganById(id: string): OrganRecord | undefined {
  return organs.find((o) => o.id === id);
}

export function listOrgans(): OrganRecord[] {
  return organs;
}

export function filterOrgansBySystem(
  system: BodySystemId | "all"
): OrganRecord[] {
  if (system === "all") return organs;
  return organs.filter((o) => o.system === system);
}
