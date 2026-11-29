import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import type { RecipeSummary, ShoppingItem } from "./types";

type Store = {
  fridge: string[];
  toggleFridge: (k: string) => void;
  clearFridge: () => void;
  favorites: RecipeSummary[];
  isFavorite: (id: string) => boolean;
  toggleFavorite: (r: RecipeSummary) => void;
  shopping: ShoppingItem[];
  addShopping: (items: string[]) => number;
  toggleShopping: (id: string) => void;
  removeShopping: (id: string) => void;
  clearDone: () => void;
  opened: RecipeSummary | null;
  openRecipe: (r: RecipeSummary | null) => void;
};

const Ctx = createContext<Store | null>(null);
const KEY = "nima-pishiray-v1";

let counter = 0;
const newId = () => `${Date.now().toString(36)}-${(counter++).toString(36)}`;

export function StoreProvider({ children }: { children: ReactNode }) {
  const [fridge, setFridge] = useState<string[]>([]);
  const [favorites, setFavorites] = useState<RecipeSummary[]>([]);
  const [shopping, setShopping] = useState<ShoppingItem[]>([]);
  const [opened, openRecipe] = useState<RecipeSummary | null>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) {
        const d = JSON.parse(raw) as { fridge?: string[]; favorites?: RecipeSummary[]; shopping?: ShoppingItem[] };
        setFridge(d.fridge ?? []);
        setFavorites(d.favorites ?? []);
        setShopping(d.shopping ?? []);
      }
    } catch {
      /* ignore broken storage */
    }
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (loaded) localStorage.setItem(KEY, JSON.stringify({ fridge, favorites, shopping }));
  }, [loaded, fridge, favorites, shopping]);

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
      favorites,
      isFavorite: (id) => favorites.some((f) => f.id === id),
      toggleFavorite: (r) =>
        setFavorites((f) => (f.some((x) => x.id === r.id) ? f.filter((x) => x.id !== r.id) : [r, ...f])),
      shopping,
      addShopping,
      toggleShopping: (id) => setShopping((s) => s.map((i) => (i.id === id ? { ...i, done: !i.done } : i))),
      removeShopping: (id) => setShopping((s) => s.filter((i) => i.id !== id)),
      clearDone: () => setShopping((s) => s.filter((i) => !i.done)),
      opened,
      openRecipe,
    }),
    [fridge, toggleFridge, favorites, shopping, addShopping, opened],
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useStore() {
  const s = useContext(Ctx);
  if (!s) throw new Error("StoreProvider missing");
  return s;
}
