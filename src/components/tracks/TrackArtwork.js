"use client";

import { useState } from "react";
import { Music2 } from "lucide-react";

export default function TrackArtwork({
  artwork,
  title,
  className = "h-14 w-14",
  iconSize = 24,
}) {
  const [failedUrl, setFailedUrl] = useState(null);

  const showImage = artwork && failedUrl !== artwork;

  return (
    <div
      className={`flex shrink-0 items-center justify-center overflow-hidden rounded-lg bg-surface ${className}`}
    >
      {showImage ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={artwork}
          alt={title ? `${title} artwork` : "Track artwork"}
          loading="lazy"
          onError={() => setFailedUrl(artwork)}
          className="h-full w-full object-cover"
        />
      ) : (
        <Music2 size={iconSize} className="text-accent" />
      )}
    </div>
  );
}
