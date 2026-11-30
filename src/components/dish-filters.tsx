import { DISH_FILTERS, type DishFilter } from "@/lib/recipes";
import { cn } from "@/lib/utils";

export function DishFilters({ value, onChange }: { value: DishFilter; onChange: (v: DishFilter) => void }) {
  return (
    <div className="flex gap-2 overflow-x-auto pb-1" aria-label="Taom turlari">
      {DISH_FILTERS.map((f) => (
        <button key={f} type="button" aria-pressed={value === f} onClick={() => onChange(f)} className={cn("shrink-0 rounded-full border px-4 py-2 text-sm font-semibold transition-colors", value === f ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card hover:border-primary/50")}>
          {f}
        </button>
      ))}
    </div>
  );
}
