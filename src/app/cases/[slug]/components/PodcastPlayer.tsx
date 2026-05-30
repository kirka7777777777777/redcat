"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { cn } from "@/shared/lib";
import styles from "../CaseDetail.module.scss";

export interface PodcastSpeaker {
  name: string;
  role: string;
  avatar: string;
}

type PodcastPlayerProps = {
  url: string;
  speakers: PodcastSpeaker[];
};

const PODCAST_TITLE = "Обсуждаем самое интересное и важное для вас";
const WAVE_BAR_COUNT = 50;
const SPEAKER_WAVE_RADII = [42, 48, 54];
const SPEAKER_WAVE_ARC_CX = 75;
const SPEAKER_WAVE_ARC_CY = 40;
const SPEAKER_WAVE_RX_SCALE = 1.2;
const SPEAKER_WAVE_RY_SCALE = 1.25;
const SPEAKER_WAVE_VIEWBOX = "-30 -8 56 96";

function formatAudioTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return "00:00";
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
}

function createWaveHeights(count: number): number[] {
  return Array.from({ length: count }, (_, index) => {
    const seed = Math.sin((index + 1) * 12.9898) * 43758.5453;
    const normalized = seed - Math.floor(seed);
    return 35 + normalized * 65;
  });
}

function speakerWaveArcPath(radius: number): string {
  const rx = radius * SPEAKER_WAVE_RX_SCALE;
  const ry = radius * SPEAKER_WAVE_RY_SCALE;
  const top = SPEAKER_WAVE_ARC_CY - ry;
  const bottom = SPEAKER_WAVE_ARC_CY + ry;
  return `M ${SPEAKER_WAVE_ARC_CX} ${top} A ${rx} ${ry} 0 0 0 ${SPEAKER_WAVE_ARC_CX} ${bottom}`;
}

function SpeakerSoundWaves({ mirrored = false }: { mirrored?: boolean }) {
  return (
    <svg
      className={cn(styles.speakerWaveSvg, mirrored && styles.speakerWaveSvgMirrored)}
      viewBox={SPEAKER_WAVE_VIEWBOX}
      preserveAspectRatio={mirrored ? "xMinYMid meet" : "xMaxYMid meet"}
      aria-hidden
    >
      {SPEAKER_WAVE_RADII.map((radius) => (
        <path
          key={radius}
          d={speakerWaveArcPath(radius)}
          fill="none"
          stroke="currentColor"
          strokeWidth="1.9"
          strokeLinecap="round"
        />
      ))}
    </svg>
  );
}

