import { Check, Refrigerator, X } from "lucide-react";
import { INGREDIENT_GROUPS } from "@/lib/ingredients";
import { useStore } from "@/lib/store";
import { cn } from "@/lib/utils";

export function FridgeSelector() {
  const { fridge, toggleFridge, clearFridge } = useStore();
  return (
    <section className="rounded-3xl bg-card p-5 shadow-card sm:p-6">
      <div className="mb-4 grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3">
        <div className="flex min-w-0 items-center gap-3">
          <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-herb-soft text-secondary"><Refrigerator className="size-6" /></span>
          <div className="min-w-0">
            <h2 className="font-display text-xl font-bold">Muzlatkichim</h2>
            <p className="text-sm text-muted-foreground">
              {fridge.length ? <><span className="font-bold text-primary">{fridge.length}</span> ta masalliq tanlandi</> : "Uyda bor masalliqlarni tanlang"}
            </p>
          </div>
        </div>
        {fridge.length > 0 && (
          <button type="button" onClick={clearFridge} className="inline-flex shrink-0 items-center gap-1 rounded-full bg-muted px-3 py-1.5 text-sm font-semibold transition-colors hover:bg-destructive/10 hover:text-destructive">
            <X className="size-4" /> Tozalash
          </button>
        )}
      </div>
      <div className="space-y-4">
        {INGREDIENT_GROUPS.map((g) => (
          <div key={g.title}>
            <h3 className="mb-2 text-xs font-bold uppercase tracking-wider text-muted-foreground">{g.title}</h3>
            <div className="flex flex-wrap gap-2">
              {g.items.map((it) => {
                const on = fridge.includes(it);
                return (
                  <button
                    key={it}
                    type="button"
                    aria-pressed={on}
                    onClick={() => toggleFridge(it)}
                    className={cn(
                      "inline-flex items-center gap-1.5 rounded-full border px-3.5 py-2 text-sm font-medium transition-all active:scale-95",
                      on ? "border-secondary bg-secondary text-secondary-foreground shadow-sm" : "border-border bg-background hover:border-secondary/50",
                    )}
                  >
                    {on && <Check className="size-3.5" />} {it}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
