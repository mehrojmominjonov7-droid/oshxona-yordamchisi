import { createFileRoute } from "@tanstack/react-router";
import { Search } from "lucide-react";
import { useMemo, useState } from "react";
import { RecipeCard, CardGrid } from "@/components/recipe-card";
import { DishFilters } from "@/components/dish-filters";
import { ALL_RECIPES, missingFor, searchRecipes, type DishFilter } from "@/lib/recipes";
import { useStore } from "@/lib/store";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [{ title: "Taomlar — Nima Pishiray?" }, { name: "description", content: "Milliy va dunyo taomlari retseptlarini o'zbek tilida qidiring." }] }),
  component: Index,
});

function Index() {
  const { fridge } = useStore();
  const [query, setQuery] = useState("");
  const [kind, setKind] = useState<DishFilter>("Barchasi");
  const results = useMemo(() => searchRecipes(query, kind), [query, kind]);
  return (
    <div className="space-y-6">
      <section className="rounded-3xl bg-foreground px-5 py-8 text-background sm:px-8">
        <p className="font-semibold text-primary">{ALL_RECIPES.length} ta retsept</p>
        <h1 className="mt-2 max-w-2xl font-display text-4xl font-extrabold leading-tight sm:text-5xl">Bugun nima pishiramiz?</h1>
        <label className="mt-6 flex items-center gap-3 rounded-2xl bg-background px-4 py-3 text-foreground">
          <Search className="size-5 shrink-0 text-muted-foreground" />
          <span className="sr-only">Taom qidirish</span>
          <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Taom, masalliq yoki davlat nomi…" className="min-w-0 flex-1 bg-transparent outline-hidden" />
        </label>
      </section>
      <DishFilters value={kind} onChange={setKind} />
      <p className="text-sm text-muted-foreground">{results.length} ta taom topildi</p>
      {results.length ? (
        <CardGrid>{results.map(({ recipe }, i) => <RecipeCard key={recipe.id} recipe={recipe} missing={fridge.length ? missingFor(recipe, fridge).length : undefined} priority={i < 3} />)}</CardGrid>
      ) : <p className="rounded-2xl bg-card p-8 text-center text-muted-foreground">Hech narsa topilmadi. Boshqa nom bilan qidirib ko'ring.</p>}
    </div>
  );
}
