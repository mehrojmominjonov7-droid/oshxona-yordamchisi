import { fridgeKeyFor, INGREDIENT_MAP } from "./ingredients";
import type { Recipe, RecipeSummary, Step } from "./types";

const API = "https://www.themealdb.com/api/json/v1/1/";

type RawMeal = Record<string, string | null>;

async function get(path: string): Promise<RawMeal[]> {
  const res = await fetch(API + path);
  if (!res.ok) throw new Error("Tarmoq xatosi");
  const json = (await res.json()) as { meals: RawMeal[] | null | string };
  return Array.isArray(json.meals) ? json.meals : [];
}

export const AREA_UZ: Record<string, string> = {
  American: "Amerika", British: "Britaniya", Canadian: "Kanada", Chinese: "Xitoy", Croatian: "Xorvat", Dutch: "Golland",
  Egyptian: "Misr", Filipino: "Filippin", French: "Fransuz", Greek: "Yunon", Indian: "Hind", Irish: "Irland",
  Italian: "Italyan", Jamaican: "Yamayka", Japanese: "Yapon", Kenyan: "Keniya", Malaysian: "Malayziya", Mexican: "Meksika",
  Moroccan: "Marokash", Polish: "Polyak", Portuguese: "Portugal", Russian: "Rus", Spanish: "Ispan", Thai: "Tailand",
  Tunisian: "Tunis", Turkish: "Turk", Ukrainian: "Ukrain", Vietnamese: "Vyetnam", Australian: "Avstraliya",
  Argentinian: "Argentina", Saudi: "Saudiya", Syrian: "Suriya", Algerian: "Jazoir", Norwegian: "Norveg",
  Venezulan: "Venesuela", Uruguayan: "Urugvay", Slovakian: "Slovak",
};

export const CATEGORY_UZ: Record<string, string> = {
  Beef: "Mol go'shti", Chicken: "Tovuq", Dessert: "Shirinlik", Lamb: "Qo'y go'shti", Miscellaneous: "Turli",
  Pasta: "Makaron", Seafood: "Dengiz mahsuloti", Side: "Garnir", Starter: "Gazak", Vegan: "Vegan",
  Vegetarian: "Vegetarian", Breakfast: "Nonushta", Goat: "Echki go'shti",
};

/** Pork is left out: most of our audience doesn't eat it. */
export const HIDDEN_CATEGORIES = ["Pork"];

const uzArea = (a?: string | null) => (a ? (AREA_UZ[a] ?? a) : undefined);
const uzCat = (c?: string | null) => (c ? (CATEGORY_UZ[c] ?? c) : undefined);

function toSummary(m: RawMeal, extra: Partial<RecipeSummary> = {}): RecipeSummary {
  const s: RecipeSummary = { id: "g-" + (m["idMeal"] ?? ""), source: "global", title: m["strMeal"] ?? "", image: m["strMealThumb"] ?? "", ...extra };
  const cuisine = uzArea(m["strArea"]);
  const category = uzCat(m["strCategory"]);
  if (cuisine) s.cuisine = cuisine;
  if (category) s.category = category;
  return s;
}

function parseSteps(text: string): Step[] {
  const lines = text
    .split(/\r?\n+/)
    .map((l) => l.replace(/^\s*(step\s*\d+[:.)]?|\d+[.)])\s*/i, "").trim())
    .filter((l) => l.length > 3);
  const chunks = lines.length > 1 ? lines : text.split(/(?<=\.)\s+(?=[A-Z])/).filter((l) => l.trim().length > 3);
  return chunks.map((t) => {
    const m = t.match(/(\d+)\s*(?:-|to)?\s*(\d+)?\s*(?:min|mins|minute|minutes)\b/i);
    const hr = t.match(/(\d+)\s*(?:hour|hours|hr)\b/i);
    const minutes = m ? Number(m[2] ?? m[1]) : hr ? Number(hr[1]) * 60 : undefined;
    return minutes && minutes > 0 && minutes <= 300 ? { text: t, minutes } : { text: t };
  });
}

function toRecipe(m: RawMeal): Recipe {
  const ingredients = [];
  for (let i = 1; i <= 20; i++) {
    const name = (m[`strIngredient${i}`] ?? "").trim();
    if (!name) continue;
    const key = fridgeKeyFor(name);
    const measure = (m[`strMeasure${i}`] ?? "").trim();
    ingredients.push(key ? { name, measure, key } : { name, measure });
  }
  const r: Recipe = { ...toSummary(m), ingredients, steps: parseSteps(m["strInstructions"] ?? "") };
  const yt = m["strYoutube"];
  if (yt) r.youtube = yt;
  return r;
}

export async function searchByName(q: string) {
  return (await get("search.php?s=" + encodeURIComponent(q))).map((m) => toSummary(m));
}

export async function filterByIngredient(fridgeKey: string) {
  const term = INGREDIENT_MAP[fridgeKey]?.filter;
  if (!term) return [];
  return (await get("filter.php?i=" + encodeURIComponent(term.replace(/ /g, "_")))).map((m) => toSummary(m));
}

export async function filterBy(kind: "c" | "a", value: string) {
  const extra = kind === "c" ? { category: uzCat(value) ?? value } : { cuisine: uzArea(value) ?? value };
  return (await get(`filter.php?${kind}=` + encodeURIComponent(value))).map((m) => toSummary(m, extra));
}

export async function listOf(kind: "c" | "a") {
  const rows = await get(`list.php?${kind}=list`);
  return rows
    .map((r) => (kind === "c" ? r["strCategory"] : r["strArea"]) ?? "")
    .filter((v) => v && v !== "Unknown" && !HIDDEN_CATEGORIES.includes(v));
}

export async function lookup(globalId: string): Promise<Recipe | null> {
  const rows = await get("lookup.php?i=" + encodeURIComponent(globalId.replace(/^g-/, "")));
  return rows[0] ? toRecipe(rows[0]) : null;
}

export async function randomMeal(): Promise<RecipeSummary | null> {
  const rows = await get("random.php");
  return rows[0] ? toSummary(rows[0]) : null;
}

/** Union of meals for each selected fridge item, most-matching first. */
export async function byFridge(fridge: string[]) {
  const terms = [...new Set(fridge.map((f) => INGREDIENT_MAP[f]?.filter).filter(Boolean))].slice(0, 5);
  const keys = fridge.filter((f, i) => terms.includes(INGREDIENT_MAP[f]?.filter ?? "") && fridge.findIndex((g) => INGREDIENT_MAP[g]?.filter === INGREDIENT_MAP[f]?.filter) === i);
  const lists = await Promise.all(keys.map((k) => filterByIngredient(k).catch(() => [])));
  const map = new Map<string, { meal: RecipeSummary; hits: number }>();
  for (const list of lists) for (const meal of list) {
    const e = map.get(meal.id);
    if (e) e.hits++;
    else map.set(meal.id, { meal, hits: 1 });
  }
  return [...map.values()].sort((a, b) => b.hits - a.hits).slice(0, 24).map((e) => ({ ...e.meal, hits: e.hits }));
}

export function youtubeEmbed(url: string) {
  const m = url.match(/(?:v=|youtu\.be\/|embed\/)([\w-]{11})/);
  return m ? `https://www.youtube.com/embed/${m[1]}` : null;
}

export function youtubeSearch(title: string) {
  return "https://www.youtube.com/results?search_query=" + encodeURIComponent(title + " retsept");
}
