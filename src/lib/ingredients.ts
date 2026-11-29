export type IngredientGroup = { title: string; items: string[] };

export const INGREDIENT_GROUPS: IngredientGroup[] = [
  { title: "Asosiy", items: ["Tuxum", "Kartoshka", "Piyoz", "Sabzi", "Guruch", "Makaron", "Un", "Yog'"] },
  { title: "Go'sht va baliq", items: ["Tovuq go'shti", "Mol go'shti", "Qiyma", "Tovuq qanoti", "Kolbasa"] },
  { title: "Sabzavot va ko'katlar", items: ["Pomidor", "Bodring", "Karam", "Bulg'or qalampiri", "Ko'katlar", "Sarimsoq"] },
  { title: "Sut mahsulotlari", items: ["Pishloq", "Tvorog", "Qatiq/Kefir", "Saryog'", "Sut"] },
];

/** filter: TheMealDB ingredient name for filter.php?i=; match: substrings to find it in an English ingredient list. */
export const INGREDIENT_MAP: Record<string, { filter: string; match: string[] }> = {
  Tuxum: { filter: "eggs", match: ["egg"] },
  Kartoshka: { filter: "potatoes", match: ["potato"] },
  Piyoz: { filter: "onion", match: ["onion", "shallot"] },
  Sabzi: { filter: "carrots", match: ["carrot"] },
  Guruch: { filter: "rice", match: ["rice"] },
  Makaron: { filter: "spaghetti", match: ["pasta", "spaghetti", "penne", "macaroni", "noodle", "linguine", "fettuccine", "tagliatelle"] },
  Un: { filter: "plain flour", match: ["flour"] },
  "Yog'": { filter: "vegetable oil", match: ["oil"] },
  "Tovuq go'shti": { filter: "chicken", match: ["chicken"] },
  "Mol go'shti": { filter: "beef", match: ["beef", "steak"] },
  Qiyma: { filter: "minced beef", match: ["minced", "mince", "ground beef"] },
  "Tovuq qanoti": { filter: "chicken", match: ["wing", "chicken"] },
  Kolbasa: { filter: "sausages", match: ["sausage", "chorizo", "salami"] },
  Pomidor: { filter: "tomatoes", match: ["tomato"] },
  Bodring: { filter: "cucumber", match: ["cucumber"] },
  Karam: { filter: "cabbage", match: ["cabbage"] },
  "Bulg'or qalampiri": { filter: "red pepper", match: ["bell pepper", "red pepper", "green pepper", "yellow pepper"] },
  "Ko'katlar": { filter: "parsley", match: ["parsley", "coriander", "cilantro", "dill", "basil", "herb", "mint"] },
  Sarimsoq: { filter: "garlic", match: ["garlic"] },
  Pishloq: { filter: "cheddar cheese", match: ["cheese", "cheddar", "parmesan", "mozzarella", "feta"] },
  Tvorog: { filter: "ricotta", match: ["ricotta", "cottage", "cream cheese", "quark"] },
  "Qatiq/Kefir": { filter: "greek yogurt", match: ["yogurt", "yoghurt", "kefir", "buttermilk"] },
  "Saryog'": { filter: "butter", match: ["butter"] },
  Sut: { filter: "milk", match: ["milk"] },
};

/** Which fridge item (Uzbek) an English ingredient name corresponds to, if any. */
export function fridgeKeyFor(englishName: string): string | undefined {
  const n = englishName.toLowerCase();
  if (n.includes("butter") && !n.includes("milk")) return "Saryog'";
  for (const [key, m] of Object.entries(INGREDIENT_MAP)) {
    if (key === "Tovuq qanoti") continue;
    if (m.match.some((t) => n.includes(t))) return key;
  }
  return undefined;
}

export function findIngredientInText(text: string): string | undefined {
  const t = text.trim().toLowerCase();
  if (!t) return undefined;
  return Object.keys(INGREDIENT_MAP).find((k) => k.toLowerCase() === t || k.toLowerCase().startsWith(t) && t.length >= 4);
}
