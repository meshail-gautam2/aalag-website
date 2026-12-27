'use client';

import Link from 'next/link';
import { useState } from 'react';
import { ArrowRight } from 'lucide-react';

import type { Course } from '@/lib/courses';
import { totalSessions } from '@/lib/courses';

/**
 * The hero's one live thing: pick a programme and its real curriculum draws itself —
 * every part as a row, every session as a square, in that programme's own colour.
 *
 * All of it comes straight from courses.json (the brochures), so the figure can never
 * disagree with the course pages. Without JavaScript the first programme renders fully
 * and the switcher simply does nothing.
 */
export default function CurriculumFigure({ courses }: { courses: Course[] }) {
  const [active, setActive] = useState(0);
  const course = courses[active];
  const sessions = totalSessions(course);
  const hue = course.accent ?? '#5CC8D4';

  // Running session number, so each square knows its place in the whole programme.
  let running = 0;

  return (
    <figure className="bg-brand-light p-5 sm:p-7" aria-labelledby="curriculum-caption">
      <div role="group" aria-label="Choose a programme" className="flex flex-wrap gap-2">
        {courses.map((item, index) => {
          const on = index === active;
          return (
            <button
              key={item.slug}
              type="button"
              aria-pressed={on}
              onClick={() => setActive(index)}
              className={`min-h-[2.75rem] rounded-pill px-4 text-[0.9375rem] font-semibold transition-colors duration-200 ${
                on
                  ? 'bg-brand-dark text-white'
                  : 'bg-white text-brand-dark hover:bg-brand-dark hover:text-white'
              }`}
            >
              {item.title}
            </button>
          );
        })}
      </div>

      <figcaption id="curriculum-caption" className="mt-7">
        <span className="block text-[0.9375rem] text-brand-muted">{course.subtitle}</span>
        <span className="w-extra tabular mt-2 flex flex-wrap items-baseline gap-x-6 gap-y-2 font-extrabold tracking-[-0.03em] text-brand-dark">
          <span className="text-[3rem] leading-[0.95] sm:text-[4rem] lg:text-[clamp(3.5rem,5.2vw,5rem)]">
            {sessions}
            <span className="w-normal ml-2 text-lg font-semibold tracking-normal">sessions</span>
          </span>
          <span className="text-[3rem] leading-[0.95] sm:text-[4rem] lg:text-[clamp(3.5rem,5.2vw,5rem)]">
            {course.modules.length}
            <span className="w-normal ml-2 text-lg font-semibold tracking-normal">parts</span>
          </span>
          <span className="text-[3rem] leading-[0.95] sm:text-[4rem] lg:text-[clamp(3.5rem,5.2vw,5rem)]">
            {course.duration.replace(/\s*Hours?/i, '')}
            <span className="w-normal ml-2 text-lg font-semibold tracking-normal">hours</span>
          </span>
        </span>
      </figcaption>

      {/* key on the slug replays the draw-in when the programme changes */}
      <ol key={course.slug} className="mt-6 space-y-2.5" aria-label={`${course.title} curriculum`}>
        {course.modules.map((part, partIndex) => {
          const first = running;
          running += part.lessons;
          return (
            <li key={part.title} className="grid grid-cols-[4.5rem_1fr] items-center gap-3">
              <span className="flex gap-1" aria-hidden="true">
                {Array.from({ length: part.lessons }).map((_, s) => (
                  <span
                    key={s}
                    className="session-cell h-4 w-4"
                    style={{
                      background: hue,
                      animationDelay: `${(first + s) * 28}ms`,
                    }}
                  />
                ))}
              </span>
              <span className="text-[0.9375rem] leading-snug text-brand-dark">
                <span className="sr-only">
                  Part {partIndex + 1}, {part.lessons} sessions:{' '}
                </span>
                {part.title}
              </span>
            </li>
          );
        })}
      </ol>

      <Link
        href={`/courses/${course.slug}`}
        className="link mt-7 inline-flex items-center gap-1.5 text-[0.9375rem]"
      >
        See the full {course.title} curriculum
        <ArrowRight size={16} aria-hidden="true" />
      </Link>
    </figure>
  );
}
