"use client";

import Link from "next/link";

import {
  Heart,
  History,
  Library,
  Music2,
  LoaderCircle,
  ArrowRight,
} from "lucide-react";

import {
  useCollectionStore,
  useCollectionReady,
} from "@/context/CollectionStoreProvider";

import { usePlayerStore } from "@/context/PlayerStoreProvider";

import CollectionCard from "@/components/library/CollectionCard";
import TrackRow from "@/components/tracks/TrackRow";

export default function LibraryPage() {
  // Collection state
  const isReady = useCollectionReady();

  const likedTracks = useCollectionStore((state) => state.likedTracks);

  const recentTracks = useCollectionStore((state) => state.recentTracks);

  // Player state
  const currentTrack = usePlayerStore((state) => state.currentTrack);

  const shouldPlay = usePlayerStore((state) => state.shouldPlay);

  // Player actions
  const playQueue = usePlayerStore((state) => state.playQueue);

  const togglePlay = usePlayerStore((state) => state.togglePlay);

  // Derived state
  const recentPreview = recentTracks.slice(0, 5);
  const likedPreview = likedTracks.slice(0, 5);

  // Play a track from a collection
  function handlePlay(tracks, trackId, source) {
    const index = tracks.findIndex((track) => track.id === trackId);

    if (index === -1) return;

    const track = tracks[index];

    if (!track.audioUrl) return;

    if (currentTrack?.id === track.id) {
      togglePlay();
      return;
    }

    playQueue(tracks, index, source);
  }

  // Wait for localStorage hydration
  if (!isReady) {
    return (
      <div className="flex justify-center py-20">
        <LoaderCircle size={32} className="animate-spin text-accent" />
      </div>
    );
  }

  return (
    <section className="mx-auto w-full max-w-5xl space-y-10 px-6 py-8 text-foreground">
      {/* Page heading */}
      <div className="flex items-center gap-4">
        <div className="flex h-16 w-16 items-center justify-center rounded-xl bg-surface">
          <Library size={32} className="text-accent" />
        </div>

        <div>
          <h1 className="text-3xl font-bold">Your Library</h1>

          <p className="mt-1 text-sm opacity-70">
            Your music, all in one place.
          </p>
        </div>
      </div>

      {/* Collection cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <CollectionCard
          title="Liked Songs"
          description="Your favourite music"
          count={likedTracks.length}
          icon={Heart}
          href="/liked"
          iconClassName="bg-green-normal text-white"
        />

        <CollectionCard
          title="Recently Played"
          description="Rediscover your listening history"
          count={recentTracks.length}
          icon={History}
          href="/recent"
          iconClassName="bg-blue-normal text-white"
        />
      </div>

      {/* Recently played preview */}
      <section className="space-y-4">
        <div className="flex items-center justify-between gap-3">
          <h2 className="text-xl font-semibold">Recently listened to</h2>

          {recentTracks.length > 0 && (
            <Link
              href="/recent"
              className="flex items-center gap-1 text-sm font-medium text-accent hover:underline"
            >
              View all
              <ArrowRight size={16} />
            </Link>
          )}
        </div>

        {recentPreview.length === 0 ? (
          <div className="flex flex-col items-center gap-3 rounded-xl bg-surface px-4 py-10 text-center">
            <History size={36} className="text-accent" />

            <p className="font-medium">Nothing played yet</p>

            <p className="text-sm opacity-70">
              Start listening to build your history.
            </p>

            <Link
              href="/"
              className="mt-2 text-sm font-semibold text-accent hover:underline"
            >
              Explore radio
            </Link>
          </div>
        ) : (
          <div className="space-y-1">
            {recentPreview.map((track) => {
              const isActive = currentTrack?.id === track.id;

              return (
                <TrackRow
                  key={track.id}
                  track={track}
                  isActive={isActive}
                  isPlaying={isActive && shouldPlay}
                  onPlay={() => handlePlay(recentTracks, track.id, "recent")}
                />
              );
            })}
          </div>
        )}
      </section>

      {/* Liked songs preview */}
      <section className="space-y-4">
        <div className="flex items-center justify-between gap-3">
          <h2 className="text-xl font-semibold">Your favourites</h2>

          {likedTracks.length > 0 && (
            <Link
              href="/liked"
              className="flex items-center gap-1 text-sm font-medium text-accent hover:underline"
            >
              View all
              <ArrowRight size={16} />
            </Link>
          )}
        </div>

        {likedPreview.length === 0 ? (
          <div className="flex flex-col items-center gap-3 rounded-xl bg-surface px-4 py-10 text-center">
            <Music2 size={36} className="text-accent" />

            <p className="font-medium">No favourite songs yet</p>

            <p className="text-sm opacity-70">
              Like songs to save them to your library.
            </p>

            <Link
              href="/search"
              className="mt-2 text-sm font-semibold text-accent hover:underline"
            >
              Discover music
            </Link>
          </div>
        ) : (
          <div className="space-y-1">
            {likedPreview.map((track) => {
              const isActive = currentTrack?.id === track.id;

              return (
                <TrackRow
                  key={track.id}
                  track={track}
                  isActive={isActive}
                  isPlaying={isActive && shouldPlay}
                  onPlay={() => handlePlay(likedTracks, track.id, "liked")}
                />
              );
            })}
          </div>
        )}
      </section>
    </section>
  );
}
