import Link from 'next/link';
import type { CSSProperties } from 'react';
import { ArrowRight, MessageCircle } from 'lucide-react';

import { SITE } from '@/lib/site';

/** The client's six steps, word for word. The order is the information, so it is an <ol>. */
const STEPS = [
  { title: 'Explore', body: 'Browse our courses and identify the skill you want to develop.' },
  {
    title: 'Connect',
    body: 'Contact our team to understand the course, schedule, learning format and fee.',
  },
  { title: 'Enrol', body: 'Complete the registration process for your selected program.' },
  { title: 'Learn', body: 'Attend your training sessions and access learning resources.' },
  {
    title: 'Practice',
    body: 'Complete assignments, activities, assessments and practical exercises.',
  },
  {
    title: 'Grow',
    body: 'Apply your knowledge and continue developing your professional skills.',
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" aria-labelledby="how-title">
      <div className="section-pad bg-brand-light">
        <div className="container-page">
          <h2 id="how-title" className="t-h2 reveal">
            How It Works
          </h2>

          {/* A segmented track: each step owns a filled block, read left to right. */}
          <ol className="mt-16 grid gap-x-4 gap-y-12 sm:grid-cols-2 lg:mt-20 lg:grid-cols-3 xl:grid-cols-6">
            {STEPS.map((step, index) => (
              <li
                key={step.title}
                className="reveal"
                style={{ '--d': `${index * 80}ms` } as CSSProperties}
              >
                <span
                  aria-hidden="true"
                  className={`block h-2 ${index === STEPS.length - 1 ? 'bg-brand-accent' : 'bg-brand-dark'}`}
                />
                <h3 className="w-wide mt-6 text-[1.75rem] font-extrabold leading-none tracking-[-0.03em]">
                  <span className="sr-only">Step {index + 1}: </span>
                  {step.title}
                </h3>
                <p className="mt-4 leading-relaxed text-brand-dark">{step.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>

      {/* The client's call-to-action block, as a full teal field. */}
      <div className="bg-brand-accent">
        <div className="container-page grid gap-10 py-20 lg:grid-cols-12 lg:items-end lg:py-28">
          <div className="lg:col-span-8">
            <h2 className="t-h2 reveal text-brand-dark">Ready to Start Learning?</h2>
            <p className="t-statement reveal mt-6 max-w-2xl text-brand-dark">
              Take the next step toward developing your skills. Choose a course. Start learning.
              Keep growing.
            </p>
          </div>
          <div className="reveal flex flex-col gap-3 sm:flex-row lg:col-span-4 lg:flex-col">
            <a
              href={SITE.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="btn w-full bg-brand-dark text-white hover:bg-white hover:text-brand-dark"
            >
              <MessageCircle size={18} aria-hidden="true" />
              Enquire Now
            </a>
            <Link
              href="/#courses"
              className="btn w-full bg-white/50 text-brand-dark hover:bg-white"
            >
              Explore Courses
              <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
