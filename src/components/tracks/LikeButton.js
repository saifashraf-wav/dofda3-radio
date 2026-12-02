"use client";

import { Heart } from "lucide-react";

import {
  useCollectionStore,
  useCollectionReady,
} from "@/context/CollectionStoreProvider";

export default function LikeButton({ track, size = 22 }) {
  const isReady = useCollectionReady();

  const isLiked = useCollectionStore((state) =>
    state.likedTracks.some((item) => item.id === track?.id),
  );

  const toggleLike = useCollectionStore((state) => state.toggleLike);

  function handleLike() {
    if (!track?.id || !isReady) return;

    toggleLike(track);
  }

  return (
    <button
      type="button"
      disabled={!track?.id || !isReady}
      onClick={handleLike}
      aria-label={isLiked ? "Remove from liked songs" : "Add to liked songs"}
      aria-pressed={isLiked}
      title={isLiked ? "Remove from liked songs" : "Add to liked songs"}
      className={`shrink-0 cursor-pointer rounded-full p-2 transition-colors hover:text-accent disabled:cursor-not-allowed disabled:opacity-40 ${
        isLiked ? "text-accent" : "text-foreground"
      }`}
    >
      <Heart size={size} fill={isLiked ? "currentColor" : "none"} />
    </button>
  );
}
