import { Check, Clock, ShoppingCart, Youtube, X } from "lucide-react";
import { toast } from "sonner";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { StepTimer } from "@/components/step-timer";
import { findRecipe, hasIngredient, missingFor, youtubeSearch } from "@/lib/recipes";
import { useStore } from "@/lib/store";
import { cn } from "@/lib/utils";

export function RecipeDetail() {
  const { opened, openRecipe, fridge, addShopping } = useStore();
  const recipe = opened ? findRecipe(opened) : undefined;
  const missing = recipe ? missingFor(recipe, fridge) : [];
  return (
    <Dialog open={!!recipe} onOpenChange={(o) => !o && openRecipe(null)}>
      <DialogContent className="max-h-[92dvh] w-[calc(100%-1rem)] max-w-2xl gap-0 overflow-y-auto rounded-3xl border-0 bg-background p-0 [&>button:last-child]:hidden">
        {recipe && <>
          <DialogTitle className="sr-only">{recipe.title}</DialogTitle>
          <DialogDescription className="sr-only">Taom retsepti, video va masalliqlar</DialogDescription>
          <button type="button" onClick={() => openRecipe(null)} aria-label="Yopish" className="absolute right-3 top-3 z-10 grid size-10 place-items-center rounded-full bg-card shadow-card"><X className="size-5" /></button>
          <div className="h-28 w-full overflow-hidden sm:h-32"><img src={recipe.image} alt={recipe.title} className="h-full w-full object-cover" /></div>
          <div className="space-y-6 p-5 sm:p-7">
            <div><div className="mb-2 flex flex-wrap gap-1.5 text-xs font-semibold"><span className="rounded-full bg-muted px-2.5 py-1">{recipe.cuisine}</span><span className="rounded-full bg-muted px-2.5 py-1">{recipe.kind}</span><span className="inline-flex items-center gap-1 rounded-full bg-muted px-2.5 py-1"><Clock className="size-3" />{recipe.time} daqiqa</span></div><h2 className="font-display text-3xl font-extrabold">{recipe.title}</h2></div>
            <section className="space-y-3">
              <h3 className="font-display text-lg font-bold">Video retsept</h3>
              <div className="aspect-video overflow-hidden rounded-2xl bg-foreground">
                {recipe.youtubeId ? <iframe src={`https://www.youtube.com/embed/${recipe.youtubeId}?hl=uz&cc_lang_pref=uz`} title={`${recipe.title} — video retsept`} className="h-full w-full" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen />
                  : <a href={youtubeSearch(recipe.title)} target="_blank" rel="noreferrer" className="flex h-full flex-col items-center justify-center gap-3 p-6 text-center text-background"><Youtube className="size-12 text-youtube" /><span className="font-display text-xl font-bold">O'zbekcha video retseptlarni ko'rish</span><span className="text-sm opacity-80">"{recipe.title} o'zbekcha retsept" bo'yicha YouTube qidiruvi</span></a>}
              </div>
              <a href={youtubeSearch(recipe.title)} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-sm font-semibold text-youtube hover:underline"><Youtube className="size-5" />YouTube'da o'zbekcha retseptni qidirish</a>
            </section>
            <section className="rounded-2xl bg-card p-5 shadow-card">
              <h3 className="mb-3 font-display text-lg font-bold">Masalliqlar</h3>
              <ul className="space-y-2">{recipe.ingredients.map((ing, i) => { const have = hasIngredient(ing.name, fridge); return <li key={i} className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3"><span className={cn("grid size-6 place-items-center rounded-full border-2", have ? "border-secondary bg-secondary text-secondary-foreground" : "border-primary")}>{have && <Check className="size-3.5" />}</span><span className="min-w-0">{ing.name}</span><span className="text-sm text-muted-foreground">{ing.measure}</span></li>; })}</ul>
              <button type="button" onClick={() => { const n = addShopping(missing.map((i) => i.name)); toast.success(n ? `${n} ta mahsulot xarid ro'yxatiga qo'shildi` : "Qo'shiladigan yangi mahsulot yo'q"); }} className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-4 py-3 font-semibold text-primary-foreground"><ShoppingCart className="size-5" />Xaridga qo'shish ({missing.length})</button>
            </section>
            <section><h3 className="mb-3 font-display text-lg font-bold">Tayyorlash bosqichlari</h3><ol className="space-y-4">{recipe.steps.map((s, i) => <li key={i} className="grid grid-cols-[auto_minmax(0,1fr)] gap-4"><span className="grid size-9 place-items-center rounded-full bg-primary font-bold text-primary-foreground">{i + 1}</span><div className="min-w-0 pt-1"><p className="leading-relaxed">{s.text}</p>{s.minutes ? <StepTimer minutes={s.minutes} /> : null}</div></li>)}</ol></section>
          </div>
        </>}
      </DialogContent>
    </Dialog>
  );
}
