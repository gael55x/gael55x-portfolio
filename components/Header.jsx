'use client';

import { useEffect, useRef } from 'react';
import { sections } from '@/data/sections';

const smooth = (t) => t * t * (3 - 2 * t);

/** The navigation is a train line. The train waits at a section, then leaves for the next one. */
export default function Header() {
  const line = useRef(null);

  useEffect(() => {
    const still = window.matchMedia('(prefers-reduced-motion: reduce)');
    let frame;
    const move = () => {
      frame = undefined;
      const stops = [...line.current.querySelectorAll('a')]
        .filter((link) => link.offsetParent)
        .map((link) => ({ link, section: document.getElementById(link.hash.slice(1)) }));
      if (!stops[0].section) return;
      const bar = line.current.offsetHeight + 1;
      const tops = stops.map(({ section }) => section.getBoundingClientRect().top - bar);
      const atEnd = scrollY + innerHeight >= document.documentElement.scrollHeight - 2;
      const at = atEnd
        ? stops.length - 1
        : Math.max(
            0,
            tops.findLastIndex((top) => top <= 0),
          );
      const next = Math.min(at + 1, stops.length - 1);
      const travelled = next === at ? 0 : -tops[at] / (tops[next] - tops[at]);
      const leaving = still.matches ? 0 : smooth(Math.max(0, (travelled - 0.6) / 0.4));
      const centre = ({ link }) => link.offsetLeft + link.offsetWidth / 2;
      const x = centre(stops[at]) + (centre(stops[next]) - centre(stops[at])) * leaving;
      line.current.style.setProperty('--train', `${x}px`);
      stops.forEach(({ link }, i) => {
        if (i === at) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
      });
    };
    const request = () => {
      frame ??= requestAnimationFrame(move);
    };
    move();
    document.fonts.ready.then(request);
    addEventListener('scroll', request, { passive: true });
    addEventListener('resize', request);
    return () => {
      cancelAnimationFrame(frame);
      removeEventListener('scroll', request);
      removeEventListener('resize', request);
    };
  }, []);

  return (
    <header className="site-header" ref={line}>
      <div className="container">
        {/* eslint-disable-next-line @next/next/no-html-link-for-pages -- a page load animates */}
        <a className="wordmark" href="/#home">
          Gaille Amolong
        </a>
        <nav aria-label="Main navigation">
          {sections.map(({ id, label, secondary }) => (
            <a key={id} href={`/#${id}`} className={secondary ? 'nav-secondary' : undefined}>
              {label}
            </a>
          ))}
        </nav>
      </div>
      <svg className="train" viewBox="0 0 58 14" aria-hidden="true">
        <path d="M0 14V3a3 3 0 0 1 3-3h41c7 0 12 6 14 14Z" fill="var(--signal)" />
        <path d="M5 4h7v4H5zM16 4h7v4h-7zM27 4h7v4h-7zM39 4h5c3 0 5 2 7 4H39z" fill="#fff" />
      </svg>
    </header>
  );
}
