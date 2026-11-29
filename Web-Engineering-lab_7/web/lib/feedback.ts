import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";

export interface Feedback {
  id: number;
  name: string;
  message: string;
}

const storePath = path.join(process.cwd(), "data", "feedback.json");

export async function getFeedback(): Promise<Feedback[]> {
  try {
    const raw = await readFile(storePath, "utf8");
    return JSON.parse(raw) as Feedback[];
  } catch {
    return [];
  }
}

export async function addFeedback(name: string, message: string): Promise<void> {
  const list = await getFeedback();
  list.push({ id: Date.now(), name, message });
  await writeFile(storePath, JSON.stringify(list, null, 2));
}
