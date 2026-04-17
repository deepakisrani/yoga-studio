import SectionHeading from "../components/ui/SectionHeading";
import CohortCard from "../components/classes/CohortCard";
import cohorts from "../data/cohorts";
import content from "../data/content.json";

export default function ClassesPage() {
  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <SectionHeading
        title={content.classes.heading}
        subtitle={content.classes.subtitle}
      />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {cohorts.map((cohort) => (
          <CohortCard key={cohort.id} cohort={cohort} />
        ))}
      </div>
    </section>
  );
}
