function formatTime(seconds) {
  if (!Number.isFinite(seconds) || seconds < 0) {
    return "0:00";
  }

  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = Math.floor(seconds % 60);

  return `${minutes}:${String(remainingSeconds).padStart(2, "0")}`;
}

export default function ProgressBar({ currentTime, duration, onSeek }) {
  const hasDuration = Number.isFinite(duration) && duration > 0;

  return (
    <div className="w-full space-y-2">
      <input
        type="range"
        aria-label="Track progress"
        min={0}
        max={hasDuration ? duration : 0}
        step={0.1}
        value={hasDuration ? Math.min(currentTime, duration) : 0}
        disabled={!hasDuration}
        onChange={(e) => onSeek(Number(e.target.value))}
        className="h-1 w-full cursor-pointer accent-green-normal disabled:opacity-50"
      />

      <div className="flex justify-between text-xs text-foreground">
        <span>{formatTime(currentTime)}</span>
        <span>{formatTime(duration)}</span>
      </div>
    </div>
  );
}
