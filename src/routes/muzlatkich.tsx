import { createFileRoute } from "@tanstack/react-router";
import { Check, Plus, Refrigerator, Search, X } from "lucide-react";
import { useMemo, useState } from "react";
import { CardGrid, RecipeCard } from "@/components/recipe-card";
import { DishFilters } from "@/components/dish-filters";
import { INGREDIENT_GROUPS } from "@/lib/ingredients";
import { ALL_INGREDIENTS, missingFor, searchRecipes, type DishFilter } from "@/lib/recipes";
import { useStore } from "@/lib/store";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/muzlatkich")({
  head: () => ({ meta: [{ title: "Muzlatkich — Nima Pishiray?" }, { name: "description", content: "Uydagi mahsulotlarni tanlang va mos taomlarni toping." }] }),
  component: FridgePage,
});

function FridgePage() {
  const { fridge, toggleFridge, clearFridge } = useStore();
  const [query, setQuery] = useState("");
  const [shown, setShown] = useState(false);
  const [kind, setKind] = useState<DishFilter>("Barchasi");
  const q = query.trim();
  const found = useMemo(() => {
    const list = q ? ALL_INGREDIENTS.filter((x) => x.toLocaleLowerCase("uz").includes(q.toLocaleLowerCase("uz"))).slice(0, 16) : [];
    return q && !list.some((x) => x.toLocaleLowerCase("uz") === q.toLocaleLowerCase("uz")) ? [q, ...list] : list;
  }, [q]);
  const results = useMemo(() => searchRecipes("", kind, fridge), [kind, fridge]);
  const add = (item: string) => { if (!fridge.includes(item)) toggleFridge(item); setQuery(""); setShown(false); };

  return (
    <div className="space-y-6">
      <section className="rounded-3xl bg-card p-5 shadow-card sm:p-7">
        <div className="mb-5 grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3">
          <div className="flex min-w-0 items-center gap-3">
            <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-herb-soft text-secondary"><Refrigerator className="size-6" /></span>
            <div className="min-w-0"><h1 className="font-display text-2xl font-extrabold">Muzlatkichim</h1><p className="text-sm text-muted-foreground">{fridge.length} ta mahsulot tanlandi</p></div>
          </div>
          {fridge.length > 0 && <button type="button" onClick={() => { clearFridge(); setShown(false); }} className="rounded-full bg-muted px-3 py-2 text-sm font-semibold">Tozalash</button>}
        </div>
        <label className="flex items-center gap-3 rounded-2xl border border-border bg-background px-4 py-3">
          <Search className="size-5 shrink-0 text-muted-foreground" /><span className="sr-only">Mahsulot qidirish</span>
          <input value={query} onChange={(e) => setQuery(e.target.value)} onKeyDown={(e) => e.key === "Enter" && q && add(found[0] ?? q)} placeholder="Masalan: tuxum, guruch, baqlajon…" className="min-w-0 flex-1 bg-transparent outline-hidden" />
        </label>
        {found.length > 0 && <div className="mt-3 flex flex-wrap gap-2">{found.map((x) => <button key={x} type="button" onClick={() => add(x)} className="inline-flex items-center gap-1 rounded-full bg-primary/10 px-3 py-2 text-sm font-semibold text-primary"><Plus className="size-4" />{x} — qo'shish</button>)}</div>}
        {fridge.length > 0 && <div className="mt-5 flex flex-wrap gap-2">{fridge.map((x) => <button key={x} type="button" onClick={() => toggleFridge(x)} aria-label={`${x}ni olib tashlash`} className="inline-flex items-center gap-1.5 rounded-full bg-secondary px-3 py-2 text-sm font-semibold text-secondary-foreground">{x}<X className="size-4" /></button>)}</div>}
        <div className="mt-6 space-y-4">
          {INGREDIENT_GROUPS.map((g) => <div key={g.title}><h2 className="mb-2 text-xs font-bold uppercase tracking-wider text-muted-foreground">{g.title}</h2><div className="flex flex-wrap gap-2">{g.items.map((it) => { const on = fridge.includes(it); return <button key={it} type="button" aria-pressed={on} onClick={() => toggleFridge(it)} className={cn("inline-flex items-center gap-1 rounded-full border px-3 py-2 text-sm font-medium", on ? "border-secondary bg-secondary text-secondary-foreground" : "border-border bg-background")}>{on && <Check className="size-4" />}{it}</button>; })}</div></div>)}
        </div>
        {fridge.length > 0 && <button type="button" onClick={() => setShown(true)} className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-primary px-5 py-4 font-bold text-primary-foreground shadow-warm"><Search className="size-5" /> Taomlarni qidirish</button>}
      </section>
      {shown && fridge.length > 0 && (
        <section className="space-y-4">
          <h2 className="font-display text-2xl font-bold">Mos taomlar: {results.length} ta</h2>
          <DishFilters value={kind} onChange={setKind} />
          {results.length ? <CardGrid>{results.map(({ recipe, hits }) => <RecipeCard key={recipe.id} recipe={recipe} hits={hits} missing={missingFor(recipe, fridge).length} />)}</CardGrid> : <p className="rounded-2xl bg-card p-8 text-center text-muted-foreground">Bu turda mos taom topilmadi.</p>}
        </section>
      )}
    </div>
  );
}
