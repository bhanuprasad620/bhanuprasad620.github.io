import React, { useEffect, useRef, useState } from 'react';
import { Maximize2, Minimize2, Pause, Play, Volume2, VolumeX } from 'lucide-react';

interface VideoPlayerProps {
  src: string;
  poster: string;
  title: string;
  durationLabel?: string;
  aspectClassName?: string;
  chapters?: { time: number; label: string }[];
}

function formatTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return '0:00';
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}

export const VideoPlayer: React.FC<VideoPlayerProps> = ({
  src,
  poster,
  title,
  durationLabel,
  aspectClassName = 'aspect-video',
  chapters,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  const [hasLoaded, setHasLoaded] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [volume, setVolume] = useState(0.85);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);

  useEffect(() => {
    const onFsChange = () => {
      setIsFullscreen(document.fullscreenElement === containerRef.current);
    };
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  const startAndPlay = (seekToSeconds?: number) => {
    if (!hasLoaded) {
      setHasLoaded(true);
      requestAnimationFrame(() => {
        const video = videoRef.current;
        if (!video) return;
        video.volume = volume;
        video.muted = isMuted;
        if (typeof seekToSeconds === 'number') {
          const onMeta = () => {
            video.currentTime = seekToSeconds;
            video.removeEventListener('loadedmetadata', onMeta);
          };
          video.addEventListener('loadedmetadata', onMeta);
        }
        video.play().catch(() => {});
      });
      return;
    }

    const video = videoRef.current;
    if (!video) return;
    if (typeof seekToSeconds === 'number') {
      video.currentTime = seekToSeconds;
      video.play().catch(() => {});
      return;
    }
    if (video.paused) {
      video.play().catch(() => {});
    } else {
      video.pause();
    }
  };

  const toggleMute = () => {
    const video = videoRef.current;
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);
    if (video) {
      video.muted = nextMuted;
    }
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const nextVol = parseFloat(e.target.value);
    setVolume(nextVol);
    const muted = nextVol === 0;
    setIsMuted(muted);
    if (videoRef.current) {
      videoRef.current.volume = nextVol;
      videoRef.current.muted = muted;
    }
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const nextTime = parseFloat(e.target.value);
    setCurrentTime(nextTime);
    if (videoRef.current) {
      videoRef.current.currentTime = nextTime;
    }
  };

  const toggleFullscreen = () => {
    const el = containerRef.current;
    if (!el) return;
    if (document.fullscreenElement === el) {
      document.exitFullscreen().catch(() => {});
    } else if (el.requestFullscreen) {
      el.requestFullscreen().catch(() => {});
    }
  };

  const progressPercent = duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0;

  return (
    <div className="space-y-3">
      <div
        ref={containerRef}
        className={`group relative w-full overflow-hidden rounded-xl border border-white/[0.08] bg-[#07080A] ${aspectClassName}`}
      >
        {/* Lazy-loaded video element: src is attached only once clicked */}
        <video
          ref={videoRef}
          className="h-full w-full cursor-pointer object-contain bg-black"
          poster={poster}
          preload="none"
          playsInline
          onClick={() => startAndPlay()}
          onPlay={() => setIsPlaying(true)}
          onPause={() => setIsPlaying(false)}
          onEnded={() => setIsPlaying(false)}
          onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
          onLoadedMetadata={(e) => setDuration(e.currentTarget.duration)}
          aria-label={title}
        >
          {hasLoaded && <source src={src} type="video/mp4" />}
        </video>

        {/* Click-to-play Poster Overlay before first playback */}
        {!hasLoaded && (
          <button
            type="button"
            onClick={() => startAndPlay()}
            aria-label={`Play ${title}`}
            className="absolute inset-0 flex flex-col items-center justify-center bg-black/35 transition-colors duration-200 hover:bg-black/25 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <span className="flex h-16 w-16 items-center justify-center rounded-full border border-white/20 bg-[#0B0C0F]/85 text-[#F4F4F5] shadow-2xl backdrop-blur-sm transition-transform duration-200 group-hover:scale-105 group-hover:border-accent/60 group-hover:text-accent">
              <Play className="ml-0.5 h-6 w-6 fill-current" />
            </span>
            <span className="mt-3 rounded-full border border-white/10 bg-[#0B0C0F]/80 px-3.5 py-1 font-mono text-xs tracking-wide text-[#E4E4E7] backdrop-blur-sm">
              Watch Gameplay {durationLabel ? `· ${durationLabel}` : ''}
            </span>
          </button>
        )}

        {/* Custom Minimal Controls Bar */}
        {hasLoaded && (
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/55 to-transparent px-4 pb-3 pt-8 opacity-100 transition-opacity duration-200 sm:opacity-0 sm:group-hover:opacity-100 sm:focus-within:opacity-100">
            {/* Scrubber */}
            <div className="relative mb-2.5 flex items-center">
              <div className="h-1 w-full overflow-hidden rounded-full bg-white/20">
                <div
                  className="h-full bg-accent transition-all duration-75"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
              <input
                type="range"
                min={0}
                max={duration || 0}
                step={0.1}
                value={currentTime}
                onChange={handleSeek}
                aria-label="Seek video"
                className="absolute inset-0 h-4 w-full cursor-pointer opacity-0"
              />
            </div>

            <div className="flex items-center justify-between gap-3 text-xs text-[#E4E4E7]">
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => startAndPlay()}
                  aria-label={isPlaying ? 'Pause' : 'Play'}
                  className="flex h-8 w-8 items-center justify-center rounded-md text-white transition-colors hover:bg-white/10 hover:text-accent"
                >
                  {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4 fill-current" />}
                </button>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={toggleMute}
                    aria-label={isMuted ? 'Unmute' : 'Mute'}
                    className="flex h-8 w-8 items-center justify-center rounded-md text-white transition-colors hover:bg-white/10 hover:text-accent"
                  >
                    {isMuted || volume === 0 ? (
                      <VolumeX className="h-4 w-4" />
                    ) : (
                      <Volume2 className="h-4 w-4" />
                    )}
                  </button>
                  <input
                    type="range"
                    min={0}
                    max={1}
                    step={0.05}
                    value={isMuted ? 0 : volume}
                    onChange={handleVolumeChange}
                    aria-label="Volume"
                    className="hidden h-1 w-20 cursor-pointer accent-[#D9A441] sm:block"
                  />
                </div>

                <span className="font-mono text-[11px] text-[#A1A1AA]">
                  {formatTime(currentTime)} / {formatTime(duration)}
                </span>
              </div>

              <button
                type="button"
                onClick={toggleFullscreen}
                aria-label={isFullscreen ? 'Exit fullscreen' : 'Fullscreen'}
                className="flex h-8 w-8 items-center justify-center rounded-md text-white transition-colors hover:bg-white/10 hover:text-accent"
              >
                {isFullscreen ? (
                  <Minimize2 className="h-4 w-4" />
                ) : (
                  <Maximize2 className="h-4 w-4" />
                )}
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Optional Chapter Jump Pills */}
      {chapters && chapters.length > 0 && (
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-mono text-[11px] uppercase tracking-wider text-[#71717A]">
            Chapters:
          </span>
          {chapters.map((chapter) => (
            <button
              key={chapter.label}
              type="button"
              onClick={() => startAndPlay(chapter.time)}
              className="inline-flex items-center gap-1.5 rounded-md border border-white/[0.08] bg-surface px-2.5 py-1 text-xs text-[#D4D4D8] transition-colors hover:border-accent/40 hover:text-white"
            >
              <span className="font-mono text-[11px] text-accent">{formatTime(chapter.time)}</span>
              <span>{chapter.label}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
};
