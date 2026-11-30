import oshPalov from "@/assets/recipes/osh_palov_fdbbf8ca_0.png.asset.json";
import somsa from "@/assets/recipes/somsa_871c0820_0.png.asset.json";
import lagmon from "@/assets/recipes/lagman_aa4d568d_0.png.asset.json";
import shorva from "@/assets/recipes/shorva_f3543a05_0.png.asset.json";
import mastava from "@/assets/recipes/mastava_60fc32e1_0.png.asset.json";
import chuchvara from "@/assets/recipes/chuchvara_04ac108e_0.png.asset.json";
import qatlama from "@/assets/recipes/qatlama_0277dce3_0.png.asset.json";
import omlet from "@/assets/recipes/omlet_02d6fcaa_0.png.asset.json";
import { LOCAL_RECIPES } from "./local-recipes";
import worldData from "./world-recipes.json";
import type { Recipe } from "./types";

export const DISH_FILTERS = ["Barchasi", "Suyuq ovqat", "Quyuq ovqat", "Xamirli ovqat", "Salat", "Desert"] as const;
export type DishFilter = (typeof DISH_FILTERS)[number];

const n = (name: string, measure = "ta'bga ko'ra") => ({ name, measure });
const national = (r: Omit<Recipe, "source" | "cuisine">): Recipe => ({ ...r, source: "local", cuisine: "O'zbekiston" });

const REPOSITORY_RECIPES: Recipe[] = [
  national({ id: "m-osh", title: "Osh (Palov)", image: oshPalov.url, time: 90, kind: "Quyuq ovqat", youtubeId: "OJUHFispPS0", ingredients: [n("Guruch", "1 kg"), n("Go'sht", "700 g"), n("Sabzi", "1 kg"), n("Piyoz", "2 dona"), n("Yog'", "200 ml")], steps: [{ text: "Yog'da piyozni oltin rang berguncha qovuring." }, { text: "Go'shtni qo'shib qovuring.", minutes: 10 }, { text: "Sabzi va guruchni solib suv quying, past olovda pishiring.", minutes: 40 }] }),
  national({ id: "m-somsa", title: "Somsa", image: somsa.url, time: 60, kind: "Xamirli ovqat", youtubeId: "cUNSCE4Na7c", ingredients: [n("Un", "500 g"), n("Go'sht", "500 g"), n("Piyoz", "3 dona"), n("Yog'", "50 ml")], steps: [{ text: "Xamirni qorib dam bering.", minutes: 30 }, { text: "Go'sht va piyozdan qiyma tayyorlang." }, { text: "Xamirga o'rab, pechda qizarguncha pishiring.", minutes: 25 }] }),
  national({ id: "m-lagmon", title: "Lag'mon", image: lagmon.url, time: 60, kind: "Xamirli ovqat", youtubeId: "kfdZEAnYHGc", ingredients: [n("Un", "500 g"), n("Go'sht", "400 g"), n("Sabzi", "1 dona"), n("Piyoz", "1 dona"), n("Pomidor", "2 dona")], steps: [{ text: "Xamirdan cho'zma lag'mon tayyorlang." }, { text: "Go'sht va sabzavotlarni qovurib qayla qiling.", minutes: 20 }, { text: "Lag'monni qaynatib, qayla bilan torting.", minutes: 5 }] }),
  national({ id: "m-shorva", title: "Qovurma sho'rva", image: shorva.url, time: 75, kind: "Suyuq ovqat", youtubeId: "7kMJFb9PYeQ", ingredients: [n("Go'sht", "500 g"), n("Kartoshka", "4 dona"), n("Sabzi", "2 dona"), n("Piyoz", "1 dona")], steps: [{ text: "Go'shtni qovurib, suv quying va ko'pigini oling.", minutes: 30 }, { text: "Sabzi va piyozni qo'shing.", minutes: 15 }, { text: "Kartoshkani solib pishiring.", minutes: 20 }] }),
  national({ id: "m-mastava", title: "Mastava", image: mastava.url, time: 60, kind: "Suyuq ovqat", youtubeId: "8NwqXKSjmfg", ingredients: [n("Guruch", "150 g"), n("Go'sht", "300 g"), n("Pomidor", "2 dona"), n("Sabzi", "1 dona"), n("Piyoz", "1 dona")], steps: [{ text: "Go'sht va piyozni qovuring.", minutes: 10 }, { text: "Pomidor va sabzini qo'shib suv quying.", minutes: 15 }, { text: "Guruchni solib yumshaguncha pishiring.", minutes: 20 }] }),
  national({ id: "m-chuchvara", title: "Chuchvara", image: chuchvara.url, time: 70, kind: "Xamirli ovqat", youtubeId: "AgULloDnxRg", ingredients: [n("Un", "400 g"), n("Go'sht", "400 g"), n("Piyoz", "2 dona"), n("Tuxum", "1 dona")], steps: [{ text: "Xamirni yupqa qilib yoying." }, { text: "Go'shtli qiymani kichik-kichik qilib tuging." }, { text: "Qaynoq suvda pishiring.", minutes: 8 }] }),
  national({ id: "m-qatlama", title: "Qatlama", image: qatlama.url, time: 45, kind: "Xamirli ovqat", youtubeId: "TmDPUlTIle0", ingredients: [n("Un", "500 g"), n("Tuxum", "1 dona"), n("Yog'", "100 ml"), n("Sut", "250 ml")], steps: [{ text: "Un, tuxum va sutdan xamir qoring." }, { text: "Xamirni yupqa yoyib, yog' surtib qatlang." }, { text: "Tovada ikki tomonini pishiring.", minutes: 10 }] }),
  national({ id: "m-omlet", title: "Tuxumli omlet", image: omlet.url, time: 15, easy: true, kind: "Quyuq ovqat", youtubeId: "Pdx63UAv5Mc", ingredients: [n("Tuxum", "3 dona"), n("Pomidor", "1 dona"), n("Piyoz", "1 dona"), n("Yog'", "1 osh qoshiq")], steps: [{ text: "Piyoz va pomidorni mayda to'g'rang." }, { text: "Tuxumni sabzavotlar bilan aralashtiring." }, { text: "Yog'li tovada pishiring.", minutes: 5 }] }),
];

