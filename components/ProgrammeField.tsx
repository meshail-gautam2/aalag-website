import type { Course } from '@/lib/courses';

type ProgrammeFieldProps = {
  course: Course;
  className?: string;
  /** Larger squares for the course detail page. */
  size?: 'card' | 'large';
};

/**
 * A programme's picture is its own structure: a flat field in the programme's colour with
 * every session drawn as a square, grouped by part. Nothing here is decoration — count the
 * squares and you have the curriculum.
 *
 * Each programme keeps its own hue (owner request: a distinct colour per course). The
 * second colour from the old gradient pair now inks the squares instead of fading in.
 */
export default function ProgrammeField({ course, className = '', size = 'card' }: ProgrammeFieldProps) {
  const hue = course.accent ?? '#5CC8D4';
  const ink = course.accentTo ?? '#13212D';
  const cell = size === 'large' ? 'h-4 w-4 sm:h-5 sm:w-5' : 'h-3 w-3 sm:h-3.5 sm:w-3.5';

  return (
    <div
      className={`relative flex flex-col justify-between p-5 sm:p-6 ${className}`}
      style={{ background: hue }}
    >
      <span className="text-[0.9375rem] font-semibold text-brand-dark">{course.category}</span>

      <span className="flex flex-wrap items-end gap-x-2.5 gap-y-2" aria-hidden="true">
        {course.modules.map((part) => (
          <span
            key={part.title}
            className="flex gap-[3px] transition-transform duration-500 ease-out group-hover:-translate-y-1"
          >
            {Array.from({ length: part.lessons }).map((_, s) => (
              <span key={s} className={cell} style={{ background: ink }} />
            ))}
          </span>
        ))}
      </span>
    </div>
  );
}
