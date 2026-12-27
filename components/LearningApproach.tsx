import type { CSSProperties } from 'react';
import { ArrowRight } from 'lucide-react';

/** The client's learning model and audiences, word for word. */
const CYCLE = ['Learn', 'Practice', 'Assess', 'Improve', 'Grow'];

const COMBINES = [
  'Concepts',
  'Practical Examples',
  'Activities & Assignments',
  'Assessments',
  'Feedback & Improvement',
  'Skill Development',
];

const PERSONAS = [
  { title: 'Students', body: 'Build professional skills alongside your academic education.' },
  { title: 'Working Professionals', body: 'Upskill or reskill while continuing your current job.' },
  {
    title: 'Career Aspirants',
    body: 'Develop relevant skills to prepare for new career opportunities.',
  },
  {
    title: 'Career Switchers',
    body: 'Build knowledge and practical skills for a new professional direction.',
  },
  {
    title: 'Entrepreneurs & Business Owners',
    body: 'Develop management, analytics and productivity skills.',
  },
];

const delay = (ms: number) => ({ '--d': `${ms}ms` }) as CSSProperties;

export default function LearningApproach() {
  return (
    <section
      id="approach"
      aria-labelledby="approach-title"
      className="section-pad bg-brand-dark text-white"
    >
      <div className="container-page">
        <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
          <h2 id="approach-title" className="t-h2 reveal lg:col-span-5">
            Our Learning Approach
          </h2>
          <p className="t-statement reveal text-white lg:col-span-6 lg:col-start-7 lg:pt-2" style={delay(80)}>
            We believe effective learning goes beyond watching lessons.
          </p>
        </div>

        {/* The cycle, set as the section's one large figure. */}
        <ol
          aria-label="The learning cycle"
          className="w-extra mt-16 flex flex-wrap items-baseline gap-x-4 gap-y-2 text-[clamp(2.25rem,6.4vw,6rem)] font-extrabold leading-[0.95] tracking-[-0.04em] lg:mt-24"
        >
          {CYCLE.map((step, index) => (
            <li
              key={step}
              className="reveal flex items-baseline gap-x-4"
              style={delay(index * 90)}
            >
              <span className={index === CYCLE.length - 1 ? 'text-brand-accent' : 'text-white'}>
                {step}
              </span>
              {index < CYCLE.length - 1 && (
                <ArrowRight
                  aria-hidden="true"
                  strokeWidth={2.75}
                  className="h-[0.55em] w-[0.55em] self-center text-white/40"
                />
              )}
            </li>
          ))}
        </ol>

        <div className="mt-16 grid gap-10 lg:mt-24 lg:grid-cols-12">
          <h3 className="t-h3 reveal lg:col-span-4">Our approach combines</h3>
          <ul className="grid gap-x-10 gap-y-5 sm:grid-cols-2 lg:col-span-8 lg:grid-cols-3">
            {COMBINES.map((item, index) => (
              <li
                key={item}
                className="reveal flex gap-3.5 text-lg font-semibold leading-snug"
                style={delay(index * 60)}
              >
                <span aria-hidden="true" className="dot text-brand-accent" />
                {item}
              </li>
            ))}
          </ul>
        </div>

        {/* Who can learn: a tone step inside the navy field. */}
        <div className="mt-24 bg-white/[0.07] p-7 sm:p-10 lg:mt-32 lg:p-14">
          <h3 className="t-h2 reveal">Who Can Learn With Us?</h3>
          <ul className="mt-12 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-5">
            {PERSONAS.map((persona, index) => (
              <li key={persona.title} className="reveal" style={delay(index * 70)}>
                <h4 className="text-xl font-bold leading-tight tracking-tight text-brand-accent">
                  {persona.title}
                </h4>
                <p className="mt-3 leading-relaxed text-white/85">{persona.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
