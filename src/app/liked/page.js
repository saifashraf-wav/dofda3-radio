"use client";

import { Heart, Play, LoaderCircle } from "lucide-react";

import Link from "next/link";

import {
  useCollectionStore,
  useCollectionReady,
} from "@/context/CollectionStoreProvider";

import { usePlayerStore } from "@/context/PlayerStoreProvider";

import TrackRow from "@/components/tracks/TrackRow";

export default function LikedPage() {
  // Collection state
  const isReady = useCollectionReady();

  const likedTracks = useCollectionStore((state) => state.likedTracks);

  // Player state
  const currentTrack = usePlayerStore((state) => state.currentTrack);

  const shouldPlay = usePlayerStore((state) => state.shouldPlay);

  const playbackSource = usePlayerStore((state) => state.playbackSource);

  // Player actions
  const playQueue = usePlayerStore((state) => state.playQueue);

  const togglePlay = usePlayerStore((state) => state.togglePlay);

  function handlePlay(index) {
    const track = likedTracks[index];

    if (!track?.audioUrl) return;

    if (currentTrack?.id === track.id && playbackSource === "liked") {
      togglePlay();
      return;
    }

    playQueue(likedTracks, index, "liked");
  }

  function handlePlayAll() {
    const firstPlayableIndex = likedTracks.findIndex((track) => track.audioUrl);

    if (firstPlayableIndex === -1) return;

    playQueue(likedTracks, firstPlayableIndex, "liked");
  }

  if (!isReady) {
    return (
      <div className="flex justify-center py-20">
        <LoaderCircle size={32} className="animate-spin text-accent" />
      </div>
    );
  }

  return (
    <section className="mx-auto w-full max-w-5xl space-y-8 px-6 py-8 text-foreground">
      {/* Page heading */}
      <div className="flex items-center gap-5">
        <div className="flex h-24 w-24 shrink-0 items-center justify-center rounded-2xl bg-surface">
          <Heart size={42} className="text-accent" fill="currentColor" />
        </div>

        <div>
          <h1 className="text-3xl font-bold">Liked Songs</h1>

          <p className="mt-2 text-sm opacity-70">
            Your favourite music in one place.
          </p>

          <p className="mt-1 text-sm opacity-60">{likedTracks.length} songs</p>
        </div>
      </div>

      {/* Empty state */}
      {likedTracks.length === 0 ? (
        <div className="flex flex-col items-center gap-4 py-20 text-center">
          <Heart size={56} className="text-accent" />

          <h2 className="text-xl font-semibold">No liked songs yet</h2>

          <p className="max-w-sm text-sm opacity-70">
            Tap the heart on any song to add it to your favourite music
            collection.
          </p>

          <Link
            href="/search"
            className="rounded-lg bg-green-normal px-5 py-3 text-sm font-semibold text-white hover:bg-green-hover"
          >
            Explore music
          </Link>
        </div>
      ) : (
        <>
          {/* Play all */}
          <button
            type="button"
            onClick={handlePlayAll}
            disabled={!likedTracks.some((track) => track.audioUrl)}
            className="flex cursor-pointer items-center gap-2 rounded-full bg-green-normal px-6 py-3 font-semibold text-white hover:bg-green-hover disabled:opacity-50"
          >
            <Play size={20} fill="currentColor" />
            Play all
          </button>

          {/* Liked tracks */}
          <div className="space-y-1">
            {likedTracks.map((track, index) => {
              const isActive = currentTrack?.id === track.id;

              return (
                <TrackRow
                  key={track.id}
                  track={track}
                  isActive={isActive}
                  isPlaying={
                    isActive && shouldPlay && playbackSource === "liked"
                  }
                  onPlay={() => handlePlay(index)}
                />
              );
            })}
          </div>
        </>
      )}
    </section>
  );
}
