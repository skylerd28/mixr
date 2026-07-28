import { useEffect, useMemo, useRef, useState } from "react";
import { cn } from "@/lib/cn";

/** Deterministic PRNG for stable SSR/client bars per track */
function mulberry32(seed: number) {
  return function next() {
    let t = (seed += 0x6d2b79f5);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function hashString(s: string): number {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

const BAR_COUNT = 58;
const MIN_H = 2;
const MAX_H = 22;

/** Organic-looking amplitudes: layered sines + noise + inertia (not a smooth triangle). */
function naturalHeights(seedStr: string): number[] {
  const rnd = mulberry32(hashString(seedStr) || 1);
  const raw: number[] = [];
  let prev = 6 + rnd() * 8;

  for (let i = 0; i < BAR_COUNT; i++) {
    const t = i / (BAR_COUNT - 1);
    const energy = 0.42 + 0.58 * Math.pow(Math.sin(Math.PI * t), 0.55);

    const w1 = Math.sin(t * Math.PI * 14 + rnd() * 4);
    const w2 = Math.sin(t * Math.PI * 27 + rnd() * 3) * 0.55;
    const w3 = Math.sin(t * Math.PI * 41 + rnd() * 5) * 0.32;
    const wiggle = (w1 + w2 + w3) * 0.5 + 0.5;

    const burst = rnd() ** 1.35 * 16;
    const drop = rnd() < 0.07 ? 0.2 + rnd() * 0.35 : 1;
    const inertia = prev * 0.22;

    let h =
      energy * (3 + burst * wiggle * drop) + inertia + (rnd() - 0.5) * 4.5;
    h = Math.max(MIN_H, Math.min(MAX_H, h));
    raw.push(h);
    prev = h * 0.78 + rnd() * 3.5;
  }

  return raw.map((h, i) => {
    const a = raw[i - 1] ?? h;
    const b = raw[i + 1] ?? h;
    return Math.round(h * 0.72 + (a + b) * 0.14);
  });
}

type ReleaseWaveformProps = {
  seed: string;
  /** 0–1 playback progress when this track is active. */
  progress?: number;
  isPlaying?: boolean;
  /** When true, waveform is interactive (scrub / seek). */
  interactive?: boolean;
  onSeek?: (progress: number) => void;
  onScrubStart?: () => void;
  onScrubEnd?: (progress: number) => void;
};

export function ReleaseWaveform({
  seed,
  progress = 0,
  isPlaying = false,
  interactive = false,
  onSeek,
  onScrubStart,
  onScrubEnd,
}: ReleaseWaveformProps) {
  const heights = useMemo(() => naturalHeights(seed), [seed]);
  const rootRef = useRef<HTMLDivElement>(null);
  const scrubbingRef = useRef(false);
  const scrubProgressRef = useRef<number | null>(null);
  const onSeekRef = useRef(onSeek);
  const onScrubEndRef = useRef(onScrubEnd);
  const [scrubProgress, setScrubProgress] = useState<number | null>(null);
  const [tick, setTick] = useState(0);

  onSeekRef.current = onSeek;
  onScrubEndRef.current = onScrubEnd;

  const displayProgress = scrubProgress ?? progress;
  const clamped = Math.max(0, Math.min(1, displayProgress));
  const playheadIndex =
    clamped > 0 ? Math.min(BAR_COUNT - 1, Math.floor(clamped * BAR_COUNT)) : -1;
  const active = isPlaying || clamped > 0 || scrubProgress !== null;

  useEffect(() => {
    if (!isPlaying && scrubProgress === null) return;
    let raf = 0;
    const loop = () => {
      setTick((t) => t + 1);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [isPlaying, scrubProgress]);

  const progressFromClientX = (clientX: number) => {
    const el = rootRef.current;
    if (!el) return 0;
    const rect = el.getBoundingClientRect();
    if (rect.width <= 0) return 0;
    return Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
  };

  useEffect(() => {
    if (!interactive) return;

    const onMove = (e: PointerEvent) => {
      if (!scrubbingRef.current) return;
      const p = progressFromClientX(e.clientX);
      scrubProgressRef.current = p;
      setScrubProgress(p);
      onSeekRef.current?.(p);
    };

    const onUp = () => {
      if (!scrubbingRef.current) return;
      scrubbingRef.current = false;
      const p = scrubProgressRef.current ?? 0;
      scrubProgressRef.current = null;
      setScrubProgress(null);
      onScrubEndRef.current?.(p);
    };

    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    window.addEventListener("pointercancel", onUp);
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onUp);
    };
  }, [interactive]);

  void tick;

  return (
    <div
      ref={rootRef}
      role={interactive ? "slider" : undefined}
      tabIndex={interactive ? 0 : undefined}
      aria-label={interactive ? "Seek in track" : undefined}
      aria-valuemin={interactive ? 0 : undefined}
      aria-valuemax={interactive ? 100 : undefined}
      aria-valuenow={interactive ? Math.round(clamped * 100) : undefined}
      aria-hidden={interactive ? undefined : true}
      className={cn(
        "grid w-full min-w-0 touch-none items-end gap-x-[2px] gap-y-0 sm:gap-x-[2.5px]",
        interactive &&
          "cursor-ew-resize outline-none focus-visible:ring-1 focus-visible:ring-mixr-accent/50"
      )}
      style={{
        gridTemplateColumns: `repeat(${BAR_COUNT}, minmax(0, 1fr))`,
      }}
      onPointerDown={(e) => {
        if (!interactive || !onSeek) return;
        e.preventDefault();
        scrubbingRef.current = true;
        const p = progressFromClientX(e.clientX);
        scrubProgressRef.current = p;
        setScrubProgress(p);
        onScrubStart?.();
        onSeek(p);
      }}
      onKeyDown={(e) => {
        if (!interactive || !onSeek) return;
        const step = e.shiftKey ? 0.1 : 0.03;
        if (e.key === "ArrowRight" || e.key === "ArrowUp") {
          e.preventDefault();
          const next = Math.min(1, clamped + step);
          onSeek(next);
          onScrubEnd?.(next);
        } else if (e.key === "ArrowLeft" || e.key === "ArrowDown") {
          e.preventDefault();
          const next = Math.max(0, clamped - step);
          onSeek(next);
          onScrubEnd?.(next);
        } else if (e.key === "Home") {
          e.preventDefault();
          onSeek(0);
          onScrubEnd?.(0);
        } else if (e.key === "End") {
          e.preventDefault();
          onSeek(1);
          onScrubEnd?.(1);
        }
      }}
    >
      {heights.map((h, i) => {
        const norm = (h - MIN_H) / (MAX_H - MIN_H);
        const played = active && i <= playheadIndex;
        const dist = playheadIndex < 0 ? 99 : Math.abs(i - playheadIndex);
        const nearHead = isPlaying && dist <= 3;
        const bounce =
          nearHead || scrubProgress !== null
            ? 1 +
              Math.sin(tick * 0.22 + i * 0.55) *
                (nearHead ? 0.18 : 0.06) *
                (isPlaying || scrubProgress !== null ? 1 : 0)
            : 1;
        const atPlayhead =
          (isPlaying || scrubProgress !== null) && i === playheadIndex;
        const idleOpacity = 0.42 + norm * 0.52;
        const opacity = !active
          ? idleOpacity
          : played
            ? 0.78 + norm * 0.22
            : 0.2 + norm * 0.16;

        return (
          <span
            key={i}
            className="min-w-0 self-end justify-self-stretch rounded-[1px] bg-mixr-accent will-change-transform"
            style={{
              height: `${Math.max(MIN_H, Math.min(MAX_H + 4, h * bounce))}px`,
              opacity,
              transform: atPlayhead ? "scaleY(1.2)" : undefined,
              transformOrigin: "bottom",
            }}
          />
        );
      })}
    </div>
  );
}
