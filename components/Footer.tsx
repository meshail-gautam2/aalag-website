import Link from 'next/link';
import { Instagram, Linkedin, Youtube } from 'lucide-react';

import Logo from '@/components/Logo';
import { courses } from '@/lib/courses';
import { NAV_LINKS, SITE } from '@/lib/site';

const SOCIALS = [
  { icon: Instagram, label: 'Instagram', href: SITE.socials.instagram },
  { icon: Youtube, label: 'YouTube', href: SITE.socials.youtube },
  { icon: Linkedin, label: 'LinkedIn', href: SITE.socials.linkedin },
];

const linkClass = 'text-white/80 transition-colors hover:text-brand-accent';

/**
 * The close: the client's tagline returns at full width (pinned to one line), then the
 * lockup, the menu, the programmes and the contact details.
 */
export default function Footer() {
  return (
    <footer className="bg-brand-dark text-white">
      <div className="container-page pb-10 pt-20 lg:pt-28">
        <p className="w-wide tagline-fit whitespace-nowrap font-extrabold leading-none tracking-[-0.04em]">
          {SITE.tagline}
        </p>

        <div className="mt-16 grid gap-12 sm:grid-cols-2 lg:mt-24 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-4">
            <Logo size={48} tone="light" showDescriptor={false} />
            <p className="mt-5 text-white/80">{SITE.descriptor}</p>
            <p className="mt-1 font-bold">Learn • Grow • Succeed</p>
            <div className="mt-6 flex gap-2">
              {SOCIALS.map(({ icon: Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex h-11 w-11 items-center justify-center rounded-pill bg-white/10 text-white transition-colors hover:bg-brand-accent hover:text-brand-dark"
                >
                  <Icon size={18} aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          <nav aria-labelledby="footer-links" className="lg:col-span-2 lg:col-start-6">
            <h2 id="footer-links" className="font-bold">
              Quick Links
            </h2>
            <ul className="mt-5 space-y-3">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className={linkClass}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-labelledby="footer-courses" className="lg:col-span-2">
            <h2 id="footer-courses" className="font-bold">
              Programmes
            </h2>
            <ul className="mt-5 space-y-3">
              {courses.map((course) => (
                <li key={course.slug}>
                  <Link href={`/courses/${course.slug}`} className={linkClass}>
                    {course.title}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-3">
            <h2 className="font-bold">Get In Touch</h2>
            <ul className="mt-5 space-y-3">
              <li>
                <a
                  href={SITE.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkClass}
                >
                  WhatsApp us
                </a>
              </li>
              <li>
                <a href={`tel:+${SITE.phoneDigits}`} className={`${linkClass} tabular`}>
                  {SITE.phone}
                </a>
              </li>
              <li>
                <a href={`mailto:${SITE.email}`} className={`${linkClass} break-all`}>
                  {SITE.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-20 flex flex-col gap-3 text-[0.9375rem] text-white/70 sm:flex-row sm:justify-between">
          <p>© 2026 All About Learn And Grow (AALAG). All Rights Reserved.</p>
          <Link href="/privacy" className="transition-colors hover:text-brand-accent">
            Privacy Policy
          </Link>
        </div>
      </div>
    </footer>
  );
}
