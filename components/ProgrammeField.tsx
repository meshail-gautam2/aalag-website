import type { Course } from '@/lib/courses';

type ProgrammeFieldProps = {
  course: Course;
  className?: string;
};

/**
 * A programme's picture is its own structure, drawn as a chart: one column per part, one
 * square per session, stacked from the baseline. The columns share the field's full width,
 * so the squares scale with the card. Count them and you have the curriculum.
 *
 * Each programme keeps its own hue (owner request: a distinct colour per course). The
 * second colour from the old gradient pair now inks the squares.
 */
export default function ProgrammeField({ course, className = '' }: ProgrammeFieldProps) {
  const hue = course.accent ?? '#5CC8D4';
  const ink = course.accentTo ?? '#13212D';

  return (
    <div
      className={`relative flex flex-col justify-between gap-4 p-5 sm:p-6 ${className}`}
      style={{ background: hue }}
    >
      <span className="text-[0.9375rem] font-semibold text-brand-dark">{course.category}</span>

      <span
        className="grid items-end gap-[6%]"
        style={{ gridTemplateColumns: `repeat(${course.modules.length}, minmax(0, 1fr))` }}
        aria-hidden="true"
      >
        {course.modules.map((part, p) => (
          <span
            key={part.title}
            className="flex flex-col-reverse gap-[0.3rem] transition-transform duration-500 ease-out group-hover:-translate-y-1"
            style={{ transitionDelay: `${p * 30}ms` }}
          >
            {Array.from({ length: part.lessons }).map((_, s) => (
              <span key={s} className="block aspect-square w-full" style={{ background: ink }} />
            ))}
          </span>
        ))}
      </span>
    </div>
  );
}
