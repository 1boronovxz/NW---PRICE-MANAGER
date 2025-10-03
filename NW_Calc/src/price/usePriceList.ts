import { useEffect, useMemo, useState } from "react";
import type { Category, PriceDB, PriceItem } from "./types";
import { initialDB } from "./seed";
import { idbGet, idbSet } from "./db";

export function usePriceList() {
  const [db, setDB] = useState<PriceDB | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      const fallback = initialDB();
      const data = (await idbGet()) ?? fallback;
      if (!("schemaVersion" in data)) Object.assign(data, { schemaVersion: 1 });
      setDB(data);
      await idbSet(data);
      setLoading(false);
    })();
  }, []);

  async function persist(next: PriceDB) {
    setDB(next);
    await idbSet(next);
  }

  // Derived
  const categories = useMemo(
    () => (db?.categories ?? []).slice().sort((a, b) => a.order - b.order),
    [db]
  );
  const items = db?.items ?? [];
  const catMap = useMemo(() => Object.fromEntries(categories.map(c => [c.id, c])), [categories]);

  // Mutations
  const addItem = async (x: Omit<PriceItem, "id" | "active" | "updatedAt">) => {
    if (!db) return;
    const next: PriceItem = {
      ...x,
      id: crypto.randomUUID?.() || Math.random().toString(36).slice(2),
      active: true,
      updatedAt: new Date().toISOString(),
    };
    await persist({ ...db, items: [...db.items, next] });
  };

  const updateItem = async (id: string, patch: Partial<PriceItem>) => {
    if (!db) return;
    await persist({
      ...db,
      items: db.items.map(i => (i.id === id ? { ...i, ...patch, updatedAt: new Date().toISOString() } : i)),
    });
  };

  const archiveItem = async (id: string) => updateItem(id, { active: false });
  const restoreItem = async (id: string) => updateItem(id, { active: true });

  return { loading, categories, items, catMap, addItem, updateItem, archiveItem, restoreItem };
}
