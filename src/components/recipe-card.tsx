import type { ReactNode } from "react";
import { AlertCircle, CheckCircle2, Clock } from "lucide-react";
import { useStore } from "@/lib/store";
import type { Recipe } from "@/lib/types";
import { cn } from "@/lib/utils";

export function RecipeCard({ recipe, missing, hits, priority }: { recipe: Recipe; missing?: number | undefined; hits?: number; priority?: boolean }) {
  const { openRecipe } = useStore();
  return (
    <article className="overflow-hidden rounded-2xl bg-card shadow-card transition-transform hover:-translate-y-1">
      <button type="button" onClick={() => openRecipe(recipe.id)} className="block w-full text-left" aria-label={`${recipe.title} retseptini ochish`}>
        <div className="h-28 w-full overflow-hidden sm:h-32"><img src={recipe.image} alt={recipe.title} loading={priority ? "eager" : "lazy"} className="h-full w-full object-cover" /></div>
        <div className="space-y-2 p-4">
          <div className="flex flex-wrap gap-1.5 text-xs font-semibold">
            <span className={cn("rounded-full px-2.5 py-1", recipe.source === "local" ? "bg-primary text-primary-foreground" : "bg-secondary text-secondary-foreground")}>{recipe.source === "local" ? "Milliy" : "Dunyo"}</span>
            <span className="rounded-full bg-muted px-2.5 py-1">{recipe.kind}</span>
            <span className="inline-flex items-center gap-1 rounded-full bg-muted px-2.5 py-1"><Clock className="size-3" />{recipe.time} daq</span>
          </div>
          <h3 className="line-clamp-2 font-display text-lg font-bold leading-snug">{recipe.title}</h3>
          <p className="text-sm text-muted-foreground">{recipe.cuisine}</p>
          {missing !== undefined && <p className={cn("flex items-center gap-1.5 text-sm font-semibold", missing ? "text-primary" : "text-secondary")}>{missing ? <AlertCircle className="size-4" /> : <CheckCircle2 className="size-4" />}{missing ? `${missing} ta mahsulot yetishmaydi` : "Hammasi bor"}</p>}
          {hits !== undefined && <p className="text-sm text-secondary">{hits} ta mahsulot mos keldi</p>}
        </div>
      </button>
    </article>
  );
}

export function CardGrid({ children }: { children: ReactNode }) {
  return <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">{children}</div>;
}
