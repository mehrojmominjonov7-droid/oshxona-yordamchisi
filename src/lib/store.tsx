import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import type { ShoppingItem } from "./types";

type Store = {
  fridge: string[];
  toggleFridge: (k: string) => void;
  clearFridge: () => void;
  shopping: ShoppingItem[];
  addShopping: (items: string[]) => number;
  toggleShopping: (id: string) => void;
  removeShopping: (id: string) => void;
  clearDone: () => void;
  opened: string | null;
  openRecipe: (id: string | null) => void;
};

const Ctx = createContext<Store | null>(null);
const KEY = "nima-pishiray-v1";

let counter = 0;
const newId = () => `${Date.now().toString(36)}-${(counter++).toString(36)}`;

export function StoreProvider({ children }: { children: ReactNode }) {
  const [fridge, setFridge] = useState<string[]>([]);
  const [shopping, setShopping] = useState<ShoppingItem[]>([]);
  const [opened, openRecipe] = useState<string | null>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) {
        const d = JSON.parse(raw) as { fridge?: string[]; shopping?: ShoppingItem[] };
        setFridge(d.fridge ?? []);
        setShopping(d.shopping ?? []);
      }
    } catch {
      /* ignore broken storage */
    }
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (loaded) localStorage.setItem(KEY, JSON.stringify({ fridge, shopping }));
  }, [loaded, fridge, shopping]);

  const toggleFridge = useCallback((k: string) => setFridge((f) => (f.includes(k) ? f.filter((x) => x !== k) : [...f, k])), []);
  const addShopping = useCallback(
    (items: string[]) => {
      const existing = new Set(shopping.filter((s) => !s.done).map((s) => s.text.toLowerCase()));
      const fresh = items.map((t) => t.trim()).filter((t) => t && !existing.has(t.toLowerCase()));
      if (fresh.length) setShopping((s) => [...s, ...fresh.map((text) => ({ id: newId(), text, done: false }))]);
      return fresh.length;
    },
    [shopping],
  );

  const value = useMemo<Store>(
    () => ({
      fridge,
      toggleFridge,
      clearFridge: () => setFridge([]),
      shopping,
      addShopping,
      toggleShopping: (id) => setShopping((s) => s.map((i) => (i.id === id ? { ...i, done: !i.done } : i))),
      removeShopping: (id) => setShopping((s) => s.filter((i) => i.id !== id)),
      clearDone: () => setShopping((s) => s.filter((i) => !i.done)),
      opened,
      openRecipe,
    }),
    [fridge, toggleFridge, shopping, addShopping, opened],
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useStore() {
  const s = useContext(Ctx);
  if (!s) throw new Error("StoreProvider missing");
  return s;
}
