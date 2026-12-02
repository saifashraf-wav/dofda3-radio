import { Radio, Music2 } from "lucide-react";

export default function RadioStatus({
  isPlaying,
  genre,
  hasTrack,
  isBuffering,
  playbackSource,
}) {
  const isRadio = playbackSource === "radio";

  let status = "Radio ready";

  if (isBuffering) {
    status = "Buffering...";
  } else if (isPlaying) {
    status = isRadio ? `On air · Dofda3 Akhdar — ${genre}` : "Now playing";
  } else if (hasTrack) {
    status = isRadio ? "Radio paused" : "Playback paused";
  }

  const Icon = isRadio || !hasTrack ? Radio : Music2;

  return (
    <div className="flex items-center justify-center gap-2">
      <Icon
        size={16}
        className={isPlaying ? "text-accent" : "text-foreground"}
      />

      <span className="text-xs font-semibold uppercase tracking-wider">
        {status}
      </span>
    </div>
  );
}
