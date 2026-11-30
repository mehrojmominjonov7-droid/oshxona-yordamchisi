import { Link } from "@tanstack/react-router";
import { ChefHat, Refrigerator, ShoppingCart, UtensilsCrossed } from "lucide-react";
import { useStore } from "@/lib/store";

const TABS = [
  { to: "/", label: "Taomlar", icon: UtensilsCrossed },
  { to: "/muzlatkich", label: "Muzlatkich", icon: Refrigerator },
  { to: "/xarid", label: "Xarid ro'yxati", icon: ShoppingCart },
] as const;

export function AppNav() {
  const { shopping, fridge } = useStore();
  const badge = (to: string) => (to === "/xarid" ? shopping.filter((s) => !s.done).length : to === "/muzlatkich" ? fridge.length : 0);
  return (
    <>
      <header className="sticky top-0 z-30 border-b border-border/60 bg-background/90 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
          <Link to="/" className="flex items-center gap-2"><span className="grid size-9 place-items-center rounded-xl bg-primary text-primary-foreground"><ChefHat className="size-5" /></span><span className="font-display text-xl font-extrabold">Nima Pishiray<span className="text-primary">?</span></span></Link>
          <nav className="hidden gap-1 md:flex" aria-label="Asosiy bo'limlar">{TABS.map((t) => <Link key={t.to} to={t.to} activeOptions={{ exact: true }} className="rounded-full px-4 py-2 text-sm font-semibold text-muted-foreground" activeProps={{ className: "bg-primary/10 !text-primary" }}>{t.label}{badge(t.to) > 0 && <span className="ml-1.5 rounded-full bg-primary px-1.5 text-xs text-primary-foreground">{badge(t.to)}</span>}</Link>)}</nav>
        </div>
      </header>
      <nav aria-label="Pastki bo'limlar" className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-3 border-t border-border bg-card/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-md md:hidden">
        {TABS.map((t) => <Link key={t.to} to={t.to} activeOptions={{ exact: true }} className="relative flex flex-col items-center gap-1 py-2.5 text-xs font-semibold text-muted-foreground" activeProps={{ className: "!text-primary" }}><t.icon className="size-5" />{t.label}{badge(t.to) > 0 && <span className="absolute right-[24%] top-1 rounded-full bg-primary px-1.5 text-[10px] text-primary-foreground">{badge(t.to)}</span>}</Link>)}
      </nav>
    </>
  );
}
