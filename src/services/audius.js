const BASE_URL = process.env.AUDIUS_BASE_URL || "https://api.audius.co/v1";

// Search for tracks
export async function searchAudiusTracks(query) {
  const params = new URLSearchParams({
    query,
  });

  const response = await fetch(`${BASE_URL}/tracks/search?${params}`, {
    cache: "no-store",
    signal: AbortSignal.timeout(15000),
  });

  if (!response.ok) {
    throw new Error(`Audius search error: ${response.status}`);
  }

  const result = await response.json();

  return Array.isArray(result.data) ? result.data : [];
}

// Get trending tracks by genre
export async function getTrendingTracks(genre) {
  const params = new URLSearchParams({
    genre,
  });

  const url = `${BASE_URL}/tracks/trending?${params}`;

  console.log("Requesting Audius:", url);

  const response = await fetch(url, {
    cache: "no-store",
    signal: AbortSignal.timeout(15000),
  });

  if (!response.ok) {
    const details = await response.text();

    console.error("Audius response:", details);

    throw new Error(`Audius trending error: ${response.status}`);
  }

  const result = await response.json();

  if (!Array.isArray(result.data)) {
    throw new Error("Invalid Audius response");
  }

  return result.data;
}
