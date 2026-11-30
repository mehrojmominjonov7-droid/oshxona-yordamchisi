import { createFileRoute } from "@tanstack/react-router";
import { Check, Copy, Plus, ShoppingCart, Trash2 } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { useStore } from "@/lib/store";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/xarid")({
  head: () => ({ meta: [{ title: "Xarid ro'yxati — Nima Pishiray?" }, { name: "description", content: "Yetishmayotgan mahsulotlar ro'yxati." }] }),
  component: ShoppingPage,
});

function ShoppingPage() {
  const { shopping, addShopping, toggleShopping, removeShopping, clearDone } = useStore();
  const [text, setText] = useState("");
  const copy = async () => {
    const list = shopping.filter((s) => !s.done).map((s) => `• ${s.text}`).join("\n");
    try { await navigator.clipboard.writeText(`🛒 Xarid ro'yxati:\n${list}`); toast.success("Ro'yxat nusxalandi"); } catch { toast.error("Nusxalab bo'lmadi"); }
  };
  return (
    <section className="mx-auto max-w-2xl rounded-3xl bg-card p-5 shadow-card sm:p-7">
      <div className="mb-5 flex items-center gap-3"><span className="grid size-12 place-items-center rounded-2xl bg-primary/10 text-primary"><ShoppingCart className="size-6" /></span><h1 className="font-display text-2xl font-extrabold">Xarid ro'yxati</h1></div>
      <form className="grid grid-cols-[minmax(0,1fr)_auto] gap-2" onSubmit={(e) => { e.preventDefault(); if (addShopping([text])) setText(""); }}>
        <label className="sr-only" htmlFor="shopping-item">Mahsulot nomi</label>
        <input id="shopping-item" value={text} onChange={(e) => setText(e.target.value)} placeholder="Mahsulot qo'shing…" className="min-w-0 rounded-xl border border-border bg-background px-4 py-3 outline-hidden focus:border-primary" />
        <button type="submit" className="inline-flex items-center gap-1 rounded-xl bg-primary px-4 font-semibold text-primary-foreground"><Plus className="size-5" />Qo'shish</button>
      </form>
      <ul className="mt-5 space-y-2">
        {shopping.map((s) => <li key={s.id} className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 rounded-xl bg-background p-3">
          <button type="button" onClick={() => toggleShopping(s.id)} aria-label={s.done ? "Olinmagan deb belgilash" : "Olindi deb belgilash"} className={cn("grid size-7 place-items-center rounded-full border-2", s.done ? "border-secondary bg-secondary text-secondary-foreground" : "border-border")}>{s.done && <Check className="size-4" />}</button>
          <span className={cn("min-w-0 break-words", s.done && "text-muted-foreground line-through")}>{s.text}</span>
          <button type="button" onClick={() => removeShopping(s.id)} aria-label="O'chirish" className="text-muted-foreground"><Trash2 className="size-5" /></button>
        </li>)}
      </ul>
      {!shopping.length && <p className="py-8 text-center text-muted-foreground">Ro'yxat hozircha bo'sh.</p>}
      {shopping.length > 0 && <div className="mt-5 grid gap-2 sm:grid-cols-2"><button type="button" onClick={copy} className="inline-flex items-center justify-center gap-2 rounded-xl bg-secondary px-4 py-3 font-semibold text-secondary-foreground"><Copy className="size-5" />Nusxalash</button><button type="button" onClick={clearDone} className="rounded-xl bg-muted px-4 py-3 font-semibold">Olinganlarni tozalash</button></div>}
    </section>
  );
}
