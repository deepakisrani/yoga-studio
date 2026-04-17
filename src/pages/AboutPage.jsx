import SectionHeading from "../components/ui/SectionHeading";
import Button from "../components/ui/Button";
import content from "../data/content.json";

const { about } = content;

export default function AboutPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <SectionHeading
        title={about.heading}
        subtitle={about.subtitle}
      />

      <div className="space-y-12">
        <section>
          <h2 className="font-serif text-2xl font-bold text-sage-900 mb-4">
            {about.story.heading}
          </h2>
          <div className="space-y-4 text-sage-500 leading-relaxed">
            {about.story.paragraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        </section>

        <section className="bg-sage-100 rounded-2xl p-8">
          <h2 className="font-serif text-2xl font-bold text-sage-900 mb-4">
            {about.philosophy.heading}
          </h2>
          <div className="space-y-4 text-sage-500 leading-relaxed">
            {about.philosophy.paragraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        </section>

        <section>
          <h2 className="font-serif text-2xl font-bold text-sage-900 mb-4">
            {about.whyCohorts.heading}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {about.whyCohorts.cards.map((card) => (
              <div key={card.title} className="bg-white border border-sage-100 rounded-xl p-6">
                <h3 className="font-serif text-lg font-bold text-sage-900 mb-2">
                  {card.title}
                </h3>
                <p className="text-sm text-sage-500 leading-relaxed">
                  {card.text}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="text-center">
          <Button to="/classes">{about.cta}</Button>
        </section>
      </div>
    </div>
  );
}
