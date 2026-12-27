import AboutSection from '@/components/AboutSection';
import ContactSection from '@/components/ContactSection';
import CourseCarousel from '@/components/CourseCarousel';
import CourseCatalogue from '@/components/CourseCatalogue';
import FAQ from '@/components/FAQ';
import Hero from '@/components/Hero';
import HowItWorks from '@/components/HowItWorks';
import LearningApproach from '@/components/LearningApproach';
import SectionHeading from '@/components/SectionHeading';
import SectionRail from '@/components/SectionRail';
import ServicesSection from '@/components/ServicesSection';
import Testimonials from '@/components/Testimonials';
import WhyAalag from '@/components/WhyAalag';
import { courses } from '@/lib/courses';

export default function HomePage() {
  return (
    <>
      <SectionRail />
      <Hero />
      <AboutSection />

      <section id="courses" aria-labelledby="courses-title" className="section-pad bg-brand-light">
        <div className="container-page">
          <SectionHeading
            id="courses-title"
            title="Our Courses"
            intro="Each programme runs to 20 online sessions in 8 parts, with a brochure you can download."
          />

          <div className="reveal mt-14 lg:mt-20">
            <CourseCarousel courses={courses} />
          </div>
        </div>
      </section>

      {/* Owner request: reviews sit directly above the topic catalogue. */}
      <Testimonials />
      <CourseCatalogue />

      {/* Why, then how we teach, then what we offer; How It Works and its teal call to action
          lead straight into questions and contact, so the page ends on the enquiry. */}
      <WhyAalag />
      <LearningApproach />
      <ServicesSection />
      {/* Video library is parked until the client supplies YouTube links.
          To bring it back: import VideosSection and render it here —
          components/VideosSection.tsx is ready. */}
      <HowItWorks />
      <FAQ />
      <ContactSection />
    </>
  );
}
