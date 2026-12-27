import type { CSSProperties } from 'react';

/** The client's five reasons and learner-support list, word for word. */
const REASONS = [
  {
    title: 'Practical Learning',
    body: 'Focus on concepts that can be applied in real-world situations.',
  },
  { title: 'Flexible Learning', body: 'Learn without putting your work or studies on hold.' },
  { title: 'Personalized Support', body: 'Get guidance throughout your learning journey.' },
  { title: 'Career Focus', body: 'Develop skills relevant to professional growth.' },
  {
    title: 'Continuous Learning',
    body: 'Keep upgrading your knowledge as workplace requirements evolve.',
  },
];

const SUPPORT = [
  'Course orientation',
  'Training schedule',
  'Learning materials',
  'Assignments',
  'Assessments',
  'Doubt clarification',
  'Progress guidance',
  'Course completion support',
  'Career-focused guidance',
];

const delay = (ms: number) => ({ '--d': `${ms}ms` }) as CSSProperties;

export default function WhyAalag() {
  return (
    <section id="why" aria-labelledby="why-title" className="section-pad bg-white">
      <div className="container-page">
        <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
          <h2 id="why-title" className="t-h2 reveal lg:col-span-5">
            Why AALAG?
          </h2>
          <p className="t-statement reveal lg:col-span-6 lg:col-start-7 lg:pt-2" style={delay(80)}>
            We help students and working professionals build practical skills that can support
            their academic and career goals.
          </p>
        </div>

        {/* Five reasons as a row of large words, each with its one line. */}
        <ul className="mt-16 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:mt-24 lg:grid-cols-5">
          {REASONS.map((reason, index) => (
            <li key={reason.title} className="reveal" style={delay(index * 70)}>
              <h3 className="text-[1.5rem] font-extrabold leading-[1.05] tracking-[-0.025em]">
                {reason.title}
              </h3>
              <p className="mt-3 leading-relaxed text-brand-dark">{reason.body}</p>
            </li>
          ))}
        </ul>

        <div className="mt-24 grid gap-10 bg-brand-light p-7 sm:p-10 lg:mt-32 lg:grid-cols-12 lg:p-14">
          <div className="reveal lg:col-span-4">
            <h3 className="t-h3">Learner Support</h3>
            <p className="mt-3 text-brand-muted">Our learner support may include:</p>
          </div>
          <ul className="grid gap-x-10 gap-y-4 sm:grid-cols-2 lg:col-span-8 lg:grid-cols-3">
            {SUPPORT.map((item) => (
              <li key={item} className="reveal flex gap-3.5 font-semibold leading-snug">
                <span aria-hidden="true" className="dot text-brand-dark" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
