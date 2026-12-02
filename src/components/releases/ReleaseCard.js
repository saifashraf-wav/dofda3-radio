import Image from "next/image";
import { Music } from "lucide-react";

export default function ReleaseCard({ release }) {
  return (
    <article className="min-w-0 space-y-2">
      {/* Artwork */}
      <div className="relative aspect-square overflow-hidden rounded-xl bg-surface">
        {release.artwork ? (
          <Image
            src={release.artwork}
            alt={`${release.title} cover`}
            fill
            sizes="(max-width: 640px) 50vw, 25vw"
            className="object-cover"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center">
            <Music size={40} className="text-accent" />
          </div>
        )}

        {/* Genre label */}
        <span className="absolute bottom-3 left-3 rounded-md bg-black/60 px-2 py-1 text-xs text-white">
          {release.genre}
        </span>
      </div>

      {/* Track information */}
      <div className="space-y-1">
        <h3 className="truncate text-sm font-semibold text-foreground">
          {release.title}
        </h3>

        <p className="truncate text-xs text-foreground opacity-70">
          {release.artist}
        </p>
      </div>
    </article>
  );
}
