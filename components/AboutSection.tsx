import type { CSSProperties } from 'react';

/** Every line here is the client's own wording from the content document. */
const GOALS = [
  'Build job-ready skills that match today’s workplace needs',
  'Strengthen professional knowledge through structured learning',
  'Gain practical experience through real-world examples and projects',
  'Build confidence to apply their skills in the workplace',
  'Prepare for evolving career opportunities and professional growth',
  'Learn flexibly while balancing work, studies and personal commitments',
  'Embrace continuous learning and stay ready for what comes next',
];

const delay = (ms: number) => ({ '--d': `${ms}ms` }) as CSSProperties;

export default function AboutSection() {
  return (
    <section id="about" aria-labelledby="about-title" className="section-pad bg-white">
      <div className="container-page">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <h2 id="about-title" className="t-h2 reveal">
              Who We Are
            </h2>
            <div className="reveal mt-7 space-y-5 leading-relaxed" style={delay(80)}>
              <p className="t-statement text-brand-dark">
                All About Learn And Grow (AALAG) is an online training and EdTech platform focused
                on helping learners develop practical and career-relevant skills.
              </p>
              <p className="text-brand-dark">
                We provide structured learning opportunities for students, working professionals,
                career aspirants, and individuals looking to upskill or reskill.
              </p>
              <p className="text-brand-dark">
                Our approach combines knowledge, practical learning, assessments, guidance and
                continuous improvement to create a meaningful learning experience.
              </p>
            </div>
          </div>

          {/* Goal, promise and vision: a three-row statement table, set as type, not cards. */}
          <dl className="reveal space-y-12 lg:col-span-6 lg:col-start-7 lg:pt-3">
            <div className="grid gap-3 sm:grid-cols-[8.5rem_1fr] sm:gap-8">
              <dt className="text-lg font-bold">Our Goal</dt>
              <dd>
                <p className="w-wide text-[clamp(2rem,3.6vw,3.25rem)] font-extrabold leading-none tracking-[-0.035em]">
                  Reset. Reskill. Rise.
                </p>
                <p className="mt-5 max-w-xl leading-relaxed text-brand-dark">
                  Building future-ready skills for the evolving world of HR, Data &amp;
                  Technology. Our goal is to help learners move confidently from learning to doing
                  and from skills to career growth.
                </p>
              </dd>
            </div>
            <div className="grid gap-3 sm:grid-cols-[8.5rem_1fr] sm:gap-8">
              <dt className="text-lg font-bold">Our Promise</dt>
              <dd className="t-h3">Learn with purpose. Apply with confidence. Grow with AALAG.</dd>
            </div>
            <div className="grid gap-3 sm:grid-cols-[8.5rem_1fr] sm:gap-8">
              <dt className="text-lg font-bold">Our Vision</dt>
              <dd className="max-w-xl leading-relaxed text-brand-dark">
                To become a trusted online learning and EdTech platform that empowers individuals
                to continuously learn, grow, and succeed through practical, industry-relevant, and
                accessible education.
              </dd>
            </div>
          </dl>
        </div>

        <div className="reveal mt-20 bg-brand-light p-7 sm:p-10 lg:mt-28 lg:p-14">
          <h3 className="t-h3">We aim to help learners</h3>
          <ul className="mt-8 grid gap-x-10 gap-y-5 md:grid-cols-2">
            {GOALS.map((goal) => (
              <li key={goal} className="flex gap-3.5 leading-snug text-brand-dark">
                <span aria-hidden="true" className="dot text-brand-dark" />
                {goal}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
