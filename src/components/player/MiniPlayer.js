"use client";

import { usePathname } from "next/navigation";

import { Play, Pause, SkipBack, SkipForward, Music2 } from "lucide-react";

import { usePlayerStore } from "@/context/PlayerStoreProvider";
import LikeButton from "@/components/tracks/LikeButton";
import TrackArtwork from "@/components/tracks/TrackArtwork";

export default function MiniPlayer() {
  const pathname = usePathname();

  // State
  const currentTrack = usePlayerStore((state) => state.currentTrack);

  const shouldPlay = usePlayerStore((state) => state.shouldPlay);

  const currentTime = usePlayerStore((state) => state.currentTime);

  const duration = usePlayerStore((state) => state.duration);

  const isLoading = usePlayerStore((state) => state.isLoading);

  // Actions
  const togglePlay = usePlayerStore((state) => state.togglePlay);

  const nextTrack = usePlayerStore((state) => state.nextTrack);

  const previousTrack = usePlayerStore((state) => state.previousTrack);

  const seek = usePlayerStore((state) => state.seek);

  // Hide on Home or when no track exists
  if (pathname === "/" || !currentTrack) {
    return null;
  }

  const hasDuration = Number.isFinite(duration) && duration > 0;

  return (
    <section
      aria-label="Mini music player"
      className="shrink-0 border-t border-border bg-sidebar text-foreground"
    >
      {/* Progress bar */}
      <input
        type="range"
        aria-label="Track progress"
        min={0}
        max={hasDuration ? duration : 0}
        step={0.1}
        value={hasDuration ? Math.min(currentTime, duration) : 0}
        disabled={!hasDuration}
        onChange={(e) => seek(Number(e.target.value))}
        className="block h-1 w-full cursor-pointer accent-green-normal"
      />

      <div className="flex items-center justify-between gap-2 px-3 py-2 sm:gap-4 sm:px-6 sm:py-3">
        {/* Track information */}
        <div className="flex min-w-0 flex-1 items-center gap-2 sm:gap-3">
          <TrackArtwork
            artwork={currentTrack?.artwork}
            title={currentTrack?.title}
            className="h-10 w-10 sm:h-12 sm:w-12"
          />

          <div className="min-w-0">
            <h3 className="truncate text-sm font-semibold">
              {currentTrack.title}
            </h3>

            <p className="truncate text-xs opacity-70">{currentTrack.artist}</p>
          </div>
        </div>

        {/* Playback controls */}
        <div className="flex shrink-0 items-center gap-4">
          <LikeButton track={currentTrack} size={20} />
          <button
            type="button"
            aria-label="Previous track"
            disabled={isLoading}
            onClick={previousTrack}
            className="cursor-pointer hover:text-accent disabled:opacity-50"
          >
            <SkipBack size={20} />
          </button>

          <button
            type="button"
            aria-label={shouldPlay ? "Pause" : "Play"}
            disabled={isLoading}
            onClick={togglePlay}
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-green-normal text-white hover:bg-green-hover disabled:opacity-50"
          >
            {shouldPlay ? (
              <Pause size={20} fill="currentColor" />
            ) : (
              <Play size={20} fill="currentColor" />
            )}
          </button>

          <button
            type="button"
            aria-label="Next track"
            disabled={isLoading}
            onClick={nextTrack}
            className="cursor-pointer hover:text-accent disabled:opacity-50"
          >
            <SkipForward size={20} />
          </button>
        </div>
      </div>
    </section>
  );
}
