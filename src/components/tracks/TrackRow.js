"use client";

import { Play, Pause, Music2 } from "lucide-react";
import TrackArtwork from "@/components/tracks/TrackArtwork";
import LikeButton from "./LikeButton";

function formatDuration(seconds) {
  if (!Number.isFinite(seconds) || seconds < 0) {
    return "0:00";
  }

  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = Math.floor(seconds % 60);

  return `${minutes}:${String(remainingSeconds).padStart(2, "0")}`;
}

export default function TrackRow({
  track,
  isActive = false,
  isPlaying = false,
  onPlay,
}) {
  return (
    <article
      className={`flex w-full items-center gap-1 rounded-xl p-2 sm:gap-2 sm:p-3 transition-colors ${
        isActive ? "bg-active" : "hover:bg-surface"
      }`}
    >
      {/* Main playback button */}
      <button
        type="button"
        onClick={onPlay}
        disabled={!track.audioUrl}
        aria-label={`${isPlaying ? "Pause" : "Play"} ${track.title}`}
        className="flex min-w-0 flex-1 items-center gap-2 text-left sm:gap-4 cursor-pointer disabled:cursor-not-allowed disabled:opacity-50"
      >
        {/* Artwork */}
        <TrackArtwork
          artwork={track.artwork}
          title={track.title}
          className="h-10 w-10 sm:h-14 sm:w-14"
        />

        {/* Song information */}
        <div className="min-w-0 flex-1">
          <h3
            className={`truncate font-semibold ${
              isActive ? "text-accent" : "text-foreground"
            }`}
          >
            {track.title}
          </h3>

          <p className="truncate text-sm opacity-70">{track.artist}</p>
        </div>

        {/* Genre */}
        <span className="hidden text-xs opacity-70 md:block">
          {track.genre}
        </span>

        {/* Duration */}
        <span className="text-xs tabular-nums opacity-70">
          {formatDuration(track.duration)}
        </span>

        {/* Play or pause icon */}
        <div className="shrink-0 text-accent">
          {isPlaying ? (
            <Pause size={22} fill="currentColor" />
          ) : (
            <Play size={22} />
          )}
        </div>
      </button>

      {/* Independent like button */}
      <LikeButton track={track} />
    </article>
  );
}
