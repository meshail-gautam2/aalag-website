import Link from 'next/link';
import type { Metadata } from 'next';
import { ArrowLeft, Mail, MessageCircle, Phone } from 'lucide-react';

import { SITE } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description:
    'How this website handles information, and how to contact All About Learn And Grow (AALAG).',
};

/** Bump whenever the text below changes. */
const LAST_UPDATED = '5 October 2026';

/**
 * Every statement on this page is either a verified technical fact about the built site
 * or a contact detail supplied by the client. Nothing here is boilerplate, and no policy
 * commitment is made on AALAG's behalf — retention periods, data-subject rights, the
 * registered entity and governing law all have to come from the business before they can
 * be stated. See the README for the list.
 */
function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="reveal mt-14">
      <h2 className="t-h3">{title}</h2>
      <div className="mt-4 space-y-4 leading-relaxed text-brand-dark">
        {children}
      </div>
    </section>
  );
}

function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="space-y-2">
      {items.map((item) => (
        <li key={item} className="flex gap-3.5">
          <span aria-hidden="true" className="dot text-brand-dark" />
          {item}
        </li>
      ))}
    </ul>
  );
}

export default function PrivacyPage() {
  return (
    <>
      <section aria-labelledby="privacy-title" className="bg-brand-light">
        <div className="container-page pb-16 pt-10 lg:pb-24 lg:pt-14">
          <Link
            href="/#home"
            className="inline-flex min-h-[2.75rem] items-center gap-2 font-semibold underline decoration-brand-accent decoration-2 underline-offset-[0.22em]"
          >
            <ArrowLeft size={17} aria-hidden="true" />
            Back to home
          </Link>

          <h1
            id="privacy-title"
            className="mt-10 text-[clamp(2.5rem,6.2vw,5.5rem)] font-extrabold leading-[0.95] tracking-[-0.04em]"
          >
            Privacy Policy
          </h1>
          <p className="mt-5 text-brand-muted">Last updated: {LAST_UPDATED}</p>
        </div>
      </section>

      <section className="section-pad bg-white">
        <div className="container-page [&>*]:max-w-[46rem]">
          <p className="reveal t-statement">
            This page describes how this website handles information.
          </p>

          <Section title="What this website does not collect">
            <Bullets
              items={[
                'This website contains no analytics, advertising or tracking software.',
                'This website sets no cookies of its own.',
                'Fonts are served from this website, so loading a page sends no request to any font provider.',
                'There are no accounts, logins or payments on this website.',
              ]}
            />
          </Section>

          <Section title="The enquiry form">
            <p>
              The form in the contact section is not connected to any service. It has no
              destination configured, so anything typed into it is not sent, received or stored.
              To reach us, please use WhatsApp, phone or email.
            </p>
          </Section>

          <Section title="The chat assistant">
            <p>
              The chat assistant is provided by JotForm and loaded from JotForm&rsquo;s servers.
              Conversations with it are handled by JotForm, not by this website, and the
              assistant states in its own window that the chat is recorded.
            </p>
            <p>
              What JotForm does with that data is covered by{' '}
              <a
                href="https://www.jotform.com/privacy/"
                target="_blank"
                rel="noopener noreferrer"
                className="link"
              >
                JotForm&rsquo;s privacy policy
              </a>
              .
            </p>
          </Section>

          <Section title="Hosting">
            <p>
              This website is hosted by Vercel. As with any web host, their servers record
              standard technical details of each request.
            </p>
          </Section>

          <Section title="Links to other services">
            <p>
              This website links to WhatsApp, Instagram, YouTube and LinkedIn. Following any of
              those links takes you to a service operated by another company, under that
              company&rsquo;s own privacy policy.
            </p>
          </Section>

          <Section title="Contact">
            <p>
              For any question about this page, or about information you have sent us, contact
              All About Learn And Grow:
            </p>
            <ul className="mt-4 space-y-3">
              <li>
                <a
                  href={SITE.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 font-bold transition-colors hover:text-brand-tealInk"
                >
                  <MessageCircle size={16} aria-hidden="true" />
                  WhatsApp
                </a>
              </li>
              <li>
                <a
                  href={`tel:+${SITE.phoneDigits}`}
                  className="inline-flex items-center gap-2.5 font-bold transition-colors hover:text-brand-tealInk"
                >
                  <Phone size={16} aria-hidden="true" />
                  {SITE.phone}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${SITE.email}`}
                  className="inline-flex items-center gap-2.5 break-all font-bold transition-colors hover:text-brand-tealInk"
                >
                  <Mail size={16} aria-hidden="true" />
                  {SITE.email}
                </a>
              </li>
            </ul>
          </Section>

          <div className="reveal mt-16">
            <Link href="/#home" className="btn-ghost">
              <ArrowLeft size={16} aria-hidden="true" />
              Back to home
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
