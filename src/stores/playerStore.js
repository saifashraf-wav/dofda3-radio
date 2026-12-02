import { createStore } from "zustand/vanilla";
import { getRadioTracks } from "@/services/music";
import { GENRES } from "@/data/genres";

export function createPlayerStore() {
  return createStore((set, get) => ({
    // Playlist
    tracks: [],
    currentIndex: 0,
    currentTrack: null,
    playbackSource: null,

    // Playback state
    isPlaying: false,
    shouldPlay: false,
    currentTime: 0,
    duration: 0,
    playbackVersion: 0,

    // Preferences
    shuffle: false,
    repeat: false,
    volume: 0.7,
    muted: false,

    // Status
    isLoading: false,
    isBuffering: false,
    error: null,
    selectedGenre: null,
    radioRequestId: 0,

    playQueue: (tracks, index = 0, source = "search") => {
      if (!Array.isArray(tracks) || !tracks.length) {
        return;
      }

      if (!tracks[index]?.audioUrl) {
        return;
      }

      const selectedTrack = tracks[index];

      const playableTracks = tracks.filter(
        (track) => track?.id && track?.audioUrl,
      );

      const selectedIndex = playableTracks.findIndex(
        (track) => track.id === selectedTrack.id,
      );

      if (selectedIndex === -1) return;

      set((state) => ({
        // Invalidate pending radio requests
        radioRequestId: state.radioRequestId + 1,

        // Playback source
        playbackSource: source,
        selectedGenre: null,
        isLoading: false,

        // Queue
        tracks: playableTracks,
        currentIndex: selectedIndex,
        currentTrack: playableTracks[selectedIndex],

        // Playback state
        currentTime: 0,
        duration: 0,
        shouldPlay: true,
        isPlaying: false,
        isBuffering: true,
        seekRequest: null,

        playbackVersion: state.playbackVersion + 1,

        error: null,
      }));
    },
    playFromSearch: (tracks, index) => {
      get().playQueue(tracks, index, "search");
    },

    // Playlist actions
    setTracks: (tracks) =>
      set({
        tracks,
        currentIndex: 0,
        currentTrack: tracks[0] || null,
        currentTime: 0,
        duration: 0,
        shouldPlay: false,
        isPlaying: false,
        error: null,
        isBuffering: false,
      }),

    playTrack: (index) => {
      const { tracks, playbackVersion } = get();

      const track = tracks[index];

      if (!track) return;

      set({
        currentIndex: index,
        currentTrack: track,
        currentTime: 0,
        duration: 0,
        shouldPlay: true,
        isPlaying: false,
        seekRequest: null,
        playbackVersion: playbackVersion + 1,
        error: null,
        isBuffering: true,
      });
    },

    // Playback actions
    togglePlay: () => {
      const {
        currentTrack,
        selectedGenre,
        isLoading,
        startRadio,
        startRandomRadio,
      } = get();

      if (isLoading) return;

      if (!currentTrack) {
        return selectedGenre ? startRadio(selectedGenre) : startRandomRadio();
      }

      set((state) => ({
        shouldPlay: !state.shouldPlay,
        error: null,
      }));
    },

    nextTrack: () => {
      const { tracks, currentIndex, shuffle, playTrack } = get();

      if (!tracks.length) return;

      let nextIndex;

      if (shuffle && tracks.length > 1) {
        const offset = 1 + Math.floor(Math.random() * (tracks.length - 1));

        nextIndex = (currentIndex + offset) % tracks.length;
      } else {
        nextIndex = (currentIndex + 1) % tracks.length;
      }

      playTrack(nextIndex);
    },

    previousTrack: () => {
      const { tracks, currentIndex, playTrack } = get();

      if (!tracks.length) return;

      const previousIndex = (currentIndex - 1 + tracks.length) % tracks.length;

      playTrack(previousIndex);
    },

    // Seeking
    seekRequest: null,

    seek: (time) =>
      set({
        seekRequest: { time },
      }),

    // State setters
    setIsPlaying: (isPlaying) => set({ isPlaying }),

    setShouldPlay: (shouldPlay) => set({ shouldPlay }),

    setCurrentTime: (currentTime) => set({ currentTime }),

    setDuration: (duration) => set({ duration }),

    setVolume: (volume) =>
      set({
        volume: Math.max(0, Math.min(1, volume)),
        muted: false,
      }),

    toggleMute: () =>
      set((state) => ({
        muted: !state.muted,
      })),

    toggleShuffle: () =>
      set((state) => ({
        shuffle: !state.shuffle,
      })),

    toggleRepeat: () =>
      set((state) => ({
        repeat: !state.repeat,
      })),

    setIsLoading: (isLoading) => set({ isLoading }),

    setIsBuffering: (isBuffering) => set({ isBuffering }),

    setError: (error) => set({ error }),

    handlePlaybackError: (error) =>
      set({
        error,
        shouldPlay: false,
        isPlaying: false,
        isBuffering: false,
      }),
    startRandomRadio: () => {
      const randomIndex = Math.floor(Math.random() * GENRES.length);

      const genre = GENRES[randomIndex];

      return get().startRadio(genre);
    },

    startRadio: async (genre) => {
      if (!GENRES.includes(genre)) return;

      const requestId = get().radioRequestId + 1;

      set({
        radioRequestId: requestId,
        playbackSource: "radio",
        selectedGenre: genre,
        isLoading: true,
        shouldPlay: false,
        isPlaying: false,
        isBuffering: false,
        currentTrack: null,
        tracks: [],
        currentIndex: 0,
        currentTime: 0,
        duration: 0,
        error: null,
      });

      try {
        const tracks = await getRadioTracks(genre);

        // Ignore outdated requests
        if (get().radioRequestId !== requestId) {
          return;
        }

        if (!tracks.length) {
          throw new Error(`No tracks found for ${genre}`);
        }

        get().setTracks(tracks);
        get().playTrack(0);
      } catch (error) {
        if (get().radioRequestId === requestId) {
          set({
            error: error.message,
            shouldPlay: false,
            isPlaying: false,
            isBuffering: false,
          });
        }
      } finally {
        if (get().radioRequestId === requestId) {
          set({ isLoading: false });
        }
      }
    },
  }));
}
