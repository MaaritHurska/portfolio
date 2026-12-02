import { Pause, Play } from "lucide-react";
import { useEffect, useState } from "react";

export function RotatingTitles({ titles }: { titles: readonly string[] }) {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);

  // Decided after mount: the server cannot read the visitor's motion setting.
  useEffect(() => {
    setPlaying(!window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  useEffect(() => {
    if (!playing) return;
    const id = setInterval(() => setIndex((i) => (i + 1) % titles.length), 2600);
    return () => clearInterval(id);
  }, [playing, titles.length]);

  return (
    <div className="flex items-center gap-3">
      <p className="font-serif text-2xl italic text-foreground sm:text-3xl">
        <span
          key={index}
          data-testid="rotating-title"
          className="inline-block rounded-full bg-peach/35 px-4 py-1 animate-in fade-in slide-in-from-bottom-2 duration-500"
        >
          {titles[index]}
        </span>
      </p>
      <button
        type="button"
        onClick={() => setPlaying((p) => !p)}
        aria-label={playing ? "Pysäytä vaihtuvat tittelit" : "Jatka vaihtuvia titteleitä"}
        className="inline-flex size-9 shrink-0 items-center justify-center rounded-full border border-border bg-background text-forest transition-colors hover:bg-card"
      >
        {playing ? <Pause className="size-4" /> : <Play className="size-4" />}
      </button>
    </div>
  );
}
