import React, { useEffect, useRef } from 'react';
import { YOUTUBE_VIDEO_ID } from '../storyData';

declare global {
  interface Window {
    YT?: {
      Player: new (
        el: HTMLElement | string,
        opts: {
          height: string | number;
          width: string | number;
          videoId: string;
          playerVars?: Record<string, string | number>;
          events?: {
            onReady?: (e: { target: YTPlayer }) => void;
            onStateChange?: (e: { data: number; target: YTPlayer }) => void;
            onError?: () => void;
          };
        }
      ) => YTPlayer;
      PlayerState?: {
        ENDED: number;
        PLAYING: number;
        PAUSED: number;
      };
    };
    onYouTubeIframeAPIReady?: () => void;
  }
}

interface YTPlayer {
  playVideo: () => void;
  pauseVideo: () => void;
  mute: () => void;
  unMute: () => void;
  setVolume: (v: number) => void;
  seekTo: (s: number, allowSeekAhead?: boolean) => void;
  destroy: () => void;
}

interface YouTubeAudioProps {
  shouldPlay: boolean;
  muted: boolean;
  onStatusChange?: (playing: boolean) => void;
}

export const YouTubeAudio: React.FC<YouTubeAudioProps> = ({
  shouldPlay,
  muted,
  onStatusChange,
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const playerRef = useRef<YTPlayer | null>(null);
  const readyRef = useRef(false);
  const shouldPlayRef = useRef(shouldPlay);
  const mutedRef = useRef(muted);

  shouldPlayRef.current = shouldPlay;
  mutedRef.current = muted;

  useEffect(() => {
    let cancelled = false;

    const initPlayer = () => {
      if (cancelled || !containerRef.current || !window.YT?.Player || playerRef.current) return;
      const mount = document.createElement('div');
      containerRef.current.appendChild(mount);

      playerRef.current = new window.YT.Player(mount, {
        height: '1',
        width: '1',
        videoId: YOUTUBE_VIDEO_ID,
        playerVars: {
          autoplay: 0,
          controls: 0,
          disablekb: 1,
          fs: 0,
          iv_load_policy: 3,
          loop: 1,
          modestbranding: 1,
          playlist: YOUTUBE_VIDEO_ID,
          playsinline: 1,
          rel: 0,
          origin: window.location.origin,
        },
        events: {
          onReady: (event) => {
            readyRef.current = true;
            event.target.setVolume(85);
            if (mutedRef.current) {
              event.target.mute();
            } else {
              event.target.unMute();
            }
            if (shouldPlayRef.current) {
              try {
                event.target.playVideo();
              } catch {
                // Autoplay may still be blocked until direct gesture
              }
            }
          },
          onStateChange: (event) => {
            if (event.data === 0) {
              // Ended: manually loop for reliability
              event.target.seekTo(0, true);
              event.target.playVideo();
            }
            onStatusChange?.(event.data === 1);
          },
          onError: () => {
            onStatusChange?.(false);
          },
        },
      });
    };

    if (window.YT?.Player) {
      initPlayer();
    } else {
      const prevCallback = window.onYouTubeIframeAPIReady;
      window.onYouTubeIframeAPIReady = () => {
        prevCallback?.();
        initPlayer();
      };
      if (!document.querySelector('script[src="https://www.youtube.com/iframe_api"]')) {
        const tag = document.createElement('script');
        tag.src = 'https://www.youtube.com/iframe_api';
        tag.async = true;
        document.body.appendChild(tag);
      }
    }

    return () => {
      cancelled = true;
      if (playerRef.current) {
        try {
          playerRef.current.destroy();
        } catch {
          // ignore
        }
        playerRef.current = null;
        readyRef.current = false;
      }
    };
  }, [onStatusChange]);

  useEffect(() => {
    const p = playerRef.current;
    if (!p || !readyRef.current) return;
    try {
      if (muted) {
        p.mute();
      } else {
        p.unMute();
        p.setVolume(85);
      }
      if (shouldPlay) {
        p.playVideo();
      } else {
        p.pauseVideo();
      }
    } catch {
      // ignore player state errors before gesture
    }
  }, [shouldPlay, muted]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="fixed -left-[9999px] -top-[9999px] w-px h-px overflow-hidden opacity-0 pointer-events-none"
    />
  );
};
