import { useQuery } from "@tanstack/react-query";
import { Check, Clock, Heart, ShoppingCart, Youtube, X } from "lucide-react";
import { toast } from "sonner";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { Skeleton } from "@/components/ui/skeleton";
import { StepTimer } from "@/components/StepTimer";
import { findLocal, missingFor } from "@/lib/local-recipes";
import { lookup, youtubeEmbed, youtubeSearch } from "@/lib/mealdb";
import { useStore } from "@/lib/store";
import type { Recipe } from "@/lib/types";
import { cn } from "@/lib/utils";

export function RecipeDetail() {
  const { opened, openRecipe } = useStore();
  const local = opened?.source === "local" ? findLocal(opened.id) : undefined;
  const q = useQuery({
    queryKey: ["meal", opened?.id],
    queryFn: () => lookup(opened!.id),
    enabled: opened?.source === "global",
    staleTime: Infinity,
  });
  const recipe: Recipe | null | undefined = local ?? (q.data ? { ...q.data, ...(opened?.time ? { time: opened.time } : {}) } : undefined);

  return (
    <Dialog open={!!opened} onOpenChange={(o) => !o && openRecipe(null)}>
      <DialogContent className="max-h-[92dvh] w-[calc(100%-1rem)] max-w-2xl gap-0 overflow-y-auto rounded-3xl border-0 bg-background p-0 [&>button:last-child]:hidden">
        <DialogTitle className="sr-only">{opened?.title ?? "Retsept"}</DialogTitle>
        <DialogDescription className="sr-only">Retsept tafsilotlari</DialogDescription>
        <button type="button" onClick={() => openRecipe(null)} aria-label="Yopish" className="absolute right-3 top-3 z-10 grid size-10 place-items-center rounded-full bg-card/95 shadow-card">
          <X className="size-5" />
        </button>
        {recipe ? <Body recipe={recipe} /> : q.isError ? (
          <p className="p-8 text-center text-muted-foreground">Retseptni yuklab bo'lmadi. Internetni tekshirib, qayta urinib ko'ring.</p>
        ) : (
          <div className="space-y-4 p-5">
            <Skeleton className="aspect-video w-full rounded-2xl" />
            <Skeleton className="h-8 w-2/3" />
            <Skeleton className="h-24 w-full" />
            <Skeleton className="h-40 w-full" />
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}

function Body({ recipe }: { recipe: Recipe }) {
  const { fridge, addShopping, isFavorite, toggleFavorite } = useStore();
  const embed = recipe.youtube ? youtubeEmbed(recipe.youtube) : null;
  const missing = missingFor(recipe, fridge);
  const fav = isFavorite(recipe.id);
  const missingNames = recipe.ingredients.filter((i) => i.key && missing.includes(i.key)).map((i) => i.name);

  return (
    <div>
      {embed ? (
        <div className="aspect-video w-full bg-foreground">
          <iframe src={embed} title={recipe.title} className="h-full w-full" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen />
        </div>
      ) : (
        <div className="relative aspect-video w-full overflow-hidden">
          <img src={recipe.image} alt={recipe.title} className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-linear-to-t from-foreground/70 to-transparent" />
          <a href={youtubeSearch(recipe.title)} target="_blank" rel="noreferrer" className="absolute bottom-4 left-4 inline-flex items-center gap-2 rounded-full bg-youtube px-4 py-2.5 text-sm font-bold text-primary-foreground shadow-warm transition-transform hover:scale-105">
            <Youtube className="size-5" /> YouTube'da videosini ko'rish
          </a>
        </div>
      )}

      <div className="space-y-6 p-5 sm:p-7">
        <div className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-3">
          <div className="min-w-0">
            <div className="mb-2 flex flex-wrap gap-1.5 text-xs font-semibold">
              <span className={cn("rounded-full px-2.5 py-1", recipe.source === "local" ? "bg-primary text-primary-foreground" : "bg-secondary text-secondary-foreground")}>
                {recipe.source === "local" ? "Milliy" : "Dunyo oshxonasi"}
              </span>
              {recipe.cuisine && <span className="rounded-full bg-muted px-2.5 py-1">{recipe.cuisine}</span>}
              {recipe.category && <span className="rounded-full bg-muted px-2.5 py-1">{recipe.category}</span>}
              {recipe.time && <span className="inline-flex items-center gap-1 rounded-full bg-muted px-2.5 py-1"><Clock className="size-3" />{recipe.time} daqiqa</span>}
            </div>
            <h2 className="font-display text-2xl font-extrabold leading-tight sm:text-3xl">{recipe.title}</h2>
          </div>
          <button type="button" onClick={() => toggleFavorite(recipe)} aria-label={fav ? "Sevimlilardan olib tashlash" : "Sevimlilarga qo'shish"} className="grid size-11 shrink-0 place-items-center rounded-full bg-card shadow-card">
            <Heart className={cn("size-5", fav ? "fill-primary text-primary" : "text-muted-foreground")} />
          </button>
        </div>

        {embed && (
          <a href={recipe.youtube} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-sm font-semibold text-youtube hover:underline">
            <Youtube className="size-4" /> YouTube'da ochish
          </a>
        )}

        <section className="rounded-2xl bg-card p-5 shadow-card">
          <h3 className="mb-3 font-display text-lg font-bold">Masalliqlar</h3>
          <ul className="space-y-2">
            {recipe.ingredients.map((ing, i) => {
              const have = ing.key ? fridge.includes(ing.key) : null;
              return (
                <li key={i} className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 text-base">
                  <span className={cn("grid size-6 place-items-center rounded-full border-2", have ? "border-secondary bg-secondary text-secondary-foreground" : have === false ? "border-primary" : "border-border")}>
                    {have && <Check className="size-3.5" />}
                  </span>
                  <span className={cn("min-w-0", have === false && "font-semibold")}>{ing.name}</span>
                  <span className="text-sm text-muted-foreground">{ing.measure}</span>
                </li>
              );
            })}
          </ul>
          {fridge.length > 0 && (
            <p className="mt-3 text-sm text-muted-foreground">
              <span className="font-semibold text-secondary">Yashil</span> — muzlatkichingizda bor, <span className="font-semibold text-primary">to'q sariq</span> — yetishmaydi.
            </p>
          )}
          {missingNames.length > 0 && (
            <button
              type="button"
              onClick={() => {
                const n = addShopping(missingNames);
                toast.success(n ? `${n} ta mahsulot xarid ro'yxatiga qo'shildi` : "Bu mahsulotlar ro'yxatda allaqachon bor");
              }}
              className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-4 py-3 font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
            >
              <ShoppingCart className="size-5" /> Yetishmayotganlarini xarid ro'yxatiga qo'shish ({missingNames.length})
            </button>
          )}
        </section>

        <section>
          <h3 className="mb-3 font-display text-lg font-bold">Tayyorlash bosqichlari</h3>
          <ol className="space-y-4">
            {recipe.steps.map((s, i) => (
              <li key={i} className="grid grid-cols-[auto_minmax(0,1fr)] gap-4">
                <span className="grid size-9 place-items-center rounded-full bg-primary font-display font-bold text-primary-foreground">{i + 1}</span>
                <div className="min-w-0 pt-1">
                  <p className="text-lg leading-relaxed">{s.text}</p>
                  {s.minutes ? <StepTimer minutes={s.minutes} /> : null}
                </div>
              </li>
            ))}
          </ol>
          {recipe.source === "global" && <p className="mt-4 text-sm text-muted-foreground">Dunyo retseptlari asl manbadagi ingliz tilida ko'rsatiladi.</p>}
        </section>
      </div>
    </div>
  );
}
