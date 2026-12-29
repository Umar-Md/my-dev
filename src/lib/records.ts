import { makeId } from "./storage";
export function upsert<T extends { id: string }>(records: T[], record: T): T[] {
  const id = record.id || makeId();
  const item = { ...record, id };
  return records.some((x) => x.id === id)
    ? records.map((x) => (x.id === id ? item : x))
    : [...records, item];
}
