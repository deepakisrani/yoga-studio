import { Link } from "react-router-dom";
import content from "../../data/content.json";

export default function CohortPreviewCard({ cohort }) {
  return (
    <div className="bg-white rounded-xl overflow-hidden border border-sage-100 hover:shadow-md transition-shadow">
      <div className="bg-gradient-to-br from-sage-100 to-sage-300 h-40 flex items-center justify-center">
        <span className="text-sage-500/60 text-sm">{content.classes.imagePlaceholder}</span>
      </div>
      <div className="p-6">
        <div className="flex items-center gap-2 mb-2">
          <span className="text-xs font-medium bg-sage-100 text-sage-500 px-2 py-1 rounded-full">
            {cohort.level}
          </span>
          <span className="text-xs text-sage-300">{cohort.duration}</span>
        </div>
        <h3 className="font-serif text-xl font-bold text-sage-900 mb-2">
          {cohort.title}
        </h3>
        <p className="text-sm text-sage-500 leading-relaxed mb-4">
          {cohort.description}
        </p>
        <Link
          to={`/classes/${cohort.slug}`}
          className="text-sm font-medium text-sage-900 hover:text-sage-500 transition-colors"
        >
          {content.classes.learnMoreArrow} &rarr;
        </Link>
      </div>
    </div>
  );
}
