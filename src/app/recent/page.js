"use client";

import { History, Play, Trash2, LoaderCircle } from "lucide-react";

import Link from "next/link";
import { useState, useEffect } from "react";

import {
  useCollectionStore,
  useCollectionReady,
} from "@/context/CollectionStoreProvider";

import { usePlayerStore } from "@/context/PlayerStoreProvider";
import { groupRecentTracks } from "@/utils/groupRecentTracks";

import TrackRow from "@/components/tracks/TrackRow";

export default function RecentPage() {
  // Collection state
  const isReady = useCollectionReady();
  const [currentTime, setCurrentTime] = useState(null);

  useEffect(() => {
    const updateTime = () => {
      setCurrentTime(Date.now());
    };

    updateTime();

    const interval = setInterval(updateTime, 60000);

    return () => clearInterval(interval);
  }, []);

  const recentTracks = useCollectionStore((state) => state.recentTracks);

  const clearRecentTracks = useCollectionStore(
    (state) => state.clearRecentTracks,
  );

  // Player state
  const currentTrack = usePlayerStore((state) => state.currentTrack);

  const shouldPlay = usePlayerStore((state) => state.shouldPlay);

  const playbackSource = usePlayerStore((state) => state.playbackSource);

  // Player actions
  const playQueue = usePlayerStore((state) => state.playQueue);

  const togglePlay = usePlayerStore((state) => state.togglePlay);

  // Derived state
  const groups = groupRecentTracks(recentTracks, currentTime);

  function handlePlay(track) {
    if (!track?.audioUrl) return;

    if (currentTrack?.id === track.id && playbackSource === "recent") {
      togglePlay();
      return;
    }

    const index = recentTracks.findIndex((item) => item.id === track.id);

    if (index === -1) return;

    playQueue(recentTracks, index, "recent");
  }

  function handlePlayAll() {
    const index = recentTracks.findIndex((track) => track.audioUrl);

    if (index === -1) return;

    playQueue(recentTracks, index, "recent");
  }

  function handleClearHistory() {
    const confirmed = window.confirm(
      "Are you sure you want to clear your listening history?",
    );

    if (confirmed) {
      clearRecentTracks();
    }
  }

  if (!isReady || currentTime === null) {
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
          <History size={42} className="text-accent" />
        </div>

        <div>
          <h1 className="text-3xl font-bold">Recently Played</h1>

          <p className="mt-2 text-sm opacity-70">
            Rediscover your listening history.
          </p>

          <p className="mt-1 text-sm opacity-60">
            {recentTracks.length} tracks
          </p>
        </div>
      </div>

      {/* Empty state */}
      {recentTracks.length === 0 ? (
        <div className="flex flex-col items-center gap-4 py-20 text-center">
          <History size={56} className="text-accent" />

          <h2 className="text-xl font-semibold">No listening history yet</h2>

          <p className="max-w-sm text-sm opacity-70">
            The songs you listen to will appear here.
          </p>

          <Link
            href="/"
            className="rounded-lg bg-green-normal px-5 py-3 text-sm font-semibold text-white hover:bg-green-hover"
          >
            Start listening
          </Link>
        </div>
      ) : (
        <>
          {/* Collection controls */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={handlePlayAll}
              disabled={!recentTracks.some((track) => track.audioUrl)}
              className="flex cursor-pointer items-center gap-2 rounded-full bg-green-normal px-6 py-3 font-semibold text-white hover:bg-green-hover disabled:opacity-50"
            >
              <Play size={20} fill="currentColor" />
              Play all
            </button>

            <button
              type="button"
              onClick={handleClearHistory}
              className="flex cursor-pointer items-center gap-2 rounded-lg px-4 py-2 text-sm opacity-70 hover:bg-surface hover:text-red-500"
            >
              <Trash2 size={18} />
              Clear history
            </button>
          </div>

          {/* Grouped listening history */}
          <div className="space-y-8">
            {groups.map((group) => (
              <section key={group.label} className="space-y-3">
                <h2 className="text-lg font-semibold text-accent">
                  {group.label}
                </h2>

                <div className="space-y-2">
                  {group.tracks.map((track) => {
                    const isActive = currentTrack?.id === track.id;

                    return (
                      <div key={track.id}>
                        <TrackRow
                          track={track}
                          isActive={isActive}
                          isPlaying={
                            isActive &&
                            shouldPlay &&
                            playbackSource === "recent"
                          }
                          onPlay={() => handlePlay(track)}
                        />

                        <p className="pl-20 text-xs opacity-50">
                          Played at{" "}
                          {new Date(track.playedAt).toLocaleTimeString(
                            "en-US",
                            {
                              hour: "numeric",
                              minute: "2-digit",
                            },
                          )}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </section>
            ))}
          </div>
        </>
      )}
    </section>
  );
}
