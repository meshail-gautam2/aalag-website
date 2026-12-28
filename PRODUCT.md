# Product

<!-- impeccable:product-schema 1 -->

> Written unattended from the client's own material (`AALAG- Content for website.pdf`, four
> course brochures, six review cards) and from instructions the site owner gave across the
> build. Lines marked *(inferred)* were not confirmed in an interview and should be checked.

## Platform

web

## Users

- **Students** building professional skills alongside their academic education.
- **Working professionals** upskilling or reskilling while continuing in their current job.
- **Career aspirants and job seekers** preparing for new career opportunities.
- **Career switchers** building knowledge for a new professional direction.
- **Entrepreneurs and business owners** developing management, analytics and productivity skills.

The strongest real-world signal is HR practitioners and MIS/reporting staff moving into data
work: four of the six real reviews are HR professionals, an HR Director, an MIS Executive and a
Reporting Analyst. *(inferred from the reviews)* The audience is in India (+91 contact,
Indian labour-law curriculum).

The job on the website: understand what AALAG teaches, judge whether a programme fits, and
make contact to enrol.

## Product Purpose

AALAG (All About Learn And Grow) is an online training and EdTech platform that helps learners
develop practical, career-relevant skills through structured, instructor-led online programmes.
Success is a visitor contacting the team (WhatsApp first) about a specific programme.

## Positioning

Training built where HR meets data. The client states the goal as "building future-ready skills
for the evolving world of HR, Data & Technology". The catalogue goes deeper into HR and
compensation than a general course marketplace would: annual salary review, variable payout,
job evaluation mapping, pay analysis by compa ratio and quartiles, C&B data governance,
alongside Power BI, Excel, SQL, Python and Power Automate. *(positioning sentence inferred;
the facts are the client's)*

## Operating Context

- Enquiry and enrolment happen through a conversation with the team: WhatsApp (primary),
  phone, email. Steps per the client: Explore → Connect → Enrol → Learn → Practice → Grow.
- Programmes are live, instructor-led and online. Published programmes run 20 sessions across
  8 parts, 30–40 hours, each with a downloadable PDF brochure.
- Learning model: Learn → Practice → Assess → Improve → Grow; concepts, practical examples,
  activities and assignments, assessments, feedback, skill development.
- A course completion certificate is awarded after meeting the completion criteria.
- A JotForm AI agent ("Siya from AALAG") answers questions on the site.

## Capabilities and Constraints

- Next.js 14 static export (`output: 'export'`), Tailwind CSS 3, deployed to Vercel from GitHub.
  No server, no database, no accounts, no payments.
- Four programmes have full detail pages and brochures: Mastering HR (Core HR Generalist),
  Power BI, Microsoft Excel, Mastering MS Office. The other catalogue topics are names only.
- The enquiry form is not connected to anything.
- Security headers and CSP live in `vercel.json`; any new third-party origin must be added there.
- Undecided: fees, payment methods, trainer identities, physical address, Instagram and
  YouTube URLs, video links.

## Brand Commitments

- Name: **AALAG** / All About Learn And Grow. Motto: *Unlearn · Learn · Implement*.
  Taglines: *Empowering Skills • Enabling Growth*; *Learn • Grow • Succeed*; *Reset. Reskill. Rise.*;
  *Learn with purpose. Apply with confidence. Grow with AALAG.*
- Logo: `public/logo.png`, a dark circular mark with the lettering and a teal brain. The site's
  navy and teal come from it.
- Header lockup, specified by the client: AALAG large, with "All About Learn And Grow" and
  "An Online EdTech Training Platform" small beneath it.
- Hero headline, specified by the client: "Build Skills." / "Build Confidence." /
  "Build Your Future." on three lines, never wrapping.
- "Empowering Skills • Enabling Growth" stays on one line.
- Owner-requested features that stay: the normal system cursor (the custom cursor was removed
  at the owner's request), distinct gradient
  per course card, animated figures on course cards, sticky section rail, reviews placed above
  the "Learn Skills That Matter" catalogue, WhatsApp link
  `https://wa.me/message/CM72C2XOLT7KA1`.
- **No invented content.** The owner requires every word on the site to come from material
  they supplied. Design may change; claims, numbers, names and copy may not be made up.

## Evidence on Hand

- Content document and four brochures: `AALAG/AALAG/` (gitignored source) and
  `public/brochures/`.
- Six real learner reviews with photos: `components/Testimonials.tsx`, `public/reviews/`.
- Logo: `public/logo.png`. LinkedIn: company page in `lib/site.ts`.
- Seven session videos exist but are parked until YouTube links arrive.

Absences that must not be fabricated: student counts, ratings, placement rates, fees, trainer
names or photos, partner or employer logos, accreditation, course thumbnails or photography.

## Product Principles

1. Every claim traces to the client's material; when something is missing, the design makes
   room for it rather than filling it.
2. Conversation is the conversion: the site exists to start a WhatsApp chat about a specific
   programme.
3. Show the actual curriculum. Real session names and parts are the strongest proof AALAG has.
4. Practical over promotional, matching how learners describe the training in their reviews.

## Accessibility & Inclusion

No product-specific standard was set. Baseline: WCAG 2.2 AA, reduced-motion respected
everywhere, keyboard reachable, works on mid-range Android phones over mobile data.
*(inferred: the audience is mobile-heavy and in India)*
