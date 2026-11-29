import { readFile } from "node:fs/promises";
import path from "node:path";

export interface Slot {
  day: string;
  start: string;
  end: string;
  room: string;
}

const slotsFile = path.join(process.cwd(), "data", "slots.json");

export async function getSlots(): Promise<Slot[]> {
  const raw = await readFile(slotsFile, "utf8");
  return JSON.parse(raw) as Slot[];
}
