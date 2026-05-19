import {
  useCallback,
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { cn } from "@/lib/cn";
import {
  hexToHsv,
  hsvToHex,
  normalizeHex,
  rgbTripletStringToHsv,
} from "@/lib/accentColorSpace";
import {
  PROFILE_ACCENTS,
  rgbForAccentSelection,
  type AccentSelection,
  type ProfileAccentId,
} from "./profileAccents";

function clamp(n: number, min: number, max: number) {
  return Math.min(max, Math.max(min, n));
}

function CustomAccentPopover({
  id: dialogId,
  open,
  accentSelection,
  onCustomAccentChange,
}: {
  id: string;
  open: boolean;
  accentSelection: AccentSelection;
  onCustomAccentChange: (hex: string) => void;
}) {
  const svRef = useRef<HTMLDivElement>(null);
  const hueRef = useRef<HTMLDivElement>(null);
  const [h, setH] = useState(270);
  const [s, setS] = useState(72);
  const [v, setV] = useState(97);
  const [hexDraft, setHexDraft] = useState("#a855f7");
  const hsvRef = useRef({ h: 270, s: 72, v: 97 });
  hsvRef.current = { h, s, v };

  useLayoutEffect(() => {
    if (!open) return;
    const init =
      accentSelection.kind === "custom"
        ? hexToHsv(accentSelection.hex)
        : rgbTripletStringToHsv(rgbForAccentSelection(accentSelection));
    setH(init.h);
    setS(init.s);
    setV(init.v);
    setHexDraft(
      accentSelection.kind === "custom"
        ? accentSelection.hex
        : hsvToHex(init.h, init.s, init.v)
    );
  }, [open, accentSelection]);

  const commitHsv = useCallback(
    (nh: number, ns: number, nv: number) => {
      const hex = hsvToHex(nh, ns, nv);
      setHexDraft(hex);
      onCustomAccentChange(hex);
    },
    [onCustomAccentChange]
  );

  const startSvDrag = useCallback(
    (ev: React.MouseEvent | React.TouchEvent) => {
      const el = svRef.current;
      if (!el) return;
      ev.preventDefault();

      const apply = (clientX: number, clientY: number) => {
        const rect = el.getBoundingClientRect();
        const x = clamp((clientX - rect.left) / rect.width, 0, 1);
        const y = clamp((clientY - rect.top) / rect.height, 0, 1);
        const ns = x * 100;
        const nv = (1 - y) * 100;
        const { h: nh } = hsvRef.current;
        setS(ns);
        setV(nv);
        commitHsv(nh, ns, nv);
      };

      const clientX = "touches" in ev ? ev.touches[0].clientX : ev.clientX;
      const clientY = "touches" in ev ? ev.touches[0].clientY : ev.clientY;
      apply(clientX, clientY);

      const move = (e: MouseEvent | TouchEvent) => {
        const cx =
          "touches" in e && e.touches[0]
            ? e.touches[0].clientX
            : (e as MouseEvent).clientX;
        const cy =
          "touches" in e && e.touches[0]
            ? e.touches[0].clientY
            : (e as MouseEvent).clientY;
        apply(cx, cy);
      };
      const up = () => {
        window.removeEventListener("mousemove", move);
        window.removeEventListener("mouseup", up);
        window.removeEventListener("touchmove", move);
        window.removeEventListener("touchend", up);
      };
      window.addEventListener("mousemove", move);
      window.addEventListener("mouseup", up);
      window.addEventListener("touchmove", move, { passive: false });
      window.addEventListener("touchend", up);
    },
    [commitHsv]
  );

  const startHueDrag = useCallback(
    (ev: React.MouseEvent | React.TouchEvent) => {
      const el = hueRef.current;
      if (!el) return;
      ev.preventDefault();

      const apply = (clientX: number) => {
        const rect = el.getBoundingClientRect();
        const x = clamp((clientX - rect.left) / rect.width, 0, 1);
        const nh = x * 360;
        const { s: ns, v: nv } = hsvRef.current;
        setH(nh);
        commitHsv(nh, ns, nv);
      };

      const clientX = "touches" in ev ? ev.touches[0].clientX : ev.clientX;
      apply(clientX);

      const move = (e: MouseEvent | TouchEvent) => {
        const cx =
          "touches" in e && e.touches[0]
            ? e.touches[0].clientX
            : (e as MouseEvent).clientX;
        apply(cx);
      };
      const up = () => {
        window.removeEventListener("mousemove", move);
        window.removeEventListener("mouseup", up);
        window.removeEventListener("touchmove", move);
        window.removeEventListener("touchend", up);
      };
      window.addEventListener("mousemove", move);
      window.addEventListener("mouseup", up);
      window.addEventListener("touchmove", move, { passive: false });
      window.addEventListener("touchend", up);
    },
    [commitHsv]
  );

  const hueCss = h;
  const pure = `hsl(${hueCss} 100% 50%)`;

  if (!open) return null;

  return (
    <div
      id={dialogId}
      role="dialog"
      aria-label="Custom accent color"
      className={cn(
        "absolute left-1/2 top-[calc(100%+10px)] z-[70] w-[min(240px,calc(100vw-2rem))] -translate-x-1/2",
        "rounded-xl border border-white/15 bg-neutral-950/95 p-3 shadow-2xl shadow-black/50 backdrop-blur-xl"
      )}
      onMouseDown={(e) => e.stopPropagation()}
    >
      <div
        ref={svRef}
        className="relative mb-2.5 h-[120px] w-full cursor-crosshair touch-none overflow-hidden rounded-lg"
        style={{
          background: `
            linear-gradient(to top, #000, transparent),
            linear-gradient(to right, #fff, transparent),
            ${pure}
          `,
        }}
        onMouseDown={startSvDrag}
        onTouchStart={startSvDrag}
      >
        <span
          className="pointer-events-none absolute h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white shadow-md"
          style={{
            left: `${s}%`,
            top: `${100 - v}%`,
          }}
          aria-hidden
        />
      </div>

      <div
        ref={hueRef}
        className="relative mb-3 h-2.5 w-full cursor-pointer touch-none rounded-full"
        style={{
          background:
            "linear-gradient(to right,#f00 0%,#ff0 17%,#0f0 33%,#0ff 50%,#00f 67%,#f0f 83%,#f00 100%)",
        }}
        onMouseDown={startHueDrag}
        onTouchStart={startHueDrag}
      >
        <span
          className="pointer-events-none absolute top-1/2 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white bg-white/90 shadow"
          style={{ left: `${(h / 360) * 100}%` }}
          aria-hidden
        />
      </div>

      <label className="flex items-center gap-2 text-[11px] text-neutral-400">
        <span className="shrink-0 font-medium">Hex</span>
        <input
          type="text"
          value={hexDraft}
          onChange={(e) => setHexDraft(e.target.value)}
          onBlur={() => {
            const n = normalizeHex(hexDraft);
            if (n) {
              const next = hexToHsv(n);
              setH(next.h);
              setS(next.s);
              setV(next.v);
              setHexDraft(n);
              onCustomAccentChange(n);
            } else {
              setHexDraft(hsvToHex(h, s, v));
            }
          }}
          onKeyDown={(e) => {
            if (e.key === "Enter") (e.target as HTMLInputElement).blur();
          }}
          spellCheck={false}
          className="min-w-0 flex-1 rounded-md border border-white/10 bg-black/40 px-2 py-1.5 font-mono text-[12px] text-neutral-100 outline-none focus-visible:border-mixr-accent focus-visible:ring-1 focus-visible:ring-mixr-accent"
          autoCapitalize="none"
          autoCorrect="off"
        />
      </label>
    </div>
  );
}

export function AccentPalette({
  accentSelection,
  onPresetSelect,
  onCustomAccentChange,
}: {
  accentSelection: AccentSelection;
  onPresetSelect: (id: ProfileAccentId) => void;
  onCustomAccentChange: (hex: string) => void;
}) {
  const [customOpen, setCustomOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const customPanelId = useId();

  useEffect(() => {
    if (!customOpen) return;
    const onDown = (e: MouseEvent) => {
      if (rootRef.current?.contains(e.target as Node)) return;
      setCustomOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setCustomOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [customOpen]);

  const selectPreset = (id: ProfileAccentId) => {
    setCustomOpen(false);
    onPresetSelect(id);
  };

  const customSelected = accentSelection.kind === "custom";

  return (
    <div
      className="pointer-events-none fixed inset-x-0 top-3 z-[60] flex justify-center px-4 sm:top-4"
      role="region"
      aria-label="Accent palette"
    >
      <div
        className={cn(
          "pointer-events-auto flex max-w-full flex-col items-center gap-2 rounded-2xl border border-white/10",
          "bg-black/55 px-4 py-3 shadow-2xl shadow-black/40 backdrop-blur-xl sm:flex-row sm:gap-4 sm:px-5 sm:py-3"
        )}
      >
        <div className="text-center sm:text-left">
          <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-mixr-accent">
            Accent palette
          </p>
          <p className="text-[11px] text-neutral-500">
            Choose a theme for your public profile
          </p>
        </div>
        <div
          className="flex items-center gap-2.5 sm:pl-2"
          role="listbox"
          aria-label="Accent colors"
        >
          {PROFILE_ACCENTS.map((a) => {
            const selected =
              accentSelection.kind === "preset" && accentSelection.id === a.id;
            return (
              <button
                key={a.id}
                type="button"
                role="option"
                aria-selected={selected}
                title={a.label}
                onClick={() => selectPreset(a.id)}
                className={cn(
                  "relative flex h-9 w-9 items-center justify-center rounded-full transition",
                  "ring-offset-2 ring-offset-black/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mixr-accent",
                  selected
                    ? "ring-2 ring-white/70 ring-offset-2 ring-offset-black/50"
                    : "ring-1 ring-white/10 hover:ring-white/30"
                )}
              >
                <span
                  className="h-7 w-7 rounded-full shadow-inner shadow-black/40"
                  style={{ backgroundColor: `rgb(${a.rgb})` }}
                />
              </button>
            );
          })}

          <div ref={rootRef} className="relative">
            <button
              type="button"
              role="option"
              aria-haspopup="dialog"
              aria-controls={customOpen ? customPanelId : undefined}
              aria-expanded={customOpen}
              aria-selected={customSelected}
              title="Custom color"
              onClick={() => setCustomOpen((o) => !o)}
              className={cn(
                "relative flex h-9 w-9 items-center justify-center rounded-full transition",
                "ring-offset-2 ring-offset-black/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mixr-accent",
                customSelected && !customOpen
                  ? "ring-2 ring-white/70 ring-offset-2 ring-offset-black/50"
                  : "ring-1 ring-white/10 hover:ring-white/30"
              )}
            >
              <span
                className="absolute inset-[2px] rounded-full"
                style={{
                  background:
                    "conic-gradient(from 0deg,red,#ff0,#0f0,#0ff,#00f,#f0f,red)",
                }}
                aria-hidden
              />
              <span
                className="relative z-[1] h-[22px] w-[22px] rounded-full border border-white/25 shadow-inner shadow-black/50"
                style={{
                  backgroundColor:
                    customSelected && accentSelection.hex
                      ? accentSelection.hex
                      : "rgb(23 23 23)",
                }}
                aria-hidden
              />
            </button>

            <CustomAccentPopover
              id={customPanelId}
              open={customOpen}
              accentSelection={accentSelection}
              onCustomAccentChange={onCustomAccentChange}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
