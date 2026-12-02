import {
  Play,
  Pause,
  SkipBack,
  SkipForward,
  Shuffle,
  Repeat,
} from "lucide-react";

export default function PlayerControls({
  isPlaying,
  onPlayPause,
  onNext,
  onPrevious,
  shuffle,
  onShuffle,
  repeat,
  onRepeat,
  disabled = false,
  isLoading = false,
}) {
  return (
    <div className="flex items-center justify-center gap-3 sm:gap-5">
      {/* Shuffle */}
      <button
        type="button"
        aria-label="Shuffle"
        aria-pressed={shuffle}
        onClick={onShuffle}
        className={`cursor-pointer transition-colors ${
          shuffle ? "text-accent" : "text-foreground"
        }`}
      >
        <Shuffle size={20} />
      </button>

      {/* Previous */}
      <button
        type="button"
        aria-label="Previous track"
        onClick={onPrevious}
        className="cursor-pointer text-foreground hover:text-accent"
        disabled={disabled}
      >
        <SkipBack size={24} />
      </button>

      {/* Play / Pause */}
      <button
        type="button"
        aria-label={isPlaying ? "Pause" : "Play"}
        onClick={onPlayPause}
        className="flex h-12 w-12 shrink-0 rounded-full sm:h-14 sm:w-14 cursor-pointer items-center justify-center bg-green-normal text-white transition-colors hover:bg-green-hover"
        disabled={isLoading}
      >
        {isPlaying ? (
          <Pause size={26} fill="currentColor" />
        ) : (
          <Play size={26} fill="currentColor" />
        )}
      </button>

      {/* Next */}
      <button
        type="button"
        aria-label="Next track"
        onClick={onNext}
        className="cursor-pointer text-foreground hover:text-accent"
        disabled={disabled}
      >
        <SkipForward size={24} />
      </button>

      {/* Repeat */}
      <button
        type="button"
        aria-label="Repeat"
        aria-pressed={repeat}
        onClick={onRepeat}
        className={`cursor-pointer transition-colors ${
          repeat ? "text-accent" : "text-foreground"
        }`}
      >
        <Repeat size={20} />
      </button>
    </div>
  );
}
