import SectionHeading from "../components/ui/SectionHeading";
import Button from "../components/ui/Button";

export default function AboutPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <SectionHeading
        title="About The Yoga Studio"
        subtitle="Building a yoga practice that fits your life."
      />

      <div className="space-y-12">
        <section>
          <h2 className="font-serif text-2xl font-bold text-sage-900 mb-4">
            Our Story
          </h2>
          <div className="space-y-4 text-sage-500 leading-relaxed">
            <p>
              The Yoga Studio started with a simple idea: yoga should be
              accessible, consistent, and community-driven — even when
              practiced from home. We saw too many students start with
              enthusiasm but lose momentum without structure or support.
            </p>
            <p>
              Our monthly cohort model changes that. Instead of dropping in
              and out of random classes, you join a small group that practices
              together for four weeks. You show up at the same time, with the
              same people, guided by the same instructor. Consistency becomes
              natural.
            </p>
          </div>
        </section>

        <section className="bg-sage-100 rounded-2xl p-8">
          <h2 className="font-serif text-2xl font-bold text-sage-900 mb-4">
            Our Philosophy
          </h2>
          <div className="space-y-4 text-sage-500 leading-relaxed">
            <p>
              We believe yoga is not about flexibility or Instagram-worthy
              poses. It&apos;s about showing up — for yourself, regularly,
              with intention. Our classes meet you where you are.
            </p>
            <p>
              Every cohort is designed to build progressively. Week one is
              never the same as week four. You finish each month measurably
              stronger in your practice.
            </p>
          </div>
        </section>

        <section>
          <h2 className="font-serif text-2xl font-bold text-sage-900 mb-4">
            Why Cohorts?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white border border-sage-100 rounded-xl p-6">
              <h3 className="font-serif text-lg font-bold text-sage-900 mb-2">
                Consistency
              </h3>
              <p className="text-sm text-sage-500 leading-relaxed">
                A fixed schedule with a set group means you actually show up.
                No more &ldquo;I&apos;ll do it tomorrow.&rdquo;
              </p>
            </div>
            <div className="bg-white border border-sage-100 rounded-xl p-6">
              <h3 className="font-serif text-lg font-bold text-sage-900 mb-2">
                Community
              </h3>
              <p className="text-sm text-sage-500 leading-relaxed">
                Practice with the same people every session. Build
                connections that extend beyond the mat.
              </p>
            </div>
            <div className="bg-white border border-sage-100 rounded-xl p-6">
              <h3 className="font-serif text-lg font-bold text-sage-900 mb-2">
                Progression
              </h3>
              <p className="text-sm text-sage-500 leading-relaxed">
                Each week builds on the last. You don&apos;t just attend
                classes — you grow through a structured curriculum.
              </p>
            </div>
          </div>
        </section>

        <section className="text-center">
          <Button to="/classes">Explore This Month&apos;s Cohorts</Button>
        </section>
      </div>
    </div>
  );
}
