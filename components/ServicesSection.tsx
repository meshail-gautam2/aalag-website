/** The client's seven services, word for word. */
const SERVICES = [
  {
    title: 'Online Training Programs',
    body: 'Practical, skill-based training designed for students, working professionals and career aspirants.',
  },
  {
    title: 'Executive Education Programs',
    body: 'Enhance your professional expertise and leadership capabilities through flexible, career-focused programs designed for working professionals and aspiring leaders.',
  },
  {
    title: 'Expert-Led Learning',
    body: 'Learn from experienced trainers through structured sessions, practical examples, activities and discussions.',
  },
  {
    title: 'Professional & Technical Skills',
    body: 'Build skills in HR, analytics, automation, productivity tools, digital skills and other career-focused areas.',
  },
  {
    title: 'Career & Skill Development',
    body: 'Develop practical capabilities, strengthen professional confidence and prepare for future career opportunities.',
  },
  {
    title: 'Personalized Learning Support',
    body: 'Receive guidance, doubt resolution, assessments, assignments and learning support throughout your training journey.',
  },
  {
    title: 'Flexible Online Learning',
    body: 'Learn from anywhere with flexible learning options designed to fit around your work, studies and personal commitments.',
  },
];

/**
 * A two-column index: the heading holds its place while the seven services scroll past.
 * Rows are separated by space alone.
 */
export default function ServicesSection() {
  return (
    <section id="services" aria-labelledby="services-title" className="section-pad bg-white">
      <div className="container-page grid gap-14 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-4">
          <h2 id="services-title" className="t-h2 reveal lg:sticky lg:top-32">
            Our Services
          </h2>
        </div>

        <ul className="space-y-12 lg:col-span-8 lg:space-y-16">
          {SERVICES.map((service) => (
            <li key={service.title} className="reveal grid gap-3 md:grid-cols-2 md:gap-10">
              <h3 className="t-h3">{service.title}</h3>
              <p className="leading-relaxed text-brand-dark">{service.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
