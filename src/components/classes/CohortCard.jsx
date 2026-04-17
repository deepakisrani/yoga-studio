import { Link } from "react-router-dom";
import content from "../../data/content.json";

export default function CohortCard({ cohort }) {
  return (
    <div className="bg-white rounded-xl overflow-hidden border border-sage-100 hover:shadow-md transition-shadow">
      <div className="bg-gradient-to-br from-sage-100 to-sage-300 h-48 flex items-center justify-center">
        <span className="text-sage-500/60 text-sm">{content.classes.imagePlaceholder}</span>
      </div>
      <div className="p-6">
        <div className="flex items-center gap-2 mb-3">
          <span className="text-xs font-medium bg-sage-100 text-sage-500 px-2 py-1 rounded-full">
            {cohort.level}
          </span>
          <span className="text-xs text-sage-300">
            {cohort.duration} &middot; {cohort.month} {cohort.year}
          </span>
        </div>
        <h3 className="font-serif text-2xl font-bold text-sage-900 mb-2">
          {cohort.title}
        </h3>
        <p className="text-sm text-sage-500 leading-relaxed mb-2">
          {cohort.schedule.days} at {cohort.schedule.time}{" "}
          {cohort.schedule.timezone}
        </p>
        <p className="text-sm text-sage-500 leading-relaxed mb-4">
          {cohort.description}
        </p>
        <Link
          to={`/classes/${cohort.slug}`}
          className="inline-block bg-sage-900 text-sage-50 px-5 py-2 rounded-md text-sm font-medium hover:bg-sage-500 transition-colors"
        >
          {content.classes.learnMore}
        </Link>
      </div>
    </div>
  );
}
