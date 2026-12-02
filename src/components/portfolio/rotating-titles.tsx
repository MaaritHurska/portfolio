import { Pause, Play } from "lucide-react";
import { useEffect, useState } from "react";

const TYPE_MS = 75;
const DELETE_MS = 35;
const HOLD_MS = 1700;
const GAP_MS = 300;

/** Types each role out letter by letter, holds it, deletes it, then moves on. */
export function RotatingTitles({ titles }: { titles: readonly string[] }) {
  const [index, setIndex] = useState(0);
  const [count, setCount] = useState(titles[0]?.length ?? 0);
  const [deleting, setDeleting] = useState(false);
  const [playing, setPlaying] = useState(false);

  const current = titles[index] ?? "";

  // Decided after mount: the server cannot read the visitor's motion setting.
  useEffect(() => {
    setPlaying(!window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  useEffect(() => {
    if (!playing) return;
    let delay: number;
    let step: () => void;
    if (!deleting && count >= current.length) {
      delay = HOLD_MS;
      step = () => setDeleting(true);
    } else if (deleting && count <= 0) {
      delay = GAP_MS;
      step = () => {
        setDeleting(false);
        setIndex((i) => (i + 1) % titles.length);
      };
    } else {
      delay = deleting ? DELETE_MS : TYPE_MS;
      step = () => setCount((c) => c + (deleting ? -1 : 1));
    }
    const id = setTimeout(step, delay);
    return () => clearTimeout(id);
  }, [playing, count, deleting, current.length, titles.length]);

  function toggle() {
    if (playing) {
      // Stopping always leaves a whole word on screen.
      setCount(current.length);
      setDeleting(false);
    }
    setPlaying((p) => !p);
  }

  return (
    <div className="flex items-center gap-3">
      <p className="min-w-0 font-serif text-3xl italic text-forest sm:text-4xl">
        <span className="sr-only">{titles.join(", ")}</span>
        <span aria-hidden="true" className="inline-flex min-h-[1.3em] items-center">
          <span data-testid="rotating-title">{current.slice(0, count)}</span>
          <span className="caret-blink ml-1 inline-block h-[1em] w-[3px] rounded-full bg-peach" />
        </span>
      </p>
      <button
        type="button"
        onClick={toggle}
        aria-label={playing ? "Pysäytä vaihtuvat tittelit" : "Jatka vaihtuvia titteleitä"}
        className="inline-flex size-9 shrink-0 items-center justify-center rounded-full bg-card text-forest transition-colors hover:bg-sage/30"
      >
        {playing ? <Pause className="size-4" /> : <Play className="size-4" />}
      </button>
    </div>
  );
}
