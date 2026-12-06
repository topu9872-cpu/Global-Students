"use client";

import {
  Maximize,
  Minimize,
  Pause,
  PictureInPicture,
  Play,
  RotateCcw,
  RotateCw,
  Repeat2,
  Volume2,
  VolumeX,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import type { KeyboardEvent, PointerEvent } from "react";
import type { ModuleData } from "./Dashboard_Types.ts/MyClasses.Details";

interface YouTubePlayer {
  destroy: () => void;
  getCurrentTime: () => number;
  getDuration: () => number;
  isMuted: () => boolean;
  mute: () => void;
  pauseVideo: () => void;
  playVideo: () => void;
  seekTo: (seconds: number, allowSeekAhead: boolean) => void;
  setPlaybackRate: (rate: number) => void;
  unMute: () => void;
}

interface YouTubeApi {
  Player: new (
    iframe: HTMLIFrameElement,
    options: {
      events: {
        onReady: (event: { target: YouTubePlayer }) => void;
        onStateChange: (event: { data: number; target: YouTubePlayer }) => void;
        onError: (event: { data: number }) => void;
      };
    },
  ) => YouTubePlayer;
}

declare global {
  interface Window {
    YT?: YouTubeApi;
    onYouTubeIframeAPIReady?: () => void;
  }
}

let youtubeApiPromise: Promise<YouTubeApi> | undefined;

const loadYouTubeApi = (): Promise<YouTubeApi> => {
  if (window.YT?.Player) return Promise.resolve(window.YT);
  if (youtubeApiPromise) return youtubeApiPromise;

  youtubeApiPromise = new Promise((resolve, reject) => {
    const previousCallback = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      previousCallback?.();
      if (window.YT?.Player) {
        resolve(window.YT);
      } else {
        reject(new Error("YouTube player API did not initialize."));
      }
    };

    let script = document.querySelector<HTMLScriptElement>(
      'script[src="https://www.youtube.com/iframe_api"]',
    );
    if (!script) {
      script = document.createElement("script");
      script.src = "https://www.youtube.com/iframe_api";
      script.async = true;
      document.head.appendChild(script);
    }

    script.addEventListener(
      "error",
      () => {
        youtubeApiPromise = undefined;
        reject(new Error("Unable to load the YouTube player API."));
      },
      { once: true },
    );
  });

  return youtubeApiPromise;
};

const formatTime = (seconds: number): string => {
  const safeSeconds = Number.isFinite(seconds) ? Math.max(0, seconds) : 0;
  const minutes = Math.floor(safeSeconds / 60);
  const remainingSeconds = Math.floor(safeSeconds % 60);
  return `${minutes}:${remainingSeconds.toString().padStart(2, "0")}`;
};

const formatRemainingTime = (currentTime: number, duration: number): string => {
  const remaining = Math.max(0, duration - currentTime);
  return remaining > 0 ? `-${formatTime(remaining)}` : "0:00";
};

const getTimelineTime = (
  clientX: number,
  element: HTMLElement,
  duration: number,
): number => {
  const bounds = element.getBoundingClientRect();
  if (bounds.width === 0) return 0;
  const position = Math.min(
    1,
    Math.max(0, (clientX - bounds.left) / bounds.width),
  );
  return position * duration;
};

export const courseModuleData: ModuleData = {
  id: "mod-11",
  missionTitle: "Mission 03 : BECOME A DATABASE ENGINEER",
  missionProgress: "1/11",
  missionDuration: "1 h 28 m",
  moduleNumber: 11,
  moduleTitle: "Module 11: Database Fundamentals, Keys & ER Diagrams",
  moduleDuration: "1 h 28 m",
  deadline: "1d : 3h",
  lessons: [],
};

interface VideoPlayerProps {
  watermarkEmail?: string;
  videoId?: string;
  videoTitle?: string;
  autoplay?: boolean;
  playbackRate?: number;
  quality?: string;
  onEnded?: () => void;
  onTimeUpdate?: (time: number) => void;
}

export interface SidebarVideoOption {
  id: string;
  title: string;
  youtubeId: string;
}

