"use client";

import { useEffect, useRef } from "react";

import { usePlayerStore } from "@/context/PlayerStoreProvider";

import {
  useCollectionStore,
  useCollectionReady,
} from "@/context/CollectionStoreProvider";

export default function AudioEngine() {
  // References
  const audioRef = useRef(null);
  const lastRecordedVersion = useRef(null);

  // Collection store
  const isCollectionReady = useCollectionReady();

  const addRecentTrack = useCollectionStore((state) => state.addRecentTrack);

  // Player state
  const currentTrack = usePlayerStore((state) => state.currentTrack);

  const isPlaying = usePlayerStore((state) => state.isPlaying);

  const shouldPlay = usePlayerStore((state) => state.shouldPlay);

  const playbackVersion = usePlayerStore((state) => state.playbackVersion);

  const volume = usePlayerStore((state) => state.volume);

  const muted = usePlayerStore((state) => state.muted);

  const repeat = usePlayerStore((state) => state.repeat);

  const seekRequest = usePlayerStore((state) => state.seekRequest);

  // Player actions
  const setIsPlaying = usePlayerStore((state) => state.setIsPlaying);

  const setCurrentTime = usePlayerStore((state) => state.setCurrentTime);

  const setDuration = usePlayerStore((state) => state.setDuration);

  const setIsBuffering = usePlayerStore((state) => state.setIsBuffering);

  const nextTrack = usePlayerStore((state) => state.nextTrack);

  const handlePlaybackError = usePlayerStore(
    (state) => state.handlePlaybackError,
  );

  // 1. Change or restart the audio source
  useEffect(() => {
    const audio = audioRef.current;

    if (!audio) return;

    audio.pause();

    if (!currentTrack?.audioUrl) {
      audio.removeAttribute("src");
    } else {
      audio.src = currentTrack.audioUrl;
    }

    audio.load();
  }, [currentTrack, playbackVersion]);

  // 2. Synchronize playback
  useEffect(() => {
    const audio = audioRef.current;

    if (!audio || !currentTrack) return;

    let cancelled = false;

    if (shouldPlay) {
      audio.play().catch((error) => {
        if (cancelled || error.name === "AbortError") {
          return;
        }

        handlePlaybackError(
          "Could not play this track. Press Play to retry or skip it.",
        );
      });
    } else {
      audio.pause();
    }

    return () => {
      cancelled = true;
    };
  }, [shouldPlay, currentTrack, playbackVersion, handlePlaybackError]);

  // 3. Synchronize volume and mute
  useEffect(() => {
    const audio = audioRef.current;

    if (!audio) return;

    audio.volume = volume;
    audio.muted = muted;
  }, [volume, muted]);

  // 4. Synchronize seek requests
  useEffect(() => {
    const audio = audioRef.current;

    if (!audio || !seekRequest || !Number.isFinite(audio.duration)) {
      return;
    }

    audio.currentTime = Math.max(0, Math.min(seekRequest.time, audio.duration));

    setCurrentTime(audio.currentTime);
  }, [seekRequest, setCurrentTime]);

  // 5. Record listening history
  useEffect(() => {
    if (!isCollectionReady || !isPlaying || !currentTrack) {
      return;
    }

    // Prevent recording the same playback session twice
    if (lastRecordedVersion.current === playbackVersion) {
      return;
    }

    lastRecordedVersion.current = playbackVersion;

    addRecentTrack(currentTrack);
  }, [
    isCollectionReady,
    isPlaying,
    currentTrack,
    playbackVersion,
    addRecentTrack,
  ]);

  // 6. Listen to browser audio events
  return (
    <audio
      ref={audioRef}
      preload="metadata"
      loop={repeat}
      onPlaying={() => {
        setIsPlaying(true);
        setIsBuffering(false);
      }}
      onPause={() => {
        setIsPlaying(false);
        setIsBuffering(false);
      }}
      onWaiting={() => {
        if (shouldPlay) {
          setIsBuffering(true);
        }
      }}
      onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
      onLoadedMetadata={(e) => {
        const duration = e.currentTarget.duration;

        setDuration(Number.isFinite(duration) ? duration : 0);
      }}
      onEnded={nextTrack}
      onError={() => {
        if (currentTrack) {
          handlePlaybackError("Track unavailable. Try another song.");
        }
      }}
    />
  );
}
