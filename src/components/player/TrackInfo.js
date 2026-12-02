import TrackArtwork from "@/components/tracks/TrackArtwork";
import LikeButton from "@/components/tracks/LikeButton";

export default function TrackInfo({ track }) {
  return (
    <div className="flex items-center gap-3 sm:gap-4">
      {/* Artwork */}
      <TrackArtwork
        artwork={track?.artwork}
        title={track?.title}
        className="h-12 w-12 sm:h-16 sm:w-16"
        iconSize={28}
      />

      {/* Song information */}
      <div className="min-w-0 flex-1">
        <h3 className="truncate text-base font-semibold text-foreground sm:text-lg">
          {track?.title || "Choose a mood to begin"}
        </h3>

        <p className="truncate text-sm text-foreground opacity-70">
          {track?.artist || "Dofda3 Akhdar Radio"}
        </p>
      </div>

      {/* Like button */}
      {track && <LikeButton track={track} />}
    </div>
  );
}