export const TEMPORARY_VIDEO_OPTIONS: SidebarVideoOption[] = [
  {
    id: "big-buck-bunny",
    title: "Big Buck Bunny (sample)",
    youtubeId: "YE7VzlLtp-4",
  },
  {
    id: "sintel",
    title: "Sintel (sample)",
    youtubeId: "eRsGyueVLvQ",
  },
];

const VideoPlayer = ({
  watermarkEmail = "topu9872@gmail.com",
  videoId = TEMPORARY_VIDEO_OPTIONS[0].youtubeId,
  videoTitle = TEMPORARY_VIDEO_OPTIONS[0].title,
  autoplay = false,
  playbackRate = 1,
  quality = "hd1080",
  onEnded,
  onTimeUpdate,
}: VideoPlayerProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const playerRef = useRef<YouTubePlayer | null>(null);
  const isSeekingRef = useRef(false);
  const pendingSeekTimeRef = useRef<number | null>(null);
  const onEndedRef = useRef(onEnded);
  const onTimeUpdateRef = useRef(onTimeUpdate);
  const lastReportedSecondRef = useRef(-1);
  const loopRestartPendingRef = useRef(false);
  const [isPlayerReady, setIsPlayerReady] = useState(false);
  const [isPlaying, setIsPlaying] = useState(autoplay);
  const [isMuted, setIsMuted] = useState(false);
  const isLoopingRef = useRef(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [isLooping, setIsLooping] = useState(false);
  const [hoverTime, setHoverTime] = useState<number | null>(null);
  const [isTimeReadoutHovered, setIsTimeReadoutHovered] = useState(false);
  const [isRemainingTimePinned, setIsRemainingTimePinned] = useState(false);
  const [playerError, setPlayerError] = useState("");
  const videoEmbedUrl = `https://www.youtube.com/embed/${encodeURIComponent(videoId)}?controls=0&playsinline=1&rel=0&autoplay=${autoplay ? 1 : 0}&enablejsapi=1&vq=${encodeURIComponent(quality)}`;

  useEffect(() => {
    onEndedRef.current = onEnded;
  }, [onEnded]);

  useEffect(() => {
    onTimeUpdateRef.current = onTimeUpdate;
  }, [onTimeUpdate]);

  useEffect(() => {
    let isCancelled = false;

    loadYouTubeApi()
      .then((youtube) => {
        if (isCancelled || !iframeRef.current) return;

        setIsPlayerReady(false);
        setIsPlaying(autoplay);
        setCurrentTime(0);
        setDuration(0);
        setHoverTime(null);
        setIsRemainingTimePinned(false);
        setPlayerError("");
        playerRef.current = new youtube.Player(iframeRef.current, {
          events: {
            onReady: ({ target }) => {
              if (!isCancelled) {
                setIsMuted(target.isMuted());
                setIsPlayerReady(true);
                if (autoplay) target.playVideo();
              }
            },
            onStateChange: ({ data, target }) => {
              if (isCancelled) return;
              setIsPlaying(data === 1);
              if (data === 0 && isLoopingRef.current) {
                if (loopRestartPendingRef.current) return;
                loopRestartPendingRef.current = true;
                target.seekTo(0, true);
                target.playVideo();
                setCurrentTime(0);
              } else if (data === 0) {
                onEndedRef.current?.();
              }
            },
            onError: ({ data }) => {
              if (!isCancelled) {
                setPlayerError(
                  `YouTube could not load this video (error ${data}).`,
                );
              }
            },
          },
        });
      })
      .catch((error: unknown) => {
        if (!isCancelled) {
          setPlayerError(
            error instanceof Error
              ? error.message
              : "Unable to initialize the YouTube player.",
          );
        }
      });

    return () => {
      isCancelled = true;
      playerRef.current?.destroy();
      playerRef.current = null;
    };
  }, [autoplay, quality, videoId]);

  useEffect(() => {
    if (isPlayerReady) playerRef.current?.setPlaybackRate(playbackRate);
  }, [isPlayerReady, playbackRate]);

  useEffect(() => {
    if (!isPlayerReady) return;

    const intervalId = window.setInterval(() => {
      const player = playerRef.current;
      if (!player) return;
      const playerDuration = player.getDuration();
      if (playerDuration > 0) setDuration(playerDuration);
      if (!isSeekingRef.current) {
        const time = player.getCurrentTime();
        if (Number.isFinite(time)) {
          setCurrentTime(time);
          const currentSecond = Math.floor(time);
          if (currentSecond !== lastReportedSecondRef.current) {
            lastReportedSecondRef.current = currentSecond;
            onTimeUpdateRef.current?.(time);
          }
          if (loopRestartPendingRef.current && time < playerDuration - 1) {
            loopRestartPendingRef.current = false;
          } else if (
            isLoopingRef.current &&
            !loopRestartPendingRef.current &&
            playerDuration > 0 &&
            time >= playerDuration - 0.5
          ) {
            loopRestartPendingRef.current = true;
            player.seekTo(0, true);
            player.playVideo();
            setCurrentTime(0);
          }
        }
      }
    }, 250);

    return () => window.clearInterval(intervalId);
  }, [isLooping, isPlayerReady]);

  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(document.fullscreenElement === containerRef.current);
    };

    document.addEventListener("fullscreenchange", handleFullscreenChange);
    return () =>
      document.removeEventListener("fullscreenchange", handleFullscreenChange);
  }, []);

  const togglePlayback = () => {
    const player = playerRef.current;
    if (!player) return;
    if (isPlaying) {
      player.pauseVideo();
    } else {
      player.playVideo();
    }
  };

  const toggleMute = () => {
    const player = playerRef.current;
    if (!player) return;
    if (player.isMuted()) {
      player.unMute();
      setIsMuted(false);
    } else {
      player.mute();
      setIsMuted(true);
    }
  };

  const seekTo = (time: number) => {
    setCurrentTime(time);
    lastReportedSecondRef.current = Math.floor(time);
    onTimeUpdateRef.current?.(time);
    playerRef.current?.seekTo(time, true);
  };

  const skipBy = (seconds: number) => {
    seekTo(Math.min(duration, Math.max(0, currentTime + seconds)));
  };

  const toggleLoop = () => {
    const nextLooping = !isLoopingRef.current;
    isLoopingRef.current = nextLooping;
    loopRestartPendingRef.current = false;
    setIsLooping(nextLooping);
  };

  const toggleFullscreen = async () => {
    const container = containerRef.current;
    if (!container) return;

    try {
      if (document.fullscreenElement === container) {
        await document.exitFullscreen();
      } else {
        await container.requestFullscreen();
      }
    } catch (error) {
      setPlayerError(
        error instanceof Error
          ? error.message
          : "Unable to change fullscreen mode.",
      );
    }
  };

  const handleTimelinePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (!isPlayerReady || duration <= 0) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    isSeekingRef.current = true;
    const time = getTimelineTime(event.clientX, event.currentTarget, duration);
    pendingSeekTimeRef.current = time;
    setHoverTime(time);
  };

  const handleTimelinePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (!isPlayerReady || duration <= 0) return;
    const time = getTimelineTime(event.clientX, event.currentTarget, duration);
    setHoverTime(time);
    if (isSeekingRef.current) {
      pendingSeekTimeRef.current = time;
    }
  };

  const handleTimelinePointerUp = (event: PointerEvent<HTMLDivElement>) => {
    isSeekingRef.current = false;
    if (pendingSeekTimeRef.current !== null) {
      seekTo(pendingSeekTimeRef.current);
      pendingSeekTimeRef.current = null;
    }
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
  };

  const handleTimelinePointerCancel = () => {
    isSeekingRef.current = false;
    pendingSeekTimeRef.current = null;
  };

  const handleTimelineKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (!isPlayerReady || duration <= 0) return;

    let time = currentTime;
    if (event.key === "ArrowLeft") time -= 5;
    else if (event.key === "ArrowRight") time += 5;
    else if (event.key === "Home") time = 0;
    else if (event.key === "End") time = duration;
    else return;

    event.preventDefault();
    setHoverTime(null);
    seekTo(Math.min(duration, Math.max(0, time)));
  };

  const progress = duration > 0 ? (currentTime / duration) * 100 : 0;

  return (
    <div
      ref={containerRef}
      className="relative aspect-video min-w-0 w-full overflow-hidden rounded-md border border-(--border-color) bg-black fullscreen:aspect-auto fullscreen:h-screen fullscreen:w-screen fullscreen:rounded-none"
    >
      <iframe
        key={`${videoId}-${quality}`}
        ref={iframeRef}
        title={videoTitle}
        src={videoEmbedUrl}
        className="absolute inset-0 h-full w-full border-0"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        referrerPolicy="strict-origin-when-cross-origin"
        allowFullScreen
      />
      <div className="absolute inset-x-0 bottom-0 z-30 bg-linear-to-t from-black/95 via-black/70 to-transparent px-4 pb-3 pt-8 text-white">
        <div className="flex items-center gap-3">
          <span className="min-w-11 text-xs tabular-nums">
            {formatTime(currentTime)}
          </span>
          <div
            role="slider"
            aria-label="Video timeline"
            aria-valuemin={0}
            aria-valuemax={duration}
            aria-valuenow={currentTime}
            aria-valuetext={`${formatTime(currentTime)} of ${formatTime(duration)}`}
            tabIndex={isPlayerReady && duration > 0 ? 0 : -1}
            onPointerDown={handleTimelinePointerDown}
            onPointerMove={handleTimelinePointerMove}
            onPointerUp={handleTimelinePointerUp}
            onPointerCancel={handleTimelinePointerCancel}
            onPointerLeave={() => {
              if (!isSeekingRef.current) setHoverTime(null);
            }}
            onKeyDown={handleTimelineKeyDown}
            className="group relative flex h-5 flex-1 touch-none items-center outline-none focus-visible:ring-2 focus-visible:ring-(--accent-color)"
          >
            <div className="pointer-events-none absolute h-1 w-full rounded-full bg-white/30" />
            <div
              className="pointer-events-none absolute h-1 rounded-full bg-(--accent-color)"
              style={{ width: `${progress}%` }}
            />
            <div
              className="pointer-events-none absolute h-3 w-3 rounded-full bg-(--accent-color) shadow transition-transform group-hover:scale-125"
              style={{ left: `${progress}%`, transform: "translateX(-50%)" }}
            />
            {hoverTime !== null && duration > 0 && (
              <>
                <span
                  className="pointer-events-none absolute bottom-full z-10 mb-1 -translate-x-1/2 whitespace-nowrap rounded bg-black/90 px-2 py-1 text-(length:--font-size-11) leading-tight text-white shadow"
                  style={{
                    left: `${Math.min(95, Math.max(5, (hoverTime / duration) * 100))}%`,
                  }}
                >
                  {formatTime(hoverTime)}
                </span>
                <div
                  className="pointer-events-none absolute h-3 w-3 -translate-x-1/2 rounded-full border-2 border-white bg-(--accent-color) shadow"
                  style={{ left: `${(hoverTime / duration) * 100}%` }}
                />
              </>
            )}
          </div>
          <button
            type="button"
            aria-label={
              isTimeReadoutHovered || isRemainingTimePinned
                ? `Remaining video time ${formatRemainingTime(currentTime, duration)}`
                : `Video duration ${formatTime(duration)}`
            }
            aria-pressed={isRemainingTimePinned}
            title="Hover or click to toggle remaining time"
            onPointerEnter={() => setIsTimeReadoutHovered(true)}
            onPointerLeave={() => setIsTimeReadoutHovered(false)}
            onFocus={() => setIsTimeReadoutHovered(true)}
            onBlur={() => setIsTimeReadoutHovered(false)}
            onClick={() => setIsRemainingTimePinned((isPinned) => !isPinned)}
            className="min-w-11 text-right text-xs tabular-nums hover:text-(--accent-color)"
          >
            {isTimeReadoutHovered || isRemainingTimePinned
              ? formatRemainingTime(currentTime, duration)
              : formatTime(duration)}
          </button>
        </div>
        <div className="mt-1 flex items-center justify-between gap-2">
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={togglePlayback}
              disabled={!isPlayerReady}
              aria-label={isPlaying ? "Pause video" : "Play video"}
              title={isPlaying ? "Pause" : "Play"}
              className="rounded-full p-1.5 transition-colors hover:bg-white/15 disabled:opacity-50"
            >
              {isPlaying ? (
                <Pause className="h-5 w-5 fill-current" />
              ) : (
                <Play className="h-5 w-5 fill-current" />
              )}
            </button>
            <button
              type="button"
              onClick={toggleMute}
              disabled={!isPlayerReady}
              aria-label={isMuted ? "Unmute video" : "Mute video"}
              aria-pressed={isMuted}
              title={isMuted ? "Unmute" : "Mute"}
              className="rounded-full p-1.5 transition-colors hover:bg-white/15 disabled:opacity-50"
            >
              {isMuted ? (
                <VolumeX className="h-5 w-5" />
              ) : (
                <Volume2 className="h-5 w-5" />
              )}
            </button>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => skipBy(-10)}
              disabled={!isPlayerReady || duration <= 0}
              aria-label="Rewind 10 seconds"
              title="Rewind 10 seconds"
              className="flex items-center gap-1 rounded-md border border-white/30 bg-white/10 px-2.5 py-1 text-sm font-bold transition-colors hover:bg-white/20 disabled:opacity-50"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>10s</span>
            </button>
            <button
              type="button"
              onClick={() => skipBy(10)}
              disabled={!isPlayerReady || duration <= 0}
              aria-label="Forward 10 seconds"
              title="Forward 10 seconds"
              className="flex items-center gap-1 rounded-md border border-white/30 bg-white/10 px-2.5 py-1 text-sm font-bold transition-colors hover:bg-white/20 disabled:opacity-50"
            >
              <RotateCw className="h-3.5 w-3.5" />
              <span>10s</span>
            </button>
            <button
              type="button"
              onClick={toggleLoop}
              aria-label={isLooping ? "Disable video loop" : "Enable video loop"}
              aria-pressed={isLooping}
              title={isLooping ? "Loop is on" : "Loop video"}
              className={`flex items-center rounded-md border px-2.5 py-1 text-sm font-bold transition-colors ${
                isLooping
                  ? "border-(--accent-color) bg-(--accent-color) text-white"
                  : "border-white/30 bg-white/10 text-white hover:bg-white/20"
              }`}
            >
              <Repeat2 className="h-4 w-4" />
            </button>
            <button
              type="button"
              disabled
              aria-label="Picture in Picture"
              title="Picture in Picture"
              className="flex items-center gap-1 rounded-md border border-white/30 bg-white/10 px-2.5 py-1 text-sm font-bold opacity-70"
            >
              <PictureInPicture className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={toggleFullscreen}
              aria-label={isFullscreen ? "Exit fullscreen" : "Enter fullscreen"}
              title={isFullscreen ? "Exit fullscreen" : "Fullscreen"}
              className="flex items-center gap-1 rounded-md border border-white/30 bg-white/10 px-2.5 py-1 text-sm font-bold transition-colors hover:bg-white/20"
            >
              {isFullscreen ? (
                <Minimize className="h-3.5 w-3.5" />
              ) : (
                <Maximize className="h-3.5 w-3.5" />
              )}
            </button>
          </div>
        </div>
      </div>
      {playerError && (
        <p
          role="alert"
          className="absolute left-3 top-3 z-30 rounded bg-black/80 px-3 py-2 text-sm text-red-300"
        >
          {playerError}
        </p>
      )}
      <span className="video-watermark-motion pointer-events-none absolute z-20 whitespace-nowrap px-2 py-1 text-blue-400 text-xs font-semibold tracking-wide">
        {watermarkEmail}
      </span>
    </div>
  );
};

export default VideoPlayer;
