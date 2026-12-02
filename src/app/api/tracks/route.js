import { searchAudiusTracks } from "@/services/audius";
import { normalizeTrack } from "@/utils/normalizeTrack";

export async function GET(request) {
  const { searchParams } = new URL(request.url);

  const query = searchParams.get("query")?.trim();

  // 1. Validate the request
  if (!query) {
    return Response.json(
      { error: "Search query is required" },
      { status: 400 },
    );
  }

  if (query.length > 100) {
    return Response.json(
      { error: "Search query is too long" },
      { status: 400 },
    );
  }

  try {
    // 2. Retrieve tracks from Audius
    const tracks = await searchAudiusTracks(query);

    // 3. Normalize the data
    const normalizedTracks = tracks.map(normalizeTrack);

    // 4. Return the response
    return Response.json({
      data: normalizedTracks,
      count: normalizedTracks.length,
    });
  } catch (error) {
    console.error("Track search failed:", error);

    return Response.json(
      { error: "Could not retrieve music tracks" },
      { status: 502 },
    );
  }
}
