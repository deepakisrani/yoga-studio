import Button from "../ui/Button";
import content from "../../data/content.json";

const { hero } = content.home;

export default function Hero() {
  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
      <div className="flex flex-col md:flex-row items-center gap-12">
        <div className="flex-1 text-center md:text-left">
          <h1 className="font-serif text-4xl md:text-5xl font-bold text-sage-900 leading-tight mb-4">
            {hero.heading}
          </h1>
          <p className="text-lg text-sage-500 leading-relaxed mb-8 max-w-lg">
            {hero.subheading}
          </p>
          <Button to="/classes">{hero.cta}</Button>
        </div>
        <div className="flex-1">
          <div className="bg-gradient-to-br from-sage-300 to-sage-500 rounded-2xl aspect-[4/3] flex items-center justify-center">
            <span className="text-white/60 text-sm">{hero.imagePlaceholder}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
