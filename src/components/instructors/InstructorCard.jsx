import { useState } from "react";
import content from "../../data/content.json";

export default function InstructorCard({ instructor }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="bg-white border border-sage-100 rounded-xl overflow-hidden">
      <div className="bg-gradient-to-br from-sage-100 to-sage-300 h-48 flex items-center justify-center">
        <span className="text-sage-500/60 text-sm">{content.instructors.photoPlaceholder}</span>
      </div>
      <div className="p-6">
        <h3 className="font-serif text-xl font-bold text-sage-900 mb-1">
          {instructor.name}
        </h3>
        <div className="flex flex-wrap gap-2 mb-3">
          {instructor.specialties.map((s) => (
            <span
              key={s}
              className="text-xs font-medium bg-sage-100 text-sage-500 px-2 py-1 rounded-full"
            >
              {s}
            </span>
          ))}
        </div>
        <p className="text-sm text-sage-500 leading-relaxed mb-3">
          {instructor.shortBio}
        </p>

        {expanded && (
          <p className="text-sm text-sage-500 leading-relaxed mb-3">
            {instructor.fullBio}
          </p>
        )}

        <button
          onClick={() => setExpanded(!expanded)}
          className="text-sm font-medium text-sage-900 hover:text-sage-500 transition-colors"
        >
          {expanded ? content.instructors.showLess : content.instructors.readBio} &rarr;
        </button>

        {instructor.socialLinks?.instagram && (
          <div className="mt-4 pt-4 border-t border-sage-100">
            <a
              href={instructor.socialLinks.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-sage-500 hover:text-sage-900 transition-colors"
            >
              {content.instructors.instagram} &rarr;
            </a>
          </div>
        )}
      </div>
    </div>
  );
}
