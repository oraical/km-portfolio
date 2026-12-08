"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { animate, motion, useMotionValue, useReducedMotion, useTransform } from "motion/react";
import { Pause, Play } from "lucide-react";
import { heroThemes, type HeroTheme } from "@/data/themes";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

/**
 * Pendulum hero. A rope swings across the screen; the rope itself is the edge of a diagonal
 * wipe that reveals the next theme (colour, headline and service) behind it.
 *
 * Geometry: the pivot sits PIVOT_H hero-heights above the top edge, so the rope can sweep
 * the whole width. `a` is the normalised swing position (-1..1).
 */
const PIVOT_H = 3;
const BOB_Y = 0.6;
const SWING_MS = 2.3;
const HOLD_MS = 1300;

function Layer({ theme, className, style }: { theme: HeroTheme; className?: string; style?: React.CSSProperties }) {
  return (
    <div
      aria-hidden="true"
      className={cn("absolute inset-0 flex flex-col items-center justify-center px-5 pb-44 pt-16 text-center", className)}
      style={{ background: theme.bg, color: theme.fg, ...style }}
    >
      <p className="mb-6 text-sm font-bold sm:text-base">{theme.label}</p>
      <p className="display text-[clamp(2.5rem,8.4vw,7.5rem)]">
        {theme.lines.map((l) => (
          <span key={l} className="block">{l}</span>
        ))}
      </p>
      <p className="mt-6 max-w-md text-base font-medium sm:text-lg">{theme.sub}</p>
    </div>
  );
}

export function HeroPendulum() {
  const reduced = useReducedMotion();
  const boxRef = useRef<HTMLDivElement>(null);
  const [dims, setDims] = useState({ w: 0, h: 0 });
  const [index, setIndex] = useState(0);
  const [next, setNext] = useState<number | null>(null);
  const [playing, setPlaying] = useState(true);
  const [visible, setVisible] = useState(true);
  const indexRef = useRef(0);
  const dirRef = useRef(1);
  const dimsRef = useRef(dims);
  const a = useMotionValue(0);

  const isPlaying = playing && !reduced;

  useEffect(() => { dimsRef.current = dims; }, [dims]);

  useEffect(() => {
    const el = boxRef.current;
    if (!el) return;
    const measure = () => setDims({ w: el.clientWidth, h: el.clientHeight });
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    const io = new IntersectionObserver(([e]) => setVisible(!!e?.isIntersecting));
    io.observe(el);
    return () => { ro.disconnect(); io.disconnect(); };
  }, []);

  const swingDeg = useCallback(() => {
    const { w, h } = dimsRef.current;
    const pivot = PIVOT_H * h || 1;
    return (Math.atan(w / 2 / pivot) * 180) / Math.PI + 1.5;
  }, []);

  const rotate = useTransform(a, (v) => v * swingDeg());
  const clip = useTransform(a, (v) => {
    const { w, h } = dimsRef.current;
    const t = Math.tan((v * swingDeg() * Math.PI) / 180);
    const pivotY = PIVOT_H * h;
    const x0 = w / 2 + pivotY * t;
    const x1 = w / 2 + (pivotY + h) * t;
    return dirRef.current > 0
      ? `polygon(0px 0px, ${x0}px 0px, ${x1}px ${h}px, 0px ${h}px)`
      : `polygon(${w}px 0px, ${x0}px 0px, ${x1}px ${h}px, ${w}px ${h}px)`;
  });

  // Swing loop
  useEffect(() => {
    if (!isPlaying || !visible || !dims.w) return;
    let cancelled = false;
    const timers: ReturnType<typeof setTimeout>[] = [];
    const controls: { stop: () => void }[] = [];
    const sleep = (ms: number) => new Promise<void>((r) => timers.push(setTimeout(r, ms)));
    const run = async () => {
      let dir = 1;
      const c0 = animate(a, -dir, { duration: 0.9, ease: "easeInOut" });
      controls.push(c0);
      await c0;
      while (!cancelled) {
        const nxt = (indexRef.current + 1) % heroThemes.length;
        dirRef.current = dir;
        setNext(nxt);
        const c = animate(a, dir, { duration: SWING_MS, ease: [0.45, 0.05, 0.55, 0.95] });
        controls.push(c);
        await c;
        if (cancelled) return;
        indexRef.current = nxt;
        setIndex(nxt);
        setNext(null);
        await sleep(HOLD_MS);
        dir = -dir;
      }
    };
    void run();
    return () => {
      cancelled = true;
      timers.forEach(clearTimeout);
      controls.forEach((c) => c.stop());
      setNext(null);
    };
  }, [isPlaying, visible, dims.w, a]);

  const jumpTo = (i: number) => {
    setPlaying(false);
    setNext(null);
    indexRef.current = i;
    setIndex(i);
    animate(a, 0, { duration: 0.5 });
  };

  const base = heroThemes[index]!;
  const overlay = next !== null ? heroThemes[next] : null;
  const pivotPx = PIVOT_H * dims.h;

  return (
    <section aria-label="Introduction" className="relative">
      <h1 className="sr-only">Need a Smarter Digital Solution for Your Business?</h1>

      <div ref={boxRef} className="relative h-[calc(100svh-4rem)] min-h-[620px] overflow-hidden">
        <Layer theme={base} />
        {overlay && (
          <motion.div aria-hidden="true" className="absolute inset-0 will-change-[clip-path]" style={{ clipPath: clip }}>
            <Layer theme={overlay} />
          </motion.div>
        )}

        {/* Rope + bob */}
        {dims.h > 0 && (
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 z-10 w-[2px] -translate-x-1/2 bg-[#16140f]"
            style={{ top: -pivotPx, height: pivotPx + BOB_Y * dims.h, rotate, transformOrigin: "50% 0%" }}
          >
            <span className="absolute bottom-0 left-1/2 grid size-12 -translate-x-1/2 translate-y-1/2 place-items-center rounded-xl bg-[#16140f] text-sm font-black text-white shadow-xl ring-1 ring-white/20">
              KM
            </span>
          </motion.div>
        )}

        {/* Foreground controls */}
        <div className="absolute inset-x-0 bottom-0 z-20 flex flex-col items-center gap-5 px-4 pb-6">
          <div className="flex flex-wrap justify-center gap-3">
            <Link href="/contact" className={buttonVariants({ variant: "primary", size: "lg" })}>Hire Me</Link>
            <Link href="/projects" className={buttonVariants({ variant: "light", size: "lg" })}>Explore My Work</Link>
          </div>

          <div className="flex max-w-full items-center gap-1 rounded-full bg-[#16140f]/95 p-1.5 text-white shadow-lg">
            <button
              type="button"
              onClick={() => setPlaying((p) => !p)}
              aria-label={isPlaying ? "Pause animation" : "Play animation"}
              className="grid size-9 shrink-0 place-items-center rounded-full hover:bg-white/15"
            >
              {isPlaying ? <Pause className="size-4" aria-hidden /> : <Play className="size-4" aria-hidden />}
            </button>
            <div role="group" aria-label="Choose a service to preview" className="flex gap-1 overflow-x-auto">
              {heroThemes.map((t, i) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => jumpTo(i)}
                  aria-pressed={i === index}
                  className={cn(
                    "flex shrink-0 items-center gap-2 rounded-full px-3 py-2 text-xs font-semibold sm:text-sm",
                    i === index ? "bg-white text-[#16140f]" : "hover:bg-white/15",
                  )}
                >
                  <span className="size-2.5 rounded-full" style={{ background: t.bg }} aria-hidden />
                  {t.id === "all" ? "Overview" : t.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
