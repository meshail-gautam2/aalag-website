# AALAG website redesign: what changed

Branch: `redesign/agency-polish`. The live site is not touched until you merge it.

Rule for the whole redesign: **only the design changed.** Every sentence on the site still comes from
the client's own content document, brochures and reviews. Nothing was made up.

## The big picture

1. **One clean look across the whole site.** Before, each section had its own effect (glowing blobs,
   grain, glass panels, gradients, shadows, scrolling strips). Now there is one consistent style: big
   bold type, flat navy / white / light-grey blocks, and teal only for buttons and the "you are here"
   markers.
2. **One typeface (Archivo).** Before there were two fonts. Archivo can go wider for headlines, which
   gives the site a confident, report-like voice.
3. **Bigger, clearer headings.** Every section opens with a large title using the client's own words
   ("Our Courses", "Our Services", "How It Works"...). The small labels that sat above headings are gone.
4. **Colour that means something.** Each course keeps its own colour (HR teal, Power BI amber, Excel
   green, MS Office blue). The squares on each course card form a small chart of the real course:
   one column per part, one square per session.
5. **A better order.** The page now runs: courses → reviews → all topics → why AALAG → how we teach →
   services → how it works → "Ready to Start Learning?" → questions → contact. So the big call to
   action leads straight into the FAQ and contact details, instead of three more sections.

## Section by section

| Section | What changed |
| --- | --- |
| Header | Plain white bar, no blur or shadow. "Get Started" is now "Enquire Now" and opens WhatsApp. Menu never wraps on small laptops. |
| Hero | Same three-line headline, larger and always on three lines. New on the right: pick a course and see its sessions, parts and hours in big figures, with every part drawn as squares. |
| What You Get | Moved into a full navy band under the hero. |
| Who We Are | Laid out like a company report: the intro on the left; Goal, Promise and Vision as a table on the right. Icons and boxes removed. |
| Our Courses | Cleaner cards: the course colour on top with a chart of its sessions, then the title and three big figures (hours, sessions, parts). The whole card is clickable. Round arrow buttons; bigger dots that are easier to tap. The slider no longer leaves a thin slice of the previous card at the left edge. |
| What Our Learners Say | Same heading as the live site. No more auto-scrolling strip. All six reviews are on show at once, with photos and star ratings. |
| Learn Skills That Matter | Navy block, 33 topics in 5 columns, and an "Ask About a Course" button. A made-up "schedule a cohort" card was removed. |
| Our Services | Simple list: the service name on the left, the description on the right. Icon cards removed. |
| How It Works | Six steps as bold words with a bar above each. Then a full teal "Ready to Start Learning?" band. |
| Our Learning Approach | "Learn → Practice → Assess → Improve → Grow" set very large. "Who Can Learn With Us?" sits below. |
| Why AALAG? | Five reasons in a row, then the Learner Support list. |
| FAQ | Heading now runs across the full width on one line. Cleaner accordion. Answers trimmed to what the brochures say. The certificate answer is the client's exact wording. |
| Contact | Details in a tidy list, the form on the right. It still says online enquiries are not switched on yet. |
| Footer | "Empowering Skills • Enabling Growth" runs huge across the top, always on one line. |
| Course pages | The top of each page is filled with the course colour and shows its 8 parts as squares, like the cover of a report. The small category label above the course name is gone. |
| Mouse pointer | Back to the normal cursor. The teal dot-and-ring that followed the mouse is gone. |
| Side progress rail | Labels show only when you hover, so they never cover text. It changes colour to stay visible on dark, teal and white sections. |

## Behind the scenes

- **Faster:** the homepage loads about 30% less JavaScript (157 kB → 109 kB).
- **Easier to read:** teal text was too pale to read comfortably; it's now a darker teal that passes
  accessibility contrast checks.
- **Keyboard users** get a clear focus outline that changes colour on dark and teal backgrounds.
- **Safer loading:** if a script fails, nothing on the page stays hidden.
- **Teal is now kept for buttons and "you are here" markers only**, so the buttons stand out more.
- Removed effects that weren't needed: scroll progress bar, background blobs, topic ticker, gradient
  thumbnails.

## Please check these

1. **Course colours are now flat** (one colour per course) rather than two-colour gradients. You asked
   for gradients earlier, so it's easy to bring them back if you prefer them.
2. **The third headline line ("Build Your Future.")** is now dark like the other two, not teal.
3. **Some section intros were removed or replaced** where I had written them myself. The headings now
   use the client's own titles.
4. **Section order changed** (see point 5 at the top). Reviews still sit directly above "Learn Skills
   That Matter", as you asked.
5. **The contact form stays as a placeholder**, as you asked. The design reviewer suggested removing it
   until it can actually send enquiries. Worth deciding before launch.
