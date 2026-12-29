'use client';

import { useEffect, useRef } from 'react';

/** Plays once, when most of it is in view. */
export default function Turn() {
  const video = useRef(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const view = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        view.disconnect();
        video.current.play().catch(() => {});
      },
      { threshold: 0.6 },
    );
    view.observe(video.current);
    return () => view.disconnect();
  }, []);

  return (
    <video
      ref={video}
      src="/assets/japan/turn.mp4"
      poster="/assets/japan/turn.jpg"
      width={720}
      height={1280}
      muted
      playsInline
      preload="none"
      aria-label="Gaille in a park of fallen leaves, turning around with two peace signs"
    />
  );
}
