import { streamableTracks } from "@/data/streamableTracks";

export type ProfileTrack = {
  title: string;
  duration: string;
  cover: string;
  spotifyUri: string;
};

export const tracksOwner: readonly ProfileTrack[] = [
  {
    title: streamableTracks.eyes.title,
    duration: streamableTracks.eyes.duration,
    cover: streamableTracks.eyes.cover,
    spotifyUri: streamableTracks.eyes.spotifyUri,
  },
  {
    title: streamableTracks.higher.title,
    duration: streamableTracks.higher.duration,
    cover: streamableTracks.higher.cover,
    spotifyUri: streamableTracks.higher.spotifyUri,
  },
];
