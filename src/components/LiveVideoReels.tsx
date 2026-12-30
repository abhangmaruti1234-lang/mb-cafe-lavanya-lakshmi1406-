import { useEffect, useRef, useState } from "react";
import {
  Maximize2,
  Pause,
  Play,
  Volume2,
  VolumeX,
} from "lucide-react";
import { VIDEO_REELS } from "../data/cafeData";
import { SafeImage } from "./SafeImage";

export function LiveVideoReels() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const [videoError, setVideoError] = useState(false);
  const [retryCount, setRetryCount] = useState(0);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const isMutedRef = useRef(isMuted);
  isMutedRef.current = isMuted;

  const activeReel = VIDEO_REELS[activeIndex] ?? VIDEO_REELS[0];

  useEffect(() => {
    setVideoError(false);
    const el = videoRef.current;
    if (!el) return;

    el.muted = isMutedRef.current;
    const playPromise = el.play();
    if (playPromise !== undefined) {
      playPromise
        .then(() => {
          setIsPlaying(true);
        })
        .catch(() => {
          setIsPlaying(false);
        });
    }
  }, [activeIndex, retryCount]);

  useEffect(() => {
    const el = videoRef.current;
    if (el) {
      el.muted = isMuted;
    }
  }, [isMuted]);

  const togglePlay = () => {
    const el = videoRef.current;
    if (!el) return;
    if (el.paused) {
      el.play()
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false));
    } else {
      el.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = () => {
    const el = videoRef.current;
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);
    if (el) {
      el.muted = nextMuted;
      if (!nextMuted && el.paused) {
        el.play()
          .then(() => setIsPlaying(true))
          .catch(() => {});
      }
    }
  };

  const handleFullscreen = () => {
    const el = videoRef.current;
    if (!el) return;
    if (typeof el.requestFullscreen === "function") {
      el.requestFullscreen().catch(() => {
        // Ignore if browser blocks programmatic fullscreen
      });
    }
  };

  return (
    <section
      id="reels"
      className="max-w-6xl w-full mx-auto px-6 lg:px-8 py-14 sm:py-20"
    >
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-7">
        <div className="flex flex-col gap-1.5">
          <span className="text-[13px] font-medium text-light-secondary tracking-wide">
            Live Video Tour
          </span>
          <h2 className="font-headline text-[28px] sm:text-[36px] leading-[1.2] font-bold text-espresso text-balance">
            Life Looks Better at MB's.
          </h2>
        </div>
        <p className="text-sm text-light-on-surface-variant max-w-sm">
          Watch all 7 real reels from inside our cafe, live kitchen, and birthday surprises.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
        {/* Main Live Video Player */}
        <div className="lg:col-span-5 flex flex-col gap-3">
          <div className="relative rounded-[24px] overflow-hidden bg-black aspect-[9/16] max-h-[560px] w-full mx-auto shadow-xl border border-light-outline-variant/40">
            {videoError ? (
              <div className="w-full h-full relative flex flex-col items-center justify-center">
                <SafeImage
                  src={activeReel.poster}
                  alt={activeReel.title}
                  className="w-full h-full object-cover opacity-70"
                />
                <button
                  type="button"
                  onClick={() => {
                    setVideoError(false);
                    setRetryCount((c) => c + 1);
                  }}
                  className="absolute rounded-full bg-light-accent text-light-on-accent px-5 py-2.5 text-sm font-medium cursor-pointer"
                >
                  Retry Video
                </button>
              </div>
            ) : (
              <video
                ref={videoRef}
                key={`${activeReel.id}-${retryCount}`}
                src={activeReel.src}
                poster={activeReel.poster}
                playsInline
                autoPlay
                loop
                muted={isMuted}
                preload="metadata"
                onClick={togglePlay}
                onPlay={() => setIsPlaying(true)}
                onPause={() => setIsPlaying(false)}
                onError={() => setVideoError(true)}
                className="w-full h-full object-cover cursor-pointer"
              />
            )}

            {/* Bottom Scrim & Live Controls */}
            <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent p-4 pt-16 flex flex-col gap-3">
              <div>
                <p className="text-xs font-medium text-golden-amber">
                  {activeReel.category} · {activeIndex + 1} / {VIDEO_REELS.length}
                </p>
                <h3 className="font-title text-base font-semibold text-white leading-snug mt-0.5">
                  {activeReel.title}
                </h3>
                <p className="text-xs text-white/85 leading-relaxed mt-0.5 line-clamp-2">
                  {activeReel.caption}
                </p>
              </div>

              <div className="pointer-events-auto flex items-center gap-2">
                <button
                  type="button"
                  onClick={togglePlay}
                  aria-label={isPlaying ? "Pause video" : "Play video"}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/20 backdrop-blur-md text-white border border-white/25 hover:bg-white/30 transition-colors cursor-pointer"
                >
                  {isPlaying ? (
                    <Pause className="w-4 h-4" aria-hidden="true" />
                  ) : (
                    <Play className="w-4 h-4 ml-0.5" aria-hidden="true" />
                  )}
                </button>

                <button
                  type="button"
                  onClick={toggleMute}
                  aria-label={isMuted ? "Unmute video" : "Mute video"}
                  className="inline-flex h-10 items-center gap-1.5 rounded-full bg-white/20 backdrop-blur-md text-white border border-white/25 px-3.5 text-xs font-medium hover:bg-white/30 transition-colors cursor-pointer"
                >
                  {isMuted ? (
                    <>
                      <VolumeX className="w-4 h-4" aria-hidden="true" />
                      <span>Sound Off</span>
                    </>
                  ) : (
                    <>
                      <Volume2 className="w-4 h-4" aria-hidden="true" />
                      <span>Sound On</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={handleFullscreen}
                  aria-label="Fullscreen video"
                  className="ml-auto inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/20 backdrop-blur-md text-white border border-white/25 hover:bg-white/30 transition-colors cursor-pointer"
                >
                  <Maximize2 className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Interactive Reel Playlist */}
        <div className="lg:col-span-7 flex flex-col gap-3">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {VIDEO_REELS.map((reel, idx) => {
              const selected = idx === activeIndex;
              return (
                <button
                  key={reel.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={`group flex items-center gap-3.5 p-2.5 rounded-2xl border text-left transition-all duration-200 cursor-pointer ${
                    selected
                      ? "bg-light-surface-card border-light-accent shadow-md scale-[1.01]"
                      : "bg-light-surface-card/70 border-light-outline-variant/50 hover:bg-light-surface-card hover:border-light-outline"
                  }`}
                >
                  <div className="relative w-16 h-20 rounded-xl overflow-hidden shrink-0 bg-black/20">
                    <SafeImage
                      src={reel.poster}
                      alt={reel.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <span
                      aria-hidden="true"
                      className={`absolute inset-0 flex items-center justify-center transition-colors ${
                        selected
                          ? "bg-light-accent/45"
                          : "bg-black/25 group-hover:bg-black/40"
                      }`}
                    >
                      {selected && isPlaying ? (
                        <Pause className="w-4 h-4 text-white" />
                      ) : (
                        <Play className="w-4 h-4 text-white ml-0.5" />
                      )}
                    </span>
                  </div>

                  <div className="min-w-0 flex flex-col gap-0.5">
                    <span
                      className={`text-[11px] font-medium tracking-wide ${
                        selected
                          ? "text-light-accent"
                          : "text-light-secondary"
                      }`}
                    >
                      {reel.category}
                      {selected ? " · Playing" : ""}
                    </span>
                    <span className="font-title text-sm font-semibold text-espresso leading-snug line-clamp-1">
                      {reel.title}
                    </span>
                    <span className="text-xs text-light-on-surface-variant line-clamp-2 leading-snug">
                      {reel.caption}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
