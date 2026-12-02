const BASE_URL = "https://api.audius.co/v1";

export function normalizeTrack(track) {
  return {
    id: track.id,

    title: track.title || "Unknown Track",

    artist: track.user?.name || "Unknown Artist",

    genre: track.genre || "Unknown",

    duration: track.duration || 0,

    artwork: track.artwork?.["480x480"] || track.artwork?.["150x150"] || null,

    audioUrl: `${BASE_URL}/tracks/${encodeURIComponent(track.id)}/stream`,

    provider: "audius",
  };
}
