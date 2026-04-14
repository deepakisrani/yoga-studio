import { useParams, Link } from "react-router-dom";
import InquiryForm from "../components/classes/InquiryForm";
import Button from "../components/ui/Button";
import cohorts from "../data/cohorts";
import instructors from "../data/instructors";

export default function ClassDetailPage() {
  const { slug } = useParams();
  const cohort = cohorts.find((c) => c.slug === slug);

  if (!cohort) {
    return (
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
        <h1 className="font-serif text-3xl font-bold text-sage-900 mb-4">
          Class Not Found
        </h1>
        <p className="text-sage-500 mb-8">
          This cohort may have ended or the link may be incorrect.
        </p>
        <Button to="/classes">View Current Classes</Button>
      </div>
    );
  }

  const instructor = instructors.find((i) => i.id === cohort.instructor);

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="bg-gradient-to-br from-sage-100 to-sage-300 rounded-2xl h-64 flex items-center justify-center mb-8">
        <span className="text-sage-500/60 text-sm">Class Image</span>
      </div>

      <div className="mb-8">
        <div className="flex flex-wrap items-center gap-3 mb-3">
          <span className="text-xs font-medium bg-sage-100 text-sage-500 px-3 py-1 rounded-full">
            {cohort.level}
          </span>
          <span className="text-xs text-sage-300">
            {cohort.duration} &middot; {cohort.month} {cohort.year}
          </span>
          {cohort.spotsAvailable && (
            <span className="text-xs font-medium text-sage-500">
              Spots available
            </span>
          )}
        </div>
        <h1 className="font-serif text-4xl font-bold text-sage-900 mb-4">
          {cohort.title}
        </h1>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
        <div className="md:col-span-2">
          <h2 className="font-serif text-xl font-bold text-sage-900 mb-3">
            About This Cohort
          </h2>
          <p className="text-sage-500 leading-relaxed">
            {cohort.detailedDescription}
          </p>
        </div>
        <div className="space-y-4">
          <div className="bg-sage-100 rounded-xl p-6">
            <h3 className="text-sm font-semibold text-sage-900 mb-3">
              Schedule
            </h3>
            <p className="text-sm text-sage-500">{cohort.schedule.days}</p>
            <p className="text-sm text-sage-500">
              {cohort.schedule.time} {cohort.schedule.timezone}
            </p>
            <p className="text-sm text-sage-500 mt-2">{cohort.duration}</p>
          </div>
          {instructor && (
            <div className="bg-sage-100 rounded-xl p-6">
              <h3 className="text-sm font-semibold text-sage-900 mb-2">
                Instructor
              </h3>
              <p className="text-sm text-sage-500 mb-1">{instructor.name}</p>
              <Link
                to="/instructors"
                className="text-xs font-medium text-sage-900 hover:text-sage-500 transition-colors"
              >
                View profile &rarr;
              </Link>
            </div>
          )}
          <a
            href="#inquiry"
            className="block text-center bg-sage-900 text-sage-50 px-5 py-3 rounded-md text-sm font-medium hover:bg-sage-500 transition-colors"
          >
            Join This Cohort
          </a>
        </div>
      </div>

      <InquiryForm cohortTitle={cohort.title} />
    </div>
  );
}
