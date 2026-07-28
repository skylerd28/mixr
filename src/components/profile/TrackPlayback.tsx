import { useCallback, useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import { cn } from "@/lib/cn";
import { useSpotifyPlayer } from "@/components/spotify/SpotifyPlayerContext";
import { ReleaseWaveform } from "./ReleaseWaveform";

function sameSpotifyTrack(a: string | null | undefined, b: string | null | undefined) {
  if (!a || !b) return false;
  const id = (uri: string) => uri.replace(/^spotify:track:/i, "").split("?")[0];
  return id(a) === id(b);
}

export function useSpotifyTrack(spotifyUri?: string) {
  const player = useSpotifyPlayer();
  const isActive = sameSpotifyTrack(player.activeUri, spotifyUri);
  const isPlaying = isActive && player.isPlaying;
  const rawProgress =
    isActive && player.durationMs > 0
      ? Math.min(1, player.positionMs / player.durationMs)
      : 0;

  const [smoothProgress, setSmoothProgress] = useState(rawProgress);
  const lastSyncRef = useRef({ positionMs: 0, at: 0 });
  const scrubbingRef = useRef(false);
  const lastSeekAtRef = useRef(0);

  useEffect(() => {
    if (!isActive) {
      setSmoothProgress(0);
      lastSyncRef.current = { positionMs: 0, at: 0 };
      return;
    }
    lastSyncRef.current = {
      positionMs: player.positionMs,
      at: performance.now(),
    };
    if (!scrubbingRef.current) {
      setSmoothProgress(rawProgress);
    }
  }, [isActive, player.positionMs, player.durationMs, isPlaying, rawProgress]);

  useEffect(() => {
    if (!isActive || !isPlaying || player.durationMs <= 0) return;
    let raf = 0;
    const loop = () => {
      if (!scrubbingRef.current) {
        const { positionMs, at } = lastSyncRef.current;
        const elapsed = performance.now() - at;
        const estimated = Math.min(player.durationMs, positionMs + elapsed);
        setSmoothProgress(estimated / player.durationMs);
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [isActive, isPlaying, player.durationMs]);

  const toggle = () => {
    if (!spotifyUri) return;
    player.playTrack(spotifyUri);
  };

  const pushSeek = useCallback(
    (progress: number, force = false) => {
      const now = performance.now();
      if (!force && now - lastSeekAtRef.current < 80) {
        setSmoothProgress(progress);
        return;
      }
      lastSeekAtRef.current = now;
      setSmoothProgress(progress);
      player.seekToProgress(progress);
    },
    [player]
  );

  const seekToProgress = useCallback(
    (progress: number) => {
      if (!spotifyUri) return;
      if (!isActive) {
        player.playTrack(spotifyUri);
      }
      scrubbingRef.current = true;
      pushSeek(progress);
    },
    [spotifyUri, isActive, player, pushSeek]
  );

  const beginScrub = useCallback(() => {
    scrubbingRef.current = true;
  }, []);

  const endScrub = useCallback(
    (progress: number) => {
      pushSeek(progress, true);
      lastSyncRef.current = {
        positionMs: progress * (player.durationMs || 0),
        at: performance.now(),
      };
      setSmoothProgress(progress);
      window.setTimeout(() => {
        scrubbingRef.current = false;
      }, 150);
    },
    [pushSeek, player.durationMs]
  );

  return {
    canPlay: Boolean(spotifyUri),
    isActive,
    isPlaying,
    progress: isActive || scrubbingRef.current ? smoothProgress : 0,
    toggle,
    seekToProgress,
    beginScrub,
    endScrub,
  };
}

type TrackPlayButtonProps = {
  title: string;
  spotifyUri?: string;
  className?: string;
  iconClassName?: string;
  variant?: "overlay" | "outline";
};

export function TrackPlayButton({
  title,
  spotifyUri,
  className,
  iconClassName,
  variant = "outline",
}: TrackPlayButtonProps) {
  const { canPlay, isPlaying, toggle } = useSpotifyTrack(spotifyUri);

  return (
    <button
      type="button"
      onClick={toggle}
      disabled={!canPlay}
      aria-pressed={isPlaying}
      aria-label={isPlaying ? `Pause ${title}` : `Play ${title}`}
      className={cn(
        "flex shrink-0 items-center justify-center text-white transition disabled:cursor-not-allowed disabled:opacity-40",
        variant === "overlay" &&
          "h-8 w-8 rounded-full bg-mixr-accent shadow-lg shadow-black/40 hover:brightness-110",
        variant === "outline" &&
          "h-10 w-10 rounded-full border border-mixr-accent bg-transparent hover:bg-mixr-accent/15",
        className
      )}
    >
      {isPlaying ? (
        <Pause
          className={cn(
            variant === "overlay" ? "h-3.5 w-3.5 fill-white" : "h-3.5 w-3.5 fill-white text-white",
            iconClassName
          )}
          aria-hidden
        />
      ) : (
        <Play
          className={cn(
            "translate-x-px fill-white",
            variant === "overlay" ? "h-3 w-3" : "h-3 w-3 text-white",
            iconClassName
          )}
          aria-hidden
        />
      )}
    </button>
  );
}

type TrackWaveformProps = {
  title: string;
  spotifyUri?: string;
};

export function TrackWaveform({ title, spotifyUri }: TrackWaveformProps) {
  const {
    canPlay,
    isActive,
    isPlaying,
    progress,
    seekToProgress,
    beginScrub,
    endScrub,
  } = useSpotifyTrack(spotifyUri);

  return (
    <ReleaseWaveform
      seed={title}
      progress={isActive ? progress : 0}
      isPlaying={isPlaying}
      interactive={canPlay}
      onSeek={seekToProgress}
      onScrubStart={beginScrub}
      onScrubEnd={endScrub}
    />
  );
}
