import type { CSSProperties } from 'react';
import { MessageCircle } from 'lucide-react';

import SectionHeading from '@/components/SectionHeading';
import { CATALOGUE } from '@/lib/courses';
import { SITE } from '@/lib/site';

/**
 * Every training area from the client's content document, on a navy field, set as an index
 * of type rather than chips in cards. Add a topic by editing CATALOGUE in lib/courses.ts.
 */
export default function CourseCatalogue() {
  const total = CATALOGUE.reduce((sum, group) => sum + group.topics.length, 0);

  return (
    <section
      id="catalogue"
      aria-labelledby="catalogue-title"
      className="section-pad bg-brand-dark text-white"
    >
      <div className="container-page">
        <SectionHeading
          id="catalogue-title"
          tone="light"
          title="Learn Skills That Matter"
          intro={`Explore our training programs across different professional and technical areas: ${total} topics in ${CATALOGUE.length} areas.`}
        />

        <div className="mt-16 grid gap-x-10 gap-y-14 sm:grid-cols-2 lg:mt-20 lg:grid-cols-5">
          {CATALOGUE.map((group, index) => (
            <section
              key={group.id}
              aria-labelledby={`cat-${group.id}`}
              className="reveal"
              style={{ '--d': `${index * 70}ms` } as CSSProperties}
            >
              <h3
                id={`cat-${group.id}`}
                className="min-h-[2.6em] text-xl font-bold leading-tight tracking-tight text-brand-accent"
              >
                {group.title}
              </h3>
              <ul className="mt-5 space-y-2.5">
                {group.topics.map((topic) => (
                  <li key={topic} className="leading-snug text-white">
                    {topic}
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>

        <div className="reveal mt-20 flex flex-col gap-6 bg-white/[0.07] p-7 sm:flex-row sm:items-center sm:justify-between sm:p-10">
          <p className="t-h3 max-w-xl">Want to learn one of these? Ask us about the next batch.</p>
          <a
            href={SITE.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary shrink-0"
          >
            <MessageCircle size={18} aria-hidden="true" />
            Ask About a Course
          </a>
        </div>
      </div>
    </section>
  );
}
