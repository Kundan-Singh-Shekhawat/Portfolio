import { useEffect, useRef } from 'react';
import { SITE } from '../data/portfolio';

const SENSITIVITY = 0.8;

/**
 * Fixed full-screen background video scrubbed horizontally via mouse movement.
 */
export function HeroVideo() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const prevXRef = useRef<number | null>(null);
  const targetTimeRef = useRef<number>(0);
  const isSeekingRef = useRef<boolean>(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const syncSeek = () => {
      const duration = video.duration;
      if (!Number.isFinite(duration) || duration <= 0) return;
      if (isSeekingRef.current || video.seeking) return;
      if (Math.abs(targetTimeRef.current - video.currentTime) > 0.008) {
        isSeekingRef.current = true;
        video.currentTime = targetTimeRef.current;
      }
    };

    const handleLoadedMetadata = () => {
      targetTimeRef.current = 0;
      if (video.currentTime !== 0) {
        video.currentTime = 0;
      }
    };

    const handleSeeked = () => {
      isSeekingRef.current = false;
      if (Math.abs(targetTimeRef.current - video.currentTime) > 0.008) {
        isSeekingRef.current = true;
        video.currentTime = targetTimeRef.current;
      }
    };

    const handleMouseMove = (event: MouseEvent) => {
      const currentX = event.clientX;
      if (prevXRef.current === null) {
        prevXRef.current = currentX;
        return;
      }

      const delta = currentX - prevXRef.current;
      prevXRef.current = currentX;

      const duration = video.duration;
      if (!Number.isFinite(duration) || duration <= 0) return;

      const width = window.innerWidth || 1;
      const offset = (delta / width) * SENSITIVITY * duration;
      targetTimeRef.current = Math.min(
        duration,
        Math.max(0, targetTimeRef.current + offset)
      );

      syncSeek();
    };

    const handleMouseLeave = () => {
      prevXRef.current = null;
    };

    video.addEventListener('loadedmetadata', handleLoadedMetadata);
    video.addEventListener('seeked', handleSeeked);
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      video.removeEventListener('loadedmetadata', handleLoadedMetadata);
      video.removeEventListener('seeked', handleSeeked);
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  return (
    <video
      ref={videoRef}
      src={SITE.heroVideoUrl}
      poster="/images/hero.jpg"
      muted
      playsInline
      preload="auto"
      aria-hidden="true"
      className="portrait-video"

    />
  );
}
