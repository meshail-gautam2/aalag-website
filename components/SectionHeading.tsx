import type { ReactNode } from 'react';

type SectionHeadingProps = {
  title: string;
  /** One supporting sentence. Sits directly under the heading. */
  intro?: ReactNode;
  tone?: 'light' | 'dark';
  /** Heading id, so the section can point aria-labelledby at it. */
  id?: string;
  className?: string;
};

/**
 * Section heading: the heading does all the work. There is deliberately no small label above
 * it — the heading names the section, and a kicker would only repeat it at a smaller size.
 */
export default function SectionHeading({
  title,
  intro,
  tone = 'dark',
  id,
  className = '',
}: SectionHeadingProps) {
  const light = tone === 'light';

  return (
    <div className={`reveal max-w-3xl ${className}`}>
      <h2 id={id} className={`t-h2 ${light ? 'text-white' : 'text-brand-dark'}`}>
        {title}
      </h2>
      {intro && (
        <p
          className={`mt-5 max-w-2xl leading-relaxed ${light ? 'text-white/80' : 'text-brand-muted'}`}
        >
          {intro}
        </p>
      )}
    </div>
  );
}
