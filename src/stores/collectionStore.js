import { createStore } from "zustand/vanilla";
import { persist, createJSONStorage } from "zustand/middleware";

const MAX_RECENT_TRACKS = 100;

export function createCollectionStore() {
  return createStore(
    persist(
      (set, get) => ({
        // Collection state
        likedTracks: [],
        recentTracks: [],

        // Liked songs
        toggleLike: (track) => {
          if (!track?.id) return;

          const { likedTracks } = get();

          const exists = likedTracks.some((item) => item.id === track.id);

          if (exists) {
            set({
              likedTracks: likedTracks.filter((item) => item.id !== track.id),
            });
          } else {
            set({
              likedTracks: [track, ...likedTracks],
            });
          }
        },

        isLiked: (trackId) => {
          return get().likedTracks.some((track) => track.id === trackId);
        },

        removeLikedTrack: (trackId) => {
          set((state) => ({
            likedTracks: state.likedTracks.filter(
              (track) => track.id !== trackId,
            ),
          }));
        },

        // Recently played songs
        addRecentTrack: (track) => {
          if (!track?.id) return;

          const recentTrack = {
            ...track,
            playedAt: Date.now(),
          };

          set((state) => ({
            recentTracks: [
              recentTrack,
              ...state.recentTracks.filter((item) => item.id !== track.id),
            ].slice(0, MAX_RECENT_TRACKS),
          }));
        },

        removeRecentTrack: (trackId) => {
          set((state) => ({
            recentTracks: state.recentTracks.filter(
              (track) => track.id !== trackId,
            ),
          }));
        },

        clearRecentTracks: () => {
          set({
            recentTracks: [],
          });
        },
      }),

      // Persistence configuration
      {
        name: "dofda3-collection",

        storage: createJSONStorage(() => localStorage),

        partialize: (state) => ({
          likedTracks: state.likedTracks,
          recentTracks: state.recentTracks,
        }),

        skipHydration: true,
      },
    ),
  );
}