const WORLD_RECIPES = worldData as Recipe[];

export const ALL_RECIPES: Recipe[] = [...REPOSITORY_RECIPES, ...LOCAL_RECIPES, ...WORLD_RECIPES];

const norm = (s: string) => s.toLocaleLowerCase("uz").replace(/[ʻʼ‘’`']/g, "'").trim();

export function hasIngredient(ingredient: string, fridge: string[]) {
  const a = norm(ingredient);
  return fridge.some((f) => {
    const b = norm(f);
    return b.length > 1 && (a.includes(b) || b.includes(a));
  });
}

export const missingFor = (recipe: Recipe, fridge: string[]) => recipe.ingredients.filter((i) => !hasIngredient(i.name, fridge));
export const findRecipe = (id: string) => ALL_RECIPES.find((r) => r.id === id);

export function searchRecipes(query: string, kind: DishFilter, fridge: string[] = []) {
  const q = norm(query);
  return ALL_RECIPES.filter((r) => kind === "Barchasi" || r.kind === kind)
    .filter((r) => !q || [r.title, r.cuisine, r.kind, ...r.ingredients.map((i) => i.name)].some((v) => norm(v).includes(q)))
    .map((recipe) => ({ recipe, hits: recipe.ingredients.filter((i) => hasIngredient(i.name, fridge)).length }))
    .filter((x) => !fridge.length || x.hits > 0)
    .sort((a, b) => b.hits - a.hits || a.recipe.title.localeCompare(b.recipe.title, "uz"));
}

export const ALL_INGREDIENTS = [...new Set(ALL_RECIPES.flatMap((r) => r.ingredients.map((i) => i.name.replace(/\s*\(.+\)$/, "").trim())))]
  .filter((x) => x.length > 1 && x.length < 40)
  .sort((a, b) => a.localeCompare(b, "uz"));

export const youtubeSearch = (title: string) => "https://www.youtube.com/results?search_query=" + encodeURIComponent(`${title} o'zbekcha retsept`);
