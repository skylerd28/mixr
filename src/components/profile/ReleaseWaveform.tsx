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
    // soft “energy” bias — still lets edges breathe (not a single peak)
    const energy = 0.42 + 0.58 * Math.pow(Math.sin(Math.PI * t), 0.55);

    // multi-frequency wiggle (song-like variation)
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

  // tiny neighbor blend: keeps spikes readable without turning into a bell curve
  return raw.map((h, i) => {
    const a = raw[i - 1] ?? h;
    const b = raw[i + 1] ?? h;
    return Math.round(h * 0.72 + (a + b) * 0.14);
  });
}

export function ReleaseWaveform({ seed }: { seed: string }) {
  const heights = naturalHeights(seed);

  return (
    <div
      className="grid w-full min-w-0 items-end gap-x-[2px] gap-y-0 sm:gap-x-[2.5px]"
      style={{
        gridTemplateColumns: `repeat(${BAR_COUNT}, minmax(0, 1fr))`,
      }}
      aria-hidden
    >
      {heights.map((h, i) => {
        const norm = (h - MIN_H) / (MAX_H - MIN_H);
        const opacity = 0.42 + norm * 0.52;
        return (
          <span
            key={i}
            className="min-w-0 self-end justify-self-stretch rounded-[1px] bg-mixr-accent"
            style={{
              height: `${h}px`,
              opacity,
            }}
          />
        );
      })}
    </div>
  );
}
