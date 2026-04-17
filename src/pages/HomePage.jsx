import Hero from "../components/home/Hero";
import CohortPreviewCard from "../components/home/CohortPreviewCard";
import InstructorSpotlight from "../components/home/InstructorSpotlight";
import Testimonial from "../components/home/Testimonial";
import SectionHeading from "../components/ui/SectionHeading";
import Button from "../components/ui/Button";
import cohorts from "../data/cohorts";
import instructors from "../data/instructors";
import testimonials from "../data/testimonials";
import content from "../data/content.json";

const { home } = content;

export default function HomePage() {
  return (
    <>
      <Hero />

      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <SectionHeading
          title={home.cohorts.heading}
          subtitle={home.cohorts.subtitle}
        />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {cohorts.map((cohort) => (
            <CohortPreviewCard key={cohort.id} cohort={cohort} />
          ))}
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <SectionHeading title={home.instructorSpotlight.heading} />
        <InstructorSpotlight instructor={instructors[0]} />
      </section>

      <section className="bg-sage-100 py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading title={home.testimonials.heading} />
          <Testimonial testimonial={testimonials[0]} />
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
        <h2 className="font-serif text-3xl font-bold text-sage-900 mb-4">
          {home.cta.heading}
        </h2>
        <p className="text-sage-500 mb-8 max-w-lg mx-auto">
          {home.cta.text}
        </p>
        <Button to="/classes">{home.cta.button}</Button>
      </section>
    </>
  );
}
