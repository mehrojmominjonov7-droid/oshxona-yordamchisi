import { Clock, Heart, Globe2, CheckCircle2, AlertCircle } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { useStore } from "@/lib/store";
import type { RecipeSummary } from "@/lib/types";
import { cn } from "@/lib/utils";

export function RecipeCard({ recipe, missing, hits, priority }: { recipe: RecipeSummary; missing?: number; hits?: number; priority?: boolean }) {
  const { openRecipe, isFavorite, toggleFavorite } = useStore();
  const fav = isFavorite(recipe.id);
  return (
    <article className="group relative overflow-hidden rounded-2xl bg-card shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-warm">
      <button type="button" onClick={() => openRecipe(recipe)} className="block w-full text-left" aria-label={recipe.title}>
        <div className="relative aspect-[4/3] overflow-hidden bg-muted">
          <img
            src={recipe.image}
            alt={recipe.title}
            width={944}
            height={704}
            loading={priority ? "eager" : "lazy"}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
            {recipe.time ? (
              <span className="inline-flex items-center gap-1 rounded-full bg-card/95 px-2.5 py-1 text-xs font-semibold text-foreground backdrop-blur-sm">
                <Clock className="size-3.5 text-primary" /> {recipe.time} daq
              </span>
            ) : null}
            {recipe.source === "global" ? (
              <span className="inline-flex items-center gap-1 rounded-full bg-secondary px-2.5 py-1 text-xs font-semibold text-secondary-foreground">
                <Globe2 className="size-3.5" /> Dunyo
              </span>
            ) : (
              <span className="rounded-full bg-primary px-2.5 py-1 text-xs font-semibold text-primary-foreground">Milliy</span>
            )}
          </div>
        </div>
        <div className="space-y-2 p-4 pr-12">
          <h3 className="font-display text-lg font-bold leading-snug text-foreground line-clamp-2">{recipe.title}</h3>
          <div className="flex flex-wrap gap-1.5 text-xs text-muted-foreground">
            {recipe.cuisine && <span className="rounded-md bg-muted px-2 py-0.5">{recipe.cuisine}</span>}
            {recipe.category && <span className="rounded-md bg-muted px-2 py-0.5">{recipe.category}</span>}
            {recipe.easy && <span className="rounded-md bg-herb-soft px-2 py-0.5 text-secondary">Oson</span>}
          </div>
          {missing !== undefined && (
            <p className={cn("flex items-center gap-1.5 text-sm font-semibold", missing === 0 ? "text-secondary" : "text-primary")}>
              {missing === 0 ? <CheckCircle2 className="size-4" /> : <AlertCircle className="size-4" />}
              {missing === 0 ? "100% tayyorlash mumkin" : `${missing} ta mahsulot yetishmaydi`}
            </p>
          )}
          {hits !== undefined && hits > 0 && (
            <p className="flex items-center gap-1.5 text-sm font-semibold text-secondary">
              <CheckCircle2 className="size-4" /> {hits} ta masalliq muzlatkichingizda
            </p>
          )}
        </div>
      </button>
      <button
        type="button"
        onClick={() => toggleFavorite(recipe)}
        aria-label={fav ? "Sevimlilardan olib tashlash" : "Sevimlilarga qo'shish"}
        className="absolute bottom-4 right-3 grid size-9 place-items-center rounded-full bg-muted transition-colors hover:bg-primary/15"
      >
        <Heart className={cn("size-5 transition-transform", fav ? "scale-110 fill-primary text-primary" : "text-muted-foreground")} />
      </button>
    </article>
  );
}

export function CardSkeleton() {
  return (
    <div className="overflow-hidden rounded-2xl bg-card shadow-card">
      <Skeleton className="aspect-[4/3] w-full rounded-none" />
      <div className="space-y-2 p-4">
        <Skeleton className="h-5 w-3/4" />
        <Skeleton className="h-4 w-1/2" />
      </div>
    </div>
  );
}

export function CardGrid({ children }: { children: React.ReactNode }) {
  return <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">{children}</div>;
}
