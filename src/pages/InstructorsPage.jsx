import SectionHeading from "../components/ui/SectionHeading";
import InstructorCard from "../components/instructors/InstructorCard";
import instructors from "../data/instructors";

export default function InstructorsPage() {
  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <SectionHeading
        title="Our Instructors"
        subtitle="Experienced teachers dedicated to guiding your practice."
      />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-3xl mx-auto">
        {instructors.map((instructor) => (
          <InstructorCard key={instructor.id} instructor={instructor} />
        ))}
      </div>
    </section>
  );
}
