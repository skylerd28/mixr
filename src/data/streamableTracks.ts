/**
 * Demo-safe Spotify tracks we can actually stream via Embed.
 * Only attach play controls to entries from this catalog (or with a verified URI).
 */

import hateMeAlbumArt from "@brand/Hate Me Album Art.png";
import kendraMediaPic3 from "@brand/Kendra Media Pic 3.JPG";
import kendraMediaPic5 from "@brand/Kendra Media Pic 5.jpg";
import brayAvatar from "@brand/bray2.jpg";

export type StreamableTrack = {
  id: string;
  title: string;
  artist: string;
  duration: string;
  cover: string;
  spotifyUri: string;
};

export const streamableTracks = {
  hateMe: {
    id: "hate-me",
    title: "Hate Me",
    artist: "Bray Knapp",
    duration: "3:35",
    cover: hateMeAlbumArt,
    spotifyUri: "spotify:track:5QJhEkl5GgXkENXvEzA03b",
  },
  reset: {
    id: "reset",
    title: "reset",
    artist: "Bray Knapp",
    duration: "2:19",
    cover: brayAvatar,
    spotifyUri: "spotify:track:6aISzU1WYyInCXfjX86lw2",
  },
  eyes: {
    id: "eyes",
    title: "Eyes",
    artist: "Kendra Checketts",
    duration: "2:34",
    cover: kendraMediaPic3,
    spotifyUri: "spotify:track:4xdYvre3W6VM5b5FyCHxRe",
  },
  higher: {
    id: "higher",
    title: "Higher",
    artist: "Kendra Checketts",
    duration: "2:53",
    cover: kendraMediaPic5,
    spotifyUri: "spotify:track:3f4aaWCGLgt4b9TdJWgqDU",
  },
} as const satisfies Record<string, StreamableTrack>;

export type StreamableTrackKey = keyof typeof streamableTracks;
