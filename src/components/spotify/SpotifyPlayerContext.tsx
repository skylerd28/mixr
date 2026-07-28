import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import {
  SPOTIFY_BOOTSTRAP_URI,
  SPOTIFY_IFRAME_API_SRC,
  type SpotifyEmbedController,
  type SpotifyIFrameApi,
} from "./spotifyEmbed";

type SpotifyPlayerContextValue = {
  isReady: boolean;
  activeUri: string | null;
  isPlaying: boolean;
  positionMs: number;
  durationMs: number;
  playTrack: (uri: string) => void;
  togglePlay: () => void;
  /** Seek within the active track. Spotify Embed expects seconds. */
  seek: (seconds: number) => void;
  seekToProgress: (progress: number) => void;
};

const SpotifyPlayerContext = createContext<SpotifyPlayerContextValue | null>(
  null
);

function spotifyTrackId(uri: string) {
  return uri.replace(/^spotify:track:/i, "").split("?")[0];
}

function sameSpotifyUri(
  a: string | null | undefined,
  b: string | null | undefined
) {
  return Boolean(a && b && spotifyTrackId(a) === spotifyTrackId(b));
}

function loadSpotifyIframeApi(): Promise<SpotifyIFrameApi> {
  if (typeof window === "undefined") {
    return Promise.reject(new Error("No window"));
  }

  const existing = window.SpotifyIframeApi;
  if (existing) return Promise.resolve(existing);

  return new Promise((resolve, reject) => {
    const prev = window.onSpotifyIframeApiReady;
    window.onSpotifyIframeApiReady = (api) => {
      window.SpotifyIframeApi = api;
      prev?.(api);
      resolve(api);
    };

    const alreadyLoading = document.querySelector(
      `script[src="${SPOTIFY_IFRAME_API_SRC}"]`
    );
    if (alreadyLoading) return;

    const script = document.createElement("script");
    script.src = SPOTIFY_IFRAME_API_SRC;
    script.async = true;
    script.onerror = () => reject(new Error("Failed to load Spotify Embed API"));
    document.body.appendChild(script);
  });
}

export function SpotifyPlayerProvider({ children }: { children: ReactNode }) {
  const hostRef = useRef<HTMLDivElement | null>(null);
  const controllerRef = useRef<SpotifyEmbedController | null>(null);
  const pendingPlayUriRef = useRef<string | null>(null);
  const pendingSeekSecondsRef = useRef<number | null>(null);
  const activeUriRef = useRef<string | null>(null);
  const durationMsRef = useRef(0);

  const [isReady, setIsReady] = useState(false);
  const [activeUri, setActiveUri] = useState<string | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [positionMs, setPositionMs] = useState(0);
  const [durationMs, setDurationMs] = useState(0);

  useEffect(() => {
    durationMsRef.current = durationMs;
  }, [durationMs]);

  useEffect(() => {
    let cancelled = false;
    if (!hostRef.current) return;

    loadSpotifyIframeApi()
      .then((api) => {
        if (cancelled || !hostRef.current) return;

        api.createController(
          hostRef.current,
          {
            uri: SPOTIFY_BOOTSTRAP_URI,
            width: 300,
            height: 80,
          },
          (controller) => {
            if (cancelled) {
              controller.destroy();
              return;
            }
            controllerRef.current = controller;
            setIsReady(true);

            controller.addListener("playback_update", (e) => {
              const { isPaused, position, duration, playingURI } = e.data;
              setIsPlaying(!isPaused);
              setPositionMs(position ?? 0);
              setDurationMs(duration ?? 0);
              if (playingURI) {
                activeUriRef.current = playingURI;
                setActiveUri(playingURI);
              }

              const pendingSeek = pendingSeekSecondsRef.current;
              if (pendingSeek != null && duration > 0) {
                pendingSeekSecondsRef.current = null;
                controller.seek(Math.min(pendingSeek, duration / 1000));
                setPositionMs(pendingSeek * 1000);
              }
            });

            const pending = pendingPlayUriRef.current;
            if (pending) {
              pendingPlayUriRef.current = null;
              activeUriRef.current = pending;
              setActiveUri(pending);
              controller.loadUri(pending);
              window.setTimeout(() => controller.play(), 150);
            }
          }
        );
      })
      .catch(() => {
        /* Embed unavailable — play buttons stay no-ops until ready fails silently */
      });

    return () => {
      cancelled = true;
      controllerRef.current?.destroy();
      controllerRef.current = null;
    };
  }, []);

  const playTrack = useCallback((uri: string) => {
    const controller = controllerRef.current;
    if (!controller) {
      pendingPlayUriRef.current = uri;
      return;
    }

    if (sameSpotifyUri(activeUriRef.current, uri)) {
      controller.togglePlay();
      return;
    }

    activeUriRef.current = uri;
    setActiveUri(uri);
    setPositionMs(0);
    setIsPlaying(true);
    controller.loadUri(uri);
    window.setTimeout(() => controller.play(), 150);
  }, []);

  const togglePlay = useCallback(() => {
    controllerRef.current?.togglePlay();
  }, []);

  const seek = useCallback((seconds: number) => {
    const controller = controllerRef.current;
    const safe = Math.max(0, seconds);
    if (!controller || durationMsRef.current <= 0) {
      pendingSeekSecondsRef.current = safe;
      setPositionMs(safe * 1000);
      return;
    }
    controller.seek(safe);
    setPositionMs(safe * 1000);
  }, []);

  const seekToProgress = useCallback(
    (progress: number) => {
      const dur = durationMsRef.current;
      const clamped = Math.max(0, Math.min(1, progress));
      if (dur <= 0) {
        pendingSeekSecondsRef.current = clamped * 30; // preview-length guess until duration known
        setPositionMs(0);
        return;
      }
      seek((clamped * dur) / 1000);
    },
    [seek]
  );

  const value = useMemo(
    () => ({
      isReady,
      activeUri,
      isPlaying,
      positionMs,
      durationMs,
      playTrack,
      togglePlay,
      seek,
      seekToProgress,
    }),
    [
      isReady,
      activeUri,
      isPlaying,
      positionMs,
      durationMs,
      playTrack,
      togglePlay,
      seek,
      seekToProgress,
    ]
  );

  return (
    <SpotifyPlayerContext.Provider value={value}>
      {children}
      {/* Visually hidden but not display:none — Spotify iframe needs a layout box */}
      <div
        className="pointer-events-none fixed -left-[9999px] top-0 h-20 w-[300px] overflow-hidden opacity-0"
        aria-hidden
      >
        <div ref={hostRef} />
      </div>
    </SpotifyPlayerContext.Provider>
  );
}

export function useSpotifyPlayer(): SpotifyPlayerContextValue {
  const ctx = useContext(SpotifyPlayerContext);
  if (!ctx) {
    throw new Error("useSpotifyPlayer must be used within SpotifyPlayerProvider");
  }
  return ctx;
}

/** Safe hook for optional wiring — returns null outside the provider. */
export function useSpotifyPlayerOptional(): SpotifyPlayerContextValue | null {
  return useContext(SpotifyPlayerContext);
}
