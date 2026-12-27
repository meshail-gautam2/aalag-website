import { Instagram, Linkedin, MessageCircle, Youtube } from 'lucide-react';

import { SITE } from '@/lib/site';

const SOCIALS = [
  { icon: Instagram, label: 'Instagram', href: SITE.socials.instagram },
  { icon: Youtube, label: 'YouTube', href: SITE.socials.youtube },
  { icon: Linkedin, label: 'LinkedIn', href: SITE.socials.linkedin },
];

const field =
  'w-full rounded-none border-0 border-b-2 border-brand-dark/20 bg-transparent px-0 py-3 text-brand-dark placeholder:text-brand-muted focus:border-brand-tealInk focus:outline-none focus:ring-0';

export default function ContactSection() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="section-pad bg-white">
      <div className="container-page grid gap-16 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-6">
          <h2 id="contact-title" className="t-h2 reveal">
            We&rsquo;re Here to Help You Learn &amp; Grow
          </h2>
          <p className="reveal mt-6 max-w-md leading-relaxed text-brand-dark">
            Have questions about our courses, training schedules, enrolment or learning options?
            Get in touch with our team.
          </p>

          <a
            href={SITE.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary reveal mt-9"
          >
            <MessageCircle size={19} aria-hidden="true" />
            Message Us on WhatsApp
          </a>

          <dl className="reveal mt-14 grid gap-8 sm:grid-cols-2">
            <div>
              <dt className="text-[0.9375rem] text-brand-muted">Call / WhatsApp</dt>
              <dd className="tabular mt-1 text-xl font-bold tracking-tight">
                <a href={`tel:+${SITE.phoneDigits}`} className="hover:text-brand-tealInk">
                  {SITE.phone}
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-[0.9375rem] text-brand-muted">Email</dt>
              <dd className="mt-1 break-all text-xl font-bold tracking-tight">
                <a href={`mailto:${SITE.email}`} className="hover:text-brand-tealInk">
                  {SITE.email}
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-[0.9375rem] text-brand-muted">Where</dt>
              <dd className="mt-1 text-xl font-bold tracking-tight">{SITE.location}</dd>
            </div>
            <div>
              <dt className="text-[0.9375rem] text-brand-muted">Follow</dt>
              <dd className="mt-2 flex gap-2">
                {SOCIALS.map(({ icon: Icon, label, href }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="flex h-11 w-11 items-center justify-center rounded-pill bg-brand-light text-brand-dark transition-colors hover:bg-brand-dark hover:text-white"
                  >
                    <Icon size={18} aria-hidden="true" />
                  </a>
                ))}
              </dd>
            </div>
          </dl>
        </div>

        <div className="reveal bg-brand-light p-7 sm:p-10 lg:col-span-5 lg:col-start-8">
          <h3 className="t-h3">Send an enquiry</h3>
          <p className="mt-2 text-brand-muted">
            Prefer not to use WhatsApp? Leave your details and we will get back to you.
          </p>

          {/*
            PLACEHOLDER form: no submit handler and no backend by design (static site).
            To make it live, point `action` at a form endpoint and remove the notice below.
          */}
          <form className="mt-8 space-y-7" aria-describedby="form-notice">
            <div>
              <label htmlFor="name" className="block font-semibold">
                Name
              </label>
              <input
                id="name"
                name="name"
                type="text"
                autoComplete="name"
                placeholder="Your full name"
                className={field}
              />
            </div>
            <div>
              <label htmlFor="email" className="block font-semibold">
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                placeholder="you@example.com"
                className={field}
              />
            </div>
            <div>
              <label htmlFor="message" className="block font-semibold">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                rows={3}
                placeholder="Which course are you interested in?"
                className={`${field} resize-none`}
              />
            </div>

            <button type="submit" className="btn-dark w-full" disabled>
              Send Message
            </button>
            <p id="form-notice" className="text-[0.9375rem] leading-relaxed text-brand-muted">
              Online enquiries are not switched on yet. Please use WhatsApp, call or email for now.
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}
