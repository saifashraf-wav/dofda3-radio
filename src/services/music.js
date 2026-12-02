// Search for songs and artists
export async function searchTracks(query) {
  const params = new URLSearchParams({
    query,
  });

  const response = await fetch(`/api/tracks?${params}`);

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.error || "Failed to search tracks");
  }

  return result.data;
}

// Retrieve genre-based radio tracks
export async function getRadioTracks(genre) {
  const params = new URLSearchParams({
    genre,
  });

  const response = await fetch(`/api/radio?${params}`);

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.error || "Could not load radio");
  }

  return result.data;
}
