import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { ArrowLeft, Download, MessageCircle } from 'lucide-react';

import CourseCard from '@/components/CourseCard';
import CourseDetailTabs from '@/components/CourseDetailTabs';
import { asset } from '@/lib/asset';
import { courses, getCourse, totalSessions } from '@/lib/courses';
import { SITE } from '@/lib/site';

type PageProps = { params: { slug: string } };

export function generateStaticParams() {
  return courses.map((course) => ({ slug: course.slug }));
}

export function generateMetadata({ params }: PageProps): Metadata {
  const course = getCourse(params.slug);
  if (!course) return { title: 'Course not found' };

  const description = course.subtitle
    ? `${course.subtitle} — ${course.shortDescription}`
    : course.shortDescription;

  return {
    title: course.title,
    description,
    openGraph: {
      title: `${course.title} — ${SITE.name}`,
      description,
    },
  };
}

export default function CourseDetailPage({ params }: PageProps) {
  const course = getCourse(params.slug);
  if (!course) notFound();

  const related = courses.filter((item) => item.slug !== course.slug).slice(0, 3);
  const hue = course.accent ?? '#5CC8D4';
  const ink = course.accentTo ?? '#13212D';

  const figures = [
    { value: course.duration.replace(/\s*Hours?/i, ''), label: 'hours' },
    { value: String(totalSessions(course)), label: 'sessions' },
    { value: String(course.parts ?? course.modules.length), label: 'parts' },
  ];

  return (
    <>
      {/* Header: the whole field is the programme's colour, its curriculum drawn on it. */}
      <section aria-labelledby="course-title" style={{ background: hue }}>
        <div className="container-page pb-16 pt-10 lg:pb-24 lg:pt-14">
          <Link
            href="/#courses"
            className="inline-flex min-h-[2.75rem] items-center gap-2 font-semibold text-brand-dark underline decoration-2 underline-offset-[0.22em] hover:decoration-white"
          >
            <ArrowLeft size={17} aria-hidden="true" />
            All courses
          </Link>

          <div className="mt-10 grid gap-14 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-7">
              <p className="font-semibold text-brand-dark">{course.category}</p>
              <h1
                id="course-title"
                className="mt-3 text-[clamp(2.5rem,6.2vw,5.5rem)] font-extrabold leading-[0.95] tracking-[-0.04em] text-brand-dark"
              >
                {course.title}
              </h1>
              {course.subtitle && (
                <p className="t-h3 mt-5 text-brand-dark">{course.subtitle}</p>
              )}
              <p className="mt-5 max-w-xl text-lg leading-relaxed text-brand-dark">
                {course.shortDescription}
              </p>

              <dl className="w-wide tabular mt-10 flex flex-wrap gap-x-10 gap-y-5 text-brand-dark">
                {figures.map((figure) => (
                  <div key={figure.label}>
                    <dt className="sr-only">{figure.label}</dt>
                    <dd className="text-[clamp(2.25rem,4vw,3.5rem)] font-extrabold leading-none tracking-tight">
                      {figure.value}
                    </dd>
                    <dd aria-hidden="true" className="mt-1.5 font-semibold tracking-normal">
                      {figure.label}
                    </dd>
                  </div>
                ))}
              </dl>
              <p className="mt-8 font-semibold text-brand-dark">
                {course.level}
                {course.mode && <> · {course.mode}</>}
              </p>
            </div>

            {/* Every part as a row of its sessions. */}
            <ol
              aria-label={`${course.title}: ${course.modules.length} parts`}
              className="space-y-3 self-end lg:col-span-5"
            >
              {course.modules.map((part, index) => (
                <li key={part.title} className="grid grid-cols-[5.25rem_1fr] items-center gap-4">
                  <span className="flex gap-1" aria-hidden="true">
                    {Array.from({ length: part.lessons }).map((_, s) => (
                      <span key={s} className="h-[1.1rem] w-[1.1rem]" style={{ background: ink }} />
                    ))}
                  </span>
                  <span className="font-semibold leading-snug text-brand-dark">
                    <span className="sr-only">
                      Part {index + 1}, {part.lessons} {part.lessons === 1 ? 'session' : 'sessions'}:{' '}
                    </span>
                    {part.title}
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* Body */}
      <section className="section-pad bg-white">
        <div className="container-page grid gap-14 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-8">
            <CourseDetailTabs course={course} />
          </div>

          {/* Enrolment */}
          <aside className="lg:sticky lg:top-28 lg:col-span-4 lg:self-start">
            <div className="bg-brand-light p-7 sm:p-8">
              <h2 className="t-h3">Ready to learn and grow?</h2>
              <p className="mt-3 leading-relaxed text-brand-dark">
                Talk to us about scheduling a cohort for your team or enrolling in the next batch.
              </p>

              <a
                href={SITE.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary mt-7 w-full"
              >
                <MessageCircle size={18} aria-hidden="true" />
                Enrol on WhatsApp
              </a>

              {course.brochureUrl ? (
                <a
                  href={asset(course.brochureUrl)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn mt-3 w-full bg-white text-brand-dark hover:bg-brand-dark hover:text-white"
                >
                  <Download size={17} aria-hidden="true" />
                  Download Brochure (PDF)
                </a>
              ) : (
                <button
                  type="button"
                  className="btn mt-3 w-full bg-white text-brand-dark"
                  disabled
                >
                  Brochure coming soon
                </button>
              )}

              <dl className="mt-8 space-y-4">
                <div>
                  <dt className="text-[0.9375rem] text-brand-muted">Call / WhatsApp</dt>
                  <dd className="tabular font-bold">
                    <a href={`tel:+${SITE.phoneDigits}`} className="hover:text-brand-tealInk">
                      {SITE.phone}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="text-[0.9375rem] text-brand-muted">Email</dt>
                  <dd className="break-all font-bold">
                    <a href={`mailto:${SITE.email}`} className="hover:text-brand-tealInk">
                      {SITE.email}
                    </a>
                  </dd>
                </div>
              </dl>
            </div>
          </aside>
        </div>
      </section>

      {/* Related courses */}
      {related.length > 0 && (
        <section aria-labelledby="related-title" className="section-pad bg-brand-light">
          <div className="container-page">
            <h2 id="related-title" className="t-h2 reveal">
              Other programmes
            </h2>

            <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((item) => (
                <div key={item.slug} className="reveal">
                  <CourseCard course={item} />
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
