'use client';

import { useEffect, useRef, useState } from 'react';

/**
 * Sticky section rail (owner request): where you are, how far through, and a jump to any
 * section. Progress is shown by fill rather than a line — sections already passed are
 * filled, the current one is the teal live marker, the rest are empty. Labels appear on
 * hover or keyboard focus, so they never sit on top of the page's own text.
 *
 * Entries are plain anchor links, so they navigate with JavaScript disabled; only the
 * highlight needs a script. Desktop only — there is no room beside the content below xl.
 */
const SECTIONS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About Us' },
  { id: 'courses', label: 'Courses' },
  { id: 'reviews', label: 'Reviews' },
  { id: 'catalogue', label: 'All Topics' },
  { id: 'why', label: 'Why AALAG' },
  { id: 'approach', label: 'Our Approach' },
  { id: 'services', label: 'Services' },
  { id: 'how-it-works', label: 'How It Works' },
  { id: 'faq', label: 'FAQ' },
  { id: 'contact', label: 'Contact' },
];

type Tone = 'light' | 'dark' | 'accent';

/** Reads the colour actually painted behind the rail, so it stays legible on any field. */
function toneBehind(x: number, y: number, rail: HTMLElement | null): Tone {
  for (const el of document.elementsFromPoint(x, y)) {
    if (rail && rail.contains(el)) continue;
    let node: Element | null = el;
    while (node) {
      const bg = getComputedStyle(node).backgroundColor;
      const m = bg.match(/rgba?\(([^)]+)\)/);
      if (m) {
        const [r, g, b, a = '1'] = m[1].split(',').map((v) => v.trim());
        if (Number(a) > 0.5) {
          const [R, G, B] = [r, g, b].map(Number);
          if (G > 150 && B > 150 && R < 140) return 'accent';
          return 0.299 * R + 0.587 * G + 0.114 * B < 110 ? 'dark' : 'light';
        }
      }
      node = node.parentElement;
    }
    return 'light';
  }
  return 'light';
}

export default function SectionRail() {
  const [active, setActive] = useState<string>('home');
  const [shown, setShown] = useState(false);
  const [found, setFound] = useState(true);
  const [tone, setTone] = useState<Tone>('light');
  const railRef = useRef<HTMLElement>(null);

  // Whichever section is crossing the middle band of the viewport is the active one.
  useEffect(() => {
    const targets = SECTIONS.map((s) => document.getElementById(s.id)).filter(
      (el): el is HTMLElement => el !== null,
    );
    if (targets.length === 0) {
      setFound(false);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const hit = entries.find((entry) => entry.isIntersecting);
        if (hit) setActive(hit.target.id);
      },
      { rootMargin: '-45% 0px -45% 0px', threshold: 0 },
    );

    targets.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  // Stay out of the way until the reader has left the hero; re-read the field behind the
  // rail once per frame while scrolling.
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      setShown(window.scrollY > window.innerHeight * 0.6);
      setTone(toneBehind(window.innerWidth - 24, window.innerHeight / 2, railRef.current));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  if (!found) return null;

  const activeIndex = SECTIONS.findIndex((s) => s.id === active);
  const onDark = tone === 'dark';
  const ink = onDark ? 'bg-white' : 'bg-brand-dark';
  const live = tone === 'accent' ? 'bg-brand-dark' : 'bg-brand-accent';

  return (
    <nav
      ref={railRef}
      aria-label="Page sections"
      className={`fixed right-5 top-1/2 z-40 hidden -translate-y-1/2 transition-opacity duration-500 xl:block ${
        shown ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
      }`}
    >
      <ul className="flex flex-col items-end gap-1">
        {SECTIONS.map((section, index) => {
          const isActive = index === activeIndex;
          const passed = index < activeIndex;
          return (
            <li key={section.id}>
              <a
                href={`#${section.id}`}
                aria-label={section.label}
                aria-current={isActive ? 'true' : undefined}
                className="group flex h-6 items-center justify-end gap-3 focus-visible:outline-offset-2"
              >
                <span
                  className={`whitespace-nowrap px-2 py-0.5 text-sm font-semibold opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100 ${
                    onDark ? 'bg-white text-brand-dark' : 'bg-brand-dark text-white'
                  }`}
                >
                  {section.label}
                </span>
                <span
                  aria-hidden="true"
                  className={`block h-2 rounded-pill transition-all duration-300 ${
                    isActive
                      ? `w-6 ${live}`
                      : passed
                        ? `w-2 ${ink}`
                        : `w-2 ${onDark ? 'bg-white/30' : 'bg-brand-dark/25'} group-hover:w-4`
                  }`}
                />
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
