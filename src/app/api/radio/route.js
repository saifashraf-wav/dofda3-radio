import { getTrendingTracks } from "@/services/audius";
import { normalizeTrack } from "@/utils/normalizeTrack";
import { shuffleTracks } from "@/utils/shuffleTracks";
import { AUDIUS_GENRE_MAP } from "@/data/genres";

export async function GET(request) {
  const { searchParams } = new URL(request.url);

  const genre = searchParams.get("genre");

  if (!genre || !Object.hasOwn(AUDIUS_GENRE_MAP, genre)) {
    return Response.json({ error: "Invalid radio genre" }, { status: 400 });
  }

  try {
    const audiusGenre = AUDIUS_GENRE_MAP[genre];

    const rawTracks = await getTrendingTracks(audiusGenre);

    const tracks = rawTracks.filter((track) => track?.id).map(normalizeTrack);

    // Remove duplicate tracks
    const uniqueTracks = [
      ...new Map(tracks.map((track) => [track.id, track])).values(),
    ];

    // Randomize the queue
    const queue = shuffleTracks(uniqueTracks);

    return Response.json({
      genre,
      count: queue.length,
      data: queue,
    });
  } catch (error) {
    console.error("Radio API error:", error);

    return Response.json(
      { error: "Could not load radio station" },
      { status: 502 },
    );
  }
}
