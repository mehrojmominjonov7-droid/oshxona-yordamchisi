import { useEffect, useState } from "react";
import { Pause, Play, RotateCcw, Timer } from "lucide-react";
import { toast } from "sonner";

export function StepTimer({ minutes }: { minutes: number }) {
  const total = minutes * 60;
  const [left, setLeft] = useState(total);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (!running) return;
    const t = setInterval(() => {
      setLeft((l) => {
        if (l <= 1) {
          setRunning(false);
          toast.success("Vaqt tugadi! ⏰", { description: `${minutes} daqiqalik taymer tugadi.` });
          return 0;
        }
        return l - 1;
      });
    }, 1000);
    return () => clearInterval(t);
  }, [running, minutes]);

  const started = running || left < total;
  if (!started)
    return (
      <button type="button" onClick={() => setRunning(true)} className="mt-3 inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-2 text-sm font-semibold text-primary transition-colors hover:bg-primary/20">
        <Timer className="size-4" /> {minutes} daqiqa taymerni yoqish
      </button>
    );

  const mm = String(Math.floor(left / 60)).padStart(2, "0");
  const ss = String(left % 60).padStart(2, "0");
  return (
    <div className="mt-3 inline-flex items-center gap-2 rounded-full bg-foreground px-2 py-1.5 text-background">
      <span className="px-2 font-mono text-lg font-bold tabular-nums">{left === 0 ? "Tayyor!" : `${mm}:${ss}`}</span>
      {left > 0 && (
        <button type="button" onClick={() => setRunning((r) => !r)} aria-label={running ? "To'xtatish" : "Davom ettirish"} className="grid size-8 place-items-center rounded-full bg-primary text-primary-foreground">
          {running ? <Pause className="size-4" /> : <Play className="size-4" />}
        </button>
      )}
      <button type="button" onClick={() => { setRunning(false); setLeft(total); }} aria-label="Qaytadan" className="grid size-8 place-items-center rounded-full bg-background/15">
        <RotateCcw className="size-4" />
      </button>
    </div>
  );
}
