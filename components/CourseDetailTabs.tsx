'use client';

import { useRef, useState } from 'react';
import { Plus } from 'lucide-react';

import type { Course } from '@/lib/courses';
import { totalSessions } from '@/lib/courses';

const TABS = [
  { id: 'overview', label: 'Overview' },
  { id: 'curriculum', label: 'Curriculum' },
  { id: 'delivery', label: 'Delivery & Assessment' },
] as const;

type TabId = (typeof TABS)[number]['id'];

function Bullets({ items, columns = true }: { items: string[]; columns?: boolean }) {
  return (
    <ul className={`mt-6 grid gap-x-10 gap-y-4 ${columns ? 'sm:grid-cols-2' : ''}`}>
      {items.map((item) => (
        <li key={item} className="flex gap-3.5 leading-relaxed text-brand-dark">
          <span aria-hidden="true" className="dot text-brand-dark" />
          {item}
        </li>
      ))}
    </ul>
  );
}

export default function CourseDetailTabs({ course }: { course: Course }) {
  const [tab, setTab] = useState<TabId>('overview');
  const [openModule, setOpenModule] = useState<number | null>(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  // Arrow keys move between tabs, as the tab pattern expects.
  const onTabKey = (event: React.KeyboardEvent, index: number) => {
    if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return;
    event.preventDefault();
    const step = event.key === 'ArrowRight' ? 1 : -1;
    const next = (index + step + TABS.length) % TABS.length;
    setTab(TABS[next].id);
    tabRefs.current[next]?.focus();
  };

  return (
    <div>
      <div role="tablist" aria-label="Course information" className="flex flex-wrap gap-2">
        {TABS.map(({ id, label }, index) => {
          const active = tab === id;
          return (
            <button
              key={id}
              ref={(el) => {
                tabRefs.current[index] = el;
              }}
              type="button"
              role="tab"
              id={`tab-${id}`}
              aria-selected={active}
              aria-controls={`panel-${id}`}
              tabIndex={active ? 0 : -1}
              onClick={() => setTab(id)}
              onKeyDown={(event) => onTabKey(event, index)}
              className={`min-h-[2.75rem] rounded-pill px-5 font-semibold transition-colors duration-200 ${
                active
                  ? 'bg-brand-dark text-white'
                  : 'bg-brand-light text-brand-dark hover:bg-brand-dark hover:text-white'
              }`}
            >
              {label}
            </button>
          );
        })}
      </div>

      {tab === 'overview' && (
        <div id="panel-overview" role="tabpanel" aria-labelledby="tab-overview" className="pt-12">
          <h2 className="t-h3">About this programme</h2>
          <p className="mt-4 max-w-[68ch] leading-relaxed text-brand-dark">{course.description}</p>

          {course.goal && (
            <div className="mt-10 bg-brand-light p-7 sm:p-8">
              <h3 className="font-bold">Programme goal</h3>
              <p className="mt-3 max-w-[60ch] text-[1.1875rem] font-medium leading-relaxed">
                {course.goal}
              </p>
            </div>
          )}

          {course.outcomes && course.outcomes.length > 0 && (
            <div className="mt-14">
              <h3 className="t-h3">What you will be able to do</h3>
              <Bullets items={course.outcomes} />
            </div>
          )}

          {course.audience && course.audience.length > 0 && (
            <div className="mt-14">
              <h3 className="t-h3">Who should attend</h3>
              <Bullets items={course.audience} />
            </div>
          )}

          {course.prerequisites && (
            <div className="mt-14">
              <h3 className="t-h3">What you need</h3>
              <p className="mt-4 max-w-[68ch] leading-relaxed text-brand-dark">
                {course.prerequisites}
              </p>
            </div>
          )}
        </div>
      )}

      {tab === 'curriculum' && (
        <div
          id="panel-curriculum"
          role="tabpanel"
          aria-labelledby="tab-curriculum"
          className="pt-12"
        >
          <h2 className="t-h3">
            The curriculum: {course.modules.length} parts, {totalSessions(course)} sessions
          </h2>

          <div className="mt-8 space-y-2">
            {course.modules.map((module, index) => {
              const isOpen = openModule === index;
              return (
                <div key={module.title} className="bg-brand-light">
                  <h3>
                    <button
                      type="button"
                      onClick={() => setOpenModule(isOpen ? null : index)}
                      aria-expanded={isOpen}
                      aria-controls={`module-${index}`}
                      className="group flex min-h-[4.5rem] w-full items-center gap-5 px-5 py-4 text-left sm:px-7"
                    >
                      <span className="w-14 shrink-0 text-[0.9375rem] font-semibold text-brand-muted">
                        Part {index + 1}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block text-lg font-bold leading-snug tracking-tight">
                          {module.title}
                        </span>
                        <span className="mt-0.5 block text-[0.9375rem] text-brand-muted">
                          {module.lessons} {module.lessons === 1 ? 'session' : 'sessions'}
                        </span>
                      </span>
                      <span
                        aria-hidden="true"
                        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-pill transition-colors duration-200 ${
                          isOpen
                            ? 'bg-brand-accent text-brand-dark'
                            : 'bg-white text-brand-dark group-hover:bg-brand-dark group-hover:text-white'
                        }`}
                      >
                        <Plus
                          size={18}
                          className={`transition-transform duration-300 ${isOpen ? 'rotate-45' : ''}`}
                        />
                      </span>
                    </button>
                  </h3>
                  <div
                    id={`module-${index}`}
                    className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                      isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="max-w-[62ch] px-5 pb-6 leading-relaxed text-brand-dark sm:pl-[6.75rem] sm:pr-7">
                        {module.summary ??
                          'A detailed session breakdown for this part is in the course brochure.'}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {tab === 'delivery' && (
        <div id="panel-delivery" role="tabpanel" aria-labelledby="tab-delivery" className="pt-12">
          {course.delivery && course.delivery.length > 0 && (
            <>
              <h2 className="t-h3">How it is delivered</h2>
              <Bullets items={course.delivery} />
            </>
          )}

          {course.assessment && course.assessment.length > 0 && (
            <div className="mt-14">
              <h3 className="t-h3">Assessment &amp; certification</h3>
              <Bullets items={course.assessment} columns={false} />
            </div>
          )}

          <div className="mt-14 bg-brand-light p-7 sm:p-8">
            <h3 className="font-bold">Your trainers</h3>
            <p className="mt-1 font-semibold text-brand-tealInk">{course.instructor.title}</p>
            <p className="mt-3 max-w-[62ch] leading-relaxed text-brand-dark">
              {course.instructor.bio}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
