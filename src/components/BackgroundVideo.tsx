import { useEffect, useRef, useState } from 'react';
import { Pause, Play, Volume2, VolumeX } from 'lucide-react';

interface BackgroundVideoProps {
  onPausedChange?: (paused: boolean) => void;
}

export function BackgroundVideo({ onPausedChange }: BackgroundVideoProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isMuted, setIsMuted] = useState(true);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = isMuted;
    if (!isMuted && !isPaused) {
      video.volume = 0.7;
      void video.play().catch(() => {
        // Ignore playback rejection safely if browser blocks audio
      });
    }
  }, [isMuted, isPaused]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (isPaused) {
      video.pause();
    } else {
      void video.play().catch(() => {
        // Ignore playback rejection safely
      });
    }
    onPausedChange?.(isPaused);
  }, [isPaused, onPausedChange]);

  const toggleMute = () => {
    setIsMuted((prev) => !prev);
  };

  const togglePlay = () => {
    setIsPaused((prev) => !prev);
  };

  return (
    <>
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#050505]"
      >
        <video
          ref={videoRef}
          autoPlay
          loop
          muted={isMuted}
          playsInline
          preload="auto"
          src={`${import.meta.env.BASE_URL}assets/aistudio/lv_7520603541795343677_20261111093117_3f3e25bf.mp4`}
          className="h-full w-full object-cover object-center"
        />
        {/* Measured contrast scrim + radial vignette so transparent text boxes remain legible */}
        <div className="absolute inset-0 bg-black/56" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_15%,rgba(0,0,0,0.62)_100%)]" />
      </div>

      {/* Floating Video Controls (Mute/Unmute + Play/Pause) */}
      <div
        role="group"
        aria-label="Background video controls"
        className="fixed bottom-4 left-4 z-40 flex items-center gap-2 sm:bottom-7 sm:left-8"
      >
        <button
          type="button"
          onClick={toggleMute}
          aria-pressed={!isMuted}
          aria-label={isMuted ? 'Unmute background video' : 'Mute background video'}
          className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-white/25 bg-black/45 px-3.5 py-2 text-xs font-medium text-zinc-100 backdrop-blur-md transition-colors hover:border-[#F2B705]/60 hover:bg-black/65 hover:text-[#F2B705] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2B705]"
        >
          {isMuted ? (
            <>
              <VolumeX className="h-4 w-4 text-zinc-200" aria-hidden="true" />
              <span>Unmute</span>
            </>
          ) : (
            <>
              <Volume2 className="h-4 w-4 text-[#F2B705]" aria-hidden="true" />
              <span>Mute</span>
            </>
          )}
        </button>

        <button
          type="button"
          onClick={togglePlay}
          aria-pressed={isPaused}
          aria-label={isPaused ? 'Play background video' : 'Pause background video'}
          className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-white/25 bg-black/45 px-3 py-2 text-xs font-medium text-zinc-100 backdrop-blur-md transition-colors hover:border-[#F2B705]/60 hover:bg-black/65 hover:text-[#F2B705] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2B705]"
        >
          {isPaused ? (
            <>
              <Play className="h-3.5 w-3.5 text-[#F2B705]" aria-hidden="true" />
              <span>Play</span>
            </>
          ) : (
            <>
              <Pause className="h-3.5 w-3.5 text-zinc-200" aria-hidden="true" />
              <span>Pause</span>
            </>
          )}
        </button>
      </div>
    </>
  );
}
