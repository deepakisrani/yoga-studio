import { Link } from "react-router-dom";
import content from "../../data/content.json";

export default function InstructorSpotlight({ instructor }) {
  return (
    <div className="flex flex-col sm:flex-row items-center gap-6 bg-sage-100 rounded-2xl p-8">
      <div className="w-24 h-24 rounded-full bg-gradient-to-br from-sage-300 to-sage-500 flex-shrink-0 flex items-center justify-center">
        <span className="text-white/60 text-xs">{content.instructors.photoPlaceholder}</span>
      </div>
      <div className="text-center sm:text-left">
        <h3 className="font-serif text-xl font-bold text-sage-900 mb-1">
          {instructor.name}
        </h3>
        <p className="text-sm text-sage-500 leading-relaxed mb-3">
          {instructor.shortBio}
        </p>
        <Link
          to="/instructors"
          className="text-sm font-medium text-sage-900 hover:text-sage-500 transition-colors"
        >
          {content.home.instructorSpotlight.viewProfileLink} &rarr;
        </Link>
      </div>
    </div>
  );
}
