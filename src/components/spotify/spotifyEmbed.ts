/** Spotify Embed iFrame API typings (subset we use). */

export type SpotifyPlaybackUpdateData = {
  playingURI?: string;
  isPaused: boolean;
  isBuffering: boolean;
  duration: number;
  position: number;
};

export type SpotifyEmbedController = {
  loadUri: (uri: string) => void;
  play: () => void;
  pause: () => void;
  resume: () => void;
  togglePlay: () => void;
  seek: (seconds: number) => void;
  destroy: () => void;
  addListener: (
    event: "ready" | "playback_update" | "playback_started",
    cb: (e: { data: SpotifyPlaybackUpdateData }) => void
  ) => void;
  removeListener: (event: string, cb?: (...args: unknown[]) => void) => void;
};

export type SpotifyIFrameApi = {
  createController: (
    element: HTMLElement,
    options: { uri: string; width?: number | string; height?: number | string },
    callback: (controller: SpotifyEmbedController) => void
  ) => void;
};

declare global {
  interface Window {
    onSpotifyIframeApiReady?: (api: SpotifyIFrameApi) => void;
    SpotifyIframeApi?: SpotifyIFrameApi;
  }
}

export const SPOTIFY_IFRAME_API_SRC =
  "https://open.spotify.com/embed/iframe-api/v1";

/** Default seed URI so the controller can boot before the first Mixr play. */
export const SPOTIFY_BOOTSTRAP_URI =
  "spotify:track:3f4aaWCGLgt4b9TdJWgqDU";
