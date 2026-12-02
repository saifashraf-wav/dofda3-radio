"use client";

import { useState } from "react";
import { Search, Music2, LoaderCircle, AlertCircle } from "lucide-react";

import { searchTracks } from "@/services/music";
import { usePlayerStore } from "@/context/PlayerStoreProvider";

import TrackRow from "@/components/tracks/TrackRow";

export default function SearchPage() {
  // Local search state
  const [query, setQuery] = useState("");
  const [tracks, setTracks] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [hasSearched, setHasSearched] = useState(false);

  // Global player state
  const currentTrack = usePlayerStore((state) => state.currentTrack);

  const shouldPlay = usePlayerStore((state) => state.shouldPlay);

  const togglePlay = usePlayerStore((state) => state.togglePlay);

  const playFromSearch = usePlayerStore((state) => state.playFromSearch);

  // Search for songs
  async function handleSearch(e) {
    e.preventDefault();

    if (!query.trim() || isLoading) return;

    setIsLoading(true);
    setError(null);
    setTracks([]);
    setHasSearched(true);

    try {
      const data = await searchTracks(query.trim());

      setTracks(Array.isArray(data) ? data : []);
    } catch (error) {
      setError(error.message);
    } finally {
      setIsLoading(false);
    }
  }

  // Play a selected song
  function handlePlay(index) {
    const track = tracks[index];

    if (!track?.audioUrl) return;

    // If this song is already selected,
    // toggle playback instead of restarting.
    if (currentTrack?.id === track.id) {
      togglePlay();
      return;
    }

    // Otherwise, create a new playback queue.
    playFromSearch(tracks, index);
  }

  return (
    <section className="mx-auto w-full max-w-5xl space-y-8 px-6 py-8 text-foreground">
      {/* Page heading */}
      <div>
        <h1 className="text-3xl font-bold">Search</h1>

        <p className="mt-2 text-sm opacity-70">
          Find your next favourite song.
        </p>
      </div>

      {/* Search form */}
      <form
        onSubmit={handleSearch}
        className="flex items-center gap-3 rounded-xl bg-surface p-2"
      >
        <Search size={22} className="ml-3 shrink-0 text-accent" />

        <input
          type="search"
          aria-label="Search music"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search songs, artists, albums..."
          className="min-w-0 flex-1 bg-transparent px-2 py-3 outline-none focus-visible:ring-2 focus-visible:ring-accent"
        />

        <button
          type="submit"
          disabled={isLoading || !query.trim()}
          className="cursor-pointer rounded-lg bg-green-normal px-5 py-3 text-sm font-medium text-white hover:bg-green-hover disabled:opacity-50"
        >
          {isLoading ? (
            <LoaderCircle size={20} className="animate-spin" />
          ) : (
            "Search"
          )}
        </button>
      </form>

      {/* Initial state */}
      {!hasSearched && (
        <div className="flex flex-col items-center gap-3 py-16 opacity-70">
          <Music2 size={48} />

          <p>Search for something you love.</p>
        </div>
      )}

      {/* Loading state */}
      {isLoading && (
        <div className="flex flex-col items-center gap-3 py-16">
          <LoaderCircle size={32} className="animate-spin text-accent" />

          <p>Searching for tracks...</p>
        </div>
      )}

      {/* Error state */}
      {error && (
        <div
          role="alert"
          className="flex items-center gap-3 rounded-xl bg-surface p-4 text-red-500"
        >
          <AlertCircle size={22} />

          <p>{error}</p>
        </div>
      )}

      {/* Empty state */}
      {hasSearched && !isLoading && !error && tracks.length === 0 && (
        <div className="py-16 text-center opacity-70">
          <p>No tracks found.</p>

          <p className="mt-2 text-sm">Try a different song or artist.</p>
        </div>
      )}

      {/* Search results */}
      {!isLoading && tracks.length > 0 && (
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold">Tracks</h2>

            <span className="text-sm opacity-60">{tracks.length} results</span>
          </div>

          <div className="space-y-1">
            {tracks.map((track, index) => {
              const isActive = currentTrack?.id === track.id;

              return (
                <TrackRow
                  key={track.id}
                  track={track}
                  isActive={isActive}
                  isPlaying={isActive && shouldPlay}
                  onPlay={() => handlePlay(index)}
                />
              );
            })}
          </div>
        </div>
      )}
    </section>
  );
}
