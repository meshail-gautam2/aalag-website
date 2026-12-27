'use client';

import { useState } from 'react';
import { Plus } from 'lucide-react';

import { SITE } from '@/lib/site';

/**
 * Every answer traces to the client's content document or a programme brochure; the
 * certificate answer is the client's own wording. No fees are stated anywhere on purpose.
 */
const FAQS = [
  {
    question: 'How do I enrol in a course?',
    answer:
      'Message or call us on +91 7303109123, or email learningarena27@gmail.com, with the course you are interested in. We confirm the schedule, learning format and fee, then complete your registration for the selected programme.',
  },
  {
    question: 'Are the courses live or self-paced?',
    answer:
      'Our programmes are delivered online and instructor-led, with live and interactive sessions. Learning resources and materials are available alongside the sessions so you can work through them around your own commitments.',
  },
  {
    question: 'How long is each programme?',
    answer:
      'Our published programmes run to 20 sessions across 8 parts: typically 30 to 40 hours of content, delivered online over a few weeks. Duration is set to suit depth.',
  },
  {
    question: 'Do I get a certificate after completing the course?',
    answer:
      'Yes. You will receive a course completion certificate after successfully completing the course and meeting the required completion criteria.',
  },
  {
    question: 'Do I need prior experience to start?',
    answer:
      'MS Office and Excel need no prior experience, and the HR Generalist programme starts from first principles. Power BI expects basic Excel (formulas and pivot tables), but no coding.',
  },
  {
    question: 'What support do I get during the course?',
    answer:
      'Learner support includes course orientation, a training schedule, learning materials, assignments, assessments, doubt clarification, progress guidance, course completion support and career-focused guidance.',
  },
  {
    question: 'How will I be assessed?',
    answer:
      'Through short quizzes after each part, practical assignments, and a final capstone project or case study, depending on the programme.',
  },
  {
    question: 'Can you train my team?',
    answer:
      'Yes. Talk to us about scheduling a cohort for your team, or about enrolling in the next batch.',
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" aria-labelledby="faq-title" className="section-pad bg-brand-light">
      <div className="container-page grid gap-x-10 gap-y-12 lg:grid-cols-12">
        {/* The heading spans the full measure so it holds one line on desktop. */}
        <h2 id="faq-title" className="t-h2 reveal lg:col-span-12">
          Frequently Asked Questions
        </h2>
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-32">
            <p className="reveal max-w-sm text-[1.1875rem] font-medium leading-relaxed text-brand-dark">
              Not answered here?{' '}
              <a href={SITE.whatsapp} target="_blank" rel="noopener noreferrer" className="link">
                Message us on WhatsApp
              </a>
              .
            </p>
          </div>
        </div>

        <div className="reveal space-y-2 lg:col-span-8">
          {FAQS.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div key={faq.question} className="bg-white">
                <h3>
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${index}`}
                    className="group flex min-h-[4.5rem] w-full items-center justify-between gap-6 px-6 py-5 text-left sm:px-8"
                  >
                    <span className="text-lg font-bold leading-snug tracking-tight sm:text-xl">
                      {faq.question}
                    </span>
                    <span
                      aria-hidden="true"
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-pill transition-colors duration-200 ${
                        isOpen
                          ? 'bg-brand-accent text-brand-dark'
                          : 'bg-brand-light text-brand-dark group-hover:bg-brand-dark group-hover:text-white'
                      }`}
                    >
                      <Plus
                        size={18}
                        className={`transition-transform duration-300 ${isOpen ? 'rotate-45' : ''}`}
                      />
                    </span>
                  </button>
                </h3>

                {/* Grid-rows trick animates to the content's natural height. */}
                <div
                  id={`faq-panel-${index}`}
                  className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                    isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="max-w-[62ch] px-6 pb-7 leading-relaxed text-brand-dark sm:px-8">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
