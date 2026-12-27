import Image from 'next/image';
import { Star } from 'lucide-react';

import SectionHeading from '@/components/SectionHeading';

/**
 * Real learner reviews, supplied by the client as rendered image cards.
 * The text is rebuilt as live markup so it stays readable at every screen size, works with
 * screen readers and matches the site's typography; each learner's photo is cropped from
 * their original review card and masked to a circle (see /public/reviews/).
 */
const TESTIMONIALS = [
  {
    name: 'Hema Singh',
    photo: '/reviews/hema-singh.png',
    role: 'HR Professional',
    course: 'Human Resources Online Course',
    rating: 5,
    quote:
      'I had a great learning experience with AALAG’s Human Resources Online Course. The sessions were informative, practical, and easy to understand. The trainers were supportive and explained HR concepts clearly with real-world examples. Highly recommended for anyone looking to build a career in HR!',
  },
  {
    name: 'Prasenjit Ghosh',
    photo: '/reviews/prasenjit-ghosh.png',
    role: 'HR Professional',
    course: 'Core HR Generalist',
    rating: 5,
    quote:
      'This training has been another valuable step in my ongoing journey to expand my expertise beyond Talent Acquisition. The learning experience has helped me develop a more holistic perspective across Talent Acquisition, HR Operations, and HRBP/HR Generalist functions. The practical approach and structured learning have added valuable depth to my HR knowledge.',
  },
  {
    name: 'Swati Raghav',
    photo: '/reviews/swati-raghav.png',
    role: 'MIS Executive',
    course: 'MS Office & Basic Computer Training',
    rating: 5,
    quote:
      'The training was very practical and helped me improve my everyday and office work, especially with VLOOKUP, Excel dashboards, creative PowerPoint presentations, and resume writing. The supportive trainer made the learning experience comfortable and engaging. It helped me build confidence and level up my digital and workplace skills!',
  },
  {
    name: 'Mahesh Sharma',
    photo: '/reviews/mahesh-sharma.png',
    role: 'HR Director',
    course: 'Power BI',
    rating: 4,
    quote:
      'My learning journey with AALAG has been amazing! The Power BI training helped me understand dashboarding in a simple and practical way. The sessions were interactive, and the guidance from the trainers was really helpful. A great platform to learn and become confident in dashboarding. Highly recommended!',
  },
  {
    name: 'Lucky Sinha',
    photo: '/reviews/lucky-sinha.png',
    role: 'Reporting Analyst',
    course: 'Power BI',
    rating: 4,
    quote:
      'I had a great learning experience with AALAG’s Power BI course. The sessions were practical, interactive, and easy to understand. The trainer explained concepts clearly and focused on real-world applications. A great platform for anyone looking to improve their data analysis and Power BI skills. Highly recommended.',
  },
  {
    name: 'Vaibhav Singh',
    photo: '/reviews/vaibhav-singh.png',
    role: 'Data Analyst',
    course: 'Data Analyst Online Course',
    rating: 4,
    quote:
      'A great learning experience with AALAG’s Data Analyst Online Course. The sessions were practical, easy to follow, and focused on real-world applications. I especially enjoyed learning data analysis, SQL, Excel, Power BI, and dashboards. The trainer was supportive and always ready to help!',
  },
];

function Review({ item }: { item: (typeof TESTIMONIALS)[number] }) {
  return (
    <figure className="reveal mb-14 break-inside-avoid">
      <div className="flex gap-1" role="img" aria-label={`Rated ${item.rating} out of 5`}>
        {Array.from({ length: 5 }).map((_, star) => (
          <Star
            key={star}
            size={16}
            aria-hidden="true"
            className={
              star < item.rating
                ? 'fill-brand-dark text-brand-dark'
                : 'fill-brand-dark/15 text-brand-dark/15'
            }
          />
        ))}
      </div>

      <blockquote className="mt-5 leading-relaxed text-brand-dark">
        <p>{item.quote}</p>
      </blockquote>

      <figcaption className="mt-6 flex items-center gap-3.5">
        <Image
          src={item.photo}
          alt=""
          width={96}
          height={96}
          className="h-12 w-12 shrink-0 rounded-full object-cover"
        />
        <span className="min-w-0">
          <span className="block font-bold">{item.name}</span>
          <span className="block text-[0.9375rem] leading-snug text-brand-muted">
            {item.role} · {item.course}
          </span>
        </span>
      </figcaption>
    </figure>
  );
}

export default function Testimonials() {
  return (
    <section id="reviews" aria-labelledby="reviews-title" className="section-pad bg-white">
      <div className="container-page">
        <SectionHeading
          id="reviews-title"
          title="What Our Learners Say"
          intro="From learners on our HR, Power BI, Data Analyst and MS Office programmes."
        />

        {/* All six reviews, read at the visitor's own pace: no auto-scrolling. */}
        <div className="mt-16 gap-x-14 md:columns-2 lg:mt-20 lg:columns-3">
          {TESTIMONIALS.map((item) => (
            <Review key={item.name} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}
