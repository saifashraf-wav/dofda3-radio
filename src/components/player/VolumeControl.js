import { Volume2, Volume1, VolumeX } from "lucide-react";

export default function VolumeControl({
  volume,
  onVolumeChange,
  muted,
  onMute,
}) {
  return (
    <div className="flex items-center gap-3">
      <button
        type="button"
        aria-label={muted ? "Unmute" : "Mute"}
        onClick={onMute}
        className="cursor-pointer text-foreground hover:text-accent"
      >
        {muted || volume === 0 ? (
          <VolumeX size={20} />
        ) : volume < 0.5 ? (
          <Volume1 size={20} />
        ) : (
          <Volume2 size={20} />
        )}
      </button>

      <input
        type="range"
        aria-label="Volume"
        min={0}
        max={1}
        step={0.01}
        value={muted ? 0 : volume}
        onChange={(e) => onVolumeChange(Number(e.target.value))}
        className="h-1 w-24 cursor-pointer accent-green-normal"
      />
    </div>
  );
}
