import Link from 'next/link';
import type { CSSProperties } from 'react';
import { ArrowRight, MessageCircle } from 'lucide-react';

import CurriculumFigure from '@/components/CurriculumFigure';
import { courses } from '@/lib/courses';
import { SITE } from '@/lib/site';

/** "What You Get", word for word from the client's content document. */
const WHAT_YOU_GET = [
  'Industry-relevant training',
  'Expert-led learning',
  'Live and interactive sessions',
  'Practical examples and assignments',
  'Flexible online learning',
  'Personalized learning support',
  'Assessments and skill development',
  'Career-focused guidance',
];

const delay = (ms: number) => ({ '--d': `${ms}ms` }) as CSSProperties;

export default function Hero() {
  return (
    <section id="home" aria-labelledby="home-title">
      <div className="container-page grid gap-12 pb-20 pt-12 sm:pt-16 lg:grid-cols-12 lg:gap-10 lg:pb-28 lg:pt-24">
        <div className="lg:col-span-7">
          {/* Pinned by the client: three lines that never wrap. */}
          <h1 id="home-title" className="hero-title reveal text-brand-dark">
            <span className="block whitespace-nowrap">Build Skills.</span>
            <span className="block whitespace-nowrap">Build Confidence.</span>
            <span className="block whitespace-nowrap">Build Your Future.</span>
          </h1>

          <p
            className="reveal mt-8 max-w-[36rem] text-lg leading-relaxed text-brand-dark sm:text-xl"
            style={delay(80)}
          >
            Learn practical, career-focused skills through flexible online training designed for
            students, working professionals, job seekers and career aspirants.
          </p>
          <p className="reveal mt-3 max-w-[36rem] text-brand-muted" style={delay(140)}>
            Learn from anywhere. Learn at your pace. Grow with confidence.
          </p>

          <div className="reveal mt-9 flex flex-col gap-3 sm:flex-row" style={delay(200)}>
            <a
              href={SITE.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
            >
              <MessageCircle size={18} aria-hidden="true" />
              Enquire on WhatsApp
            </a>
            <Link href="/#courses" className="btn-quiet">
              Explore Courses
              <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className="reveal lg:col-span-5 lg:pt-2" style={delay(160)}>
          <CurriculumFigure courses={courses} />
        </div>
      </div>

      {/* What You Get: a full navy field, the client's eight promises set as a list. */}
      <div className="bg-brand-dark text-white">
        <div className="container-page grid gap-10 py-16 lg:grid-cols-12 lg:py-24">
          <div className="lg:col-span-4">
            <h2 className="t-h2 reveal">What You Get</h2>
            <p className="reveal mt-5 max-w-sm leading-relaxed text-white/80">
              Training programs designed to be easy to understand, practical and career-focused,
              with real-world examples and hands-on learning.
            </p>
          </div>
          <ul className="grid gap-x-10 gap-y-6 sm:grid-cols-2 lg:col-span-8 lg:pt-2">
            {WHAT_YOU_GET.map((item, index) => (
              <li
                key={item}
                className="reveal flex gap-4 text-xl font-semibold leading-snug tracking-tight sm:text-[1.375rem]"
                style={delay(index * 60)}
              >
                <span
                  aria-hidden="true"
                  className="mt-[0.45em] h-2.5 w-2.5 shrink-0 bg-brand-accent"
                />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