export function PodcastPlayer({ url, speakers }: PodcastPlayerProps) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const waveformRef = useRef<HTMLDivElement>(null);
  const waveHeights = useMemo(() => createWaveHeights(WAVE_BAR_COUNT), []);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState("00:00");
  const [durationLabel, setDurationLabel] = useState("00:00");
  const [durationSec, setDurationSec] = useState(0);
  const [progress, setProgress] = useState(0);
  const [playbackSpeed, setPlaybackSpeed] = useState("1x");

  useEffect(() => {
    setProgress(0);
    setCurrentTime("00:00");
    setDurationLabel("00:00");
    setDurationSec(0);
    setIsPlaying(false);
  }, [url]);

  const seekToRatio = useCallback(
    (ratio: number) => {
      const audio = audioRef.current;
      if (!audio || !Number.isFinite(durationSec) || durationSec <= 0) return;

      const clamped = Math.max(0, Math.min(1, ratio));
      audio.currentTime = clamped * durationSec;
      setProgress(clamped);
      setCurrentTime(formatAudioTime(audio.currentTime));
    },
    [durationSec]
  );

  const handleWaveformPointer = useCallback(
    (clientX: number) => {
      const waveform = waveformRef.current;
      if (!waveform) return;

      const rect = waveform.getBoundingClientRect();
      if (rect.width <= 0) return;

      seekToRatio((clientX - rect.left) / rect.width);
    },
    [seekToRatio]
  );

  const handleWaveformClick = useCallback(
    (event: React.MouseEvent<HTMLDivElement>) => {
      handleWaveformPointer(event.clientX);
    },
    [handleWaveformPointer]
  );

  const handleWaveformKeyDown = useCallback(
    (event: React.KeyboardEvent<HTMLDivElement>) => {
      if (!durationSec) return;

      const stepSec = 10;
      if (event.key === "ArrowRight") {
        event.preventDefault();
        seekToRatio(progress + stepSec / durationSec);
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        seekToRatio(progress - stepSec / durationSec);
      }
    },
    [durationSec, progress, seekToRatio]
  );

  const togglePlay = useCallback(async () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (audio.paused) {
      try {
        await audio.play();
        setIsPlaying(true);
      } catch {
        setIsPlaying(false);
      }
      return;
    }

    audio.pause();
    setIsPlaying(false);
  }, []);

  const toggleSpeed = useCallback(() => {
    const audio = audioRef.current;
    const speeds = [0.5, 1, 1.5, 2];
    const labels = ["0.5x", "1x", "1.5x", "2x"];
    const currentIndex = labels.indexOf(playbackSpeed);
    const nextIndex = (currentIndex + 1) % speeds.length;

    if (audio) audio.playbackRate = speeds[nextIndex];
    setPlaybackSpeed(labels[nextIndex]);
  }, [playbackSpeed]);

  const filledBars = progress * WAVE_BAR_COUNT;
  const playedBars = Math.floor(filledBars);
  const activeBarFill = filledBars - playedBars;

  return (
    <div className={styles.podcastPlayer}>
      <div className={styles.podcastHeader}>
        <p className={styles.podcastTitle}>{PODCAST_TITLE}</p>
      </div>

      {speakers.length > 0 && (
        <div className={styles.podcastSpeakers}>
          {speakers.map((speaker, index) => (
            <div key={`${speaker.name}-${index}`} className={styles.speaker}>
              <div className={styles.speakerAvatar}>
                <SpeakerSoundWaves />
                <Image
                  src={speaker.avatar}
                  alt={speaker.name}
                  width={80}
                  height={80}
                  className={styles.speakerAvatarImg}
                />
                <SpeakerSoundWaves mirrored />
              </div>
              <div className={styles.speakerInfo}>
                <p className={styles.speakerName}>{speaker.name}</p>
                <p className={styles.speakerRole}>{speaker.role}</p>
              </div>
            </div>
          ))}
        </div>
      )}

      <div className={styles.podcastControls}>
        <button type="button" className={styles.playButton} onClick={togglePlay}>
          {isPlaying ? (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="white" aria-hidden>
              <rect x="6" y="4" width="4" height="16" />
              <rect x="14" y="4" width="4" height="16" />
            </svg>
          ) : (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="white" aria-hidden>
              <path d="M8 5v14l11-7z" />
            </svg>
          )}
        </button>

        <div className={styles.podcastTimeline}>
          <div
            ref={waveformRef}
            className={styles.waveform}
            role="slider"
            tabIndex={0}
            aria-label="Прогресс подкаста"
            aria-valuemin={0}
            aria-valuemax={durationSec || 0}
            aria-valuenow={progress * (durationSec || 0)}
            aria-valuetext={`${currentTime} из ${durationLabel}`}
            onClick={handleWaveformClick}
            onKeyDown={handleWaveformKeyDown}
          >
            {waveHeights.map((height, index) => {
              const isPlayed = index < playedBars;
              const isActive = index === playedBars && activeBarFill > 0 && activeBarFill < 1;

              return (
                <div
                  key={index}
                  className={cn(styles.waveBar, isPlayed && styles.waveBarPlayed)}
                  style={{
                    height: `${height}%`,
                    ...(isActive
                      ? {
                          background: `linear-gradient(to right, var(--accent-primary) ${activeBarFill * 100}%, #e3e3e3 ${activeBarFill * 100}%)`,
                        }
                      : undefined),
                  }}
                />
              );
            })}
          </div>

          <div className={styles.podcastMeta}>
            <span className={styles.currentTime}>{currentTime}</span>
            <span className={styles.duration}>/ {durationLabel}</span>
            <button type="button" className={styles.speedButton} onClick={toggleSpeed}>
              {playbackSpeed}
            </button>
          </div>
        </div>
      </div>

      <audio
        ref={audioRef}
        src={url}
        preload="metadata"
        onLoadedMetadata={(event) => {
          const audio = event.currentTarget;
          const total = audio.duration;
          setDurationSec(Number.isFinite(total) ? total : 0);
          setDurationLabel(formatAudioTime(total));
        }}
        onTimeUpdate={(event) => {
          const audio = event.currentTarget;
          const total = audio.duration;
          setCurrentTime(formatAudioTime(audio.currentTime));
          if (Number.isFinite(total) && total > 0) {
            setProgress(audio.currentTime / total);
          }
        }}
        onEnded={() => setIsPlaying(false)}
        onPause={() => setIsPlaying(false)}
        onPlay={() => setIsPlaying(true)}
        className={styles.podcastAudio}
      />
    </div>
  );
}
