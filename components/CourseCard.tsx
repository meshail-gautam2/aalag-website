'use client';

import Link from 'next/link';
import { useRef } from 'react';
import { useInView } from 'motion/react';
import { ArrowRight } from 'lucide-react';

import AnimatedNumber from '@/components/AnimatedNumber';
import ProgrammeField from '@/components/ProgrammeField';
import type { Course } from '@/lib/courses';
import { totalSessions } from '@/lib/courses';

/**
 * Splits a duration like "30–40 Hours" into its numbers so each figure can be counted up.
 * Anything that is not a plain range falls back to static text.
 */
function parseDuration(duration: string) {
  const match = duration.match(/^(\d+)\s*[–-]\s*(\d+)/);
  if (match) return { from: Number(match[1]), to: Number(match[2]) };

  const single = duration.match(/^(\d+)/);
  if (single) return { from: Number(single[1]), to: null };

  return null;
}

export default function CourseCard({ course }: { course: Course }) {
  const cardRef = useRef<HTMLElement>(null);
  // One trigger per card, so every figure on it counts together. A low threshold means
  // the peek card at the carousel's edge starts counting as soon as it shows.
  const inView = useInView(cardRef, { once: true, amount: 0.15 });

  const duration = parseDuration(course.duration);
  const sessions = totalSessions(course);

  return (
    <article ref={cardRef} className="group relative flex h-full flex-col bg-white">
      <ProgrammeField course={course} className="aspect-[16/10]" />

      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <h3 className="t-h3">
          {/* The whole card is the link target; the title carries the accessible name. */}
          <Link
            href={`/courses/${course.slug}`}
            className="after:absolute after:inset-0 after:content-['']"
          >
            {course.title}
          </Link>
        </h3>
        {course.subtitle && (
          <p className="mt-1.5 text-[0.9375rem] font-semibold text-brand-muted">
            {course.subtitle}
          </p>
        )}
        <p className="mt-3 leading-relaxed text-brand-dark">{course.shortDescription}</p>

        {/* Figures: animated once when the card enters view, true values by default. */}
        <dl className="w-wide tabular mt-auto flex flex-wrap gap-x-6 gap-y-4 pt-8 sm:gap-x-8">
          <div>
            <dt className="sr-only">Hours</dt>
            <dd className="text-[1.75rem] font-extrabold leading-none tracking-tight">
              {duration ? (
                <>
                  <AnimatedNumber value={duration.from} start={inView} />
                  {duration.to !== null && (
                    <>
                      –<AnimatedNumber value={duration.to} start={inView} />
                    </>
                  )}
                </>
              ) : (
                course.duration
              )}
            </dd>
            <dd aria-hidden="true" className="mt-1.5 text-sm font-medium tracking-normal text-brand-muted">
              hours
            </dd>
          </div>
          <div>
            <dt className="sr-only">Sessions</dt>
            <dd className="text-[1.75rem] font-extrabold leading-none tracking-tight">
              <AnimatedNumber value={sessions} start={inView} />
            </dd>
            <dd aria-hidden="true" className="mt-1.5 text-sm font-medium tracking-normal text-brand-muted">
              sessions
            </dd>
          </div>
          {course.parts && (
            <div>
              <dt className="sr-only">Parts</dt>
              <dd className="text-[1.75rem] font-extrabold leading-none tracking-tight">
                <AnimatedNumber value={course.parts} start={inView} />
              </dd>
              <dd aria-hidden="true" className="mt-1.5 text-sm font-medium tracking-normal text-brand-muted">
                parts
              </dd>
            </div>
          )}
        </dl>

        <span
          aria-hidden="true"
          className="mt-7 inline-flex items-center gap-1.5 self-start font-semibold text-brand-tealInk underline decoration-brand-accent decoration-2 underline-offset-[0.22em] transition-colors group-hover:text-brand-dark"
        >
          View details
          <ArrowRight
            size={17}
            className="transition-transform duration-300 group-hover:translate-x-1"
          />
        </span>
      </div>
    </article>
  );
}
