"use client";

import { usePlayerStore } from "@/context/PlayerStoreProvider";

import TrackInfo from "./TrackInfo";
import RadioStatus from "./RadioStatus";
import ProgressBar from "./ProgressBar";
import PlayerControls from "./PlayerControls";
import ErrorMessage from "@/components/ui/ErrorMessage";
import VolumeControl from "./VolumeControl";

export default function MusicPlayer() {
  const selectedGenre = usePlayerStore((state) => state.selectedGenre);
  const currentTrack = usePlayerStore((state) => state.currentTrack);

  const isPlaying = usePlayerStore((state) => state.isPlaying);

  const shouldPlay = usePlayerStore((state) => state.shouldPlay);

  const currentTime = usePlayerStore((state) => state.currentTime);

  const duration = usePlayerStore((state) => state.duration);

  const shuffle = usePlayerStore((state) => state.shuffle);

  const repeat = usePlayerStore((state) => state.repeat);

  const volume = usePlayerStore((state) => state.volume);

  const muted = usePlayerStore((state) => state.muted);

  const isLoading = usePlayerStore((state) => state.isLoading);

  const isBuffering = usePlayerStore((state) => state.isBuffering);

  const error = usePlayerStore((state) => state.error);

  // Actions
  const togglePlay = usePlayerStore((state) => state.togglePlay);

  const nextTrack = usePlayerStore((state) => state.nextTrack);

  const previousTrack = usePlayerStore((state) => state.previousTrack);

  const seek = usePlayerStore((state) => state.seek);

  const setVolume = usePlayerStore((state) => state.setVolume);

  const toggleMute = usePlayerStore((state) => state.toggleMute);

  const toggleShuffle = usePlayerStore((state) => state.toggleShuffle);

  const toggleRepeat = usePlayerStore((state) => state.toggleRepeat);

  const playbackSource = usePlayerStore((state) => state.playbackSource);

  return (
    <section className="mx-auto w-full max-w-xl space-y-4 rounded-2xl bg-surface p-4 sm:space-y-5 sm:p-6">
      {isLoading && (
        <p className="text-center text-sm opacity-70">
          Loading radio tracks...
        </p>
      )}

      {error && <ErrorMessage message={error} onRetry={togglePlay} />}

      <TrackInfo track={currentTrack} />

      <RadioStatus
        isPlaying={isPlaying}
        genre={selectedGenre || currentTrack?.genre}
        hasTrack={!!currentTrack}
        isBuffering={isBuffering}
        playbackSource={playbackSource}
      />

      <ProgressBar
        currentTime={currentTime}
        duration={duration}
        onSeek={seek}
      />
      <PlayerControls
        isPlaying={shouldPlay}
        onPlayPause={togglePlay}
        onNext={nextTrack}
        onPrevious={previousTrack}
        shuffle={shuffle}
        onShuffle={toggleShuffle}
        repeat={repeat}
        onRepeat={toggleRepeat}
        disabled={isLoading || !currentTrack}
        isLoading={isLoading}
      />

      <div className="flex justify-end">
        <VolumeControl
          volume={volume}
          muted={muted}
          onVolumeChange={setVolume}
          onMute={toggleMute}
        />
      </div>
    </section>
  );
}
