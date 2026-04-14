import SectionHeading from "../components/ui/SectionHeading";
import FaqItem from "../components/faq/FaqItem";
import Button from "../components/ui/Button";
import faq from "../data/faq";

export default function FaqPage() {
  return (
    <section className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <SectionHeading
        title="Frequently Asked Questions"
        subtitle="Everything you need to know about our online yoga cohorts."
      />
      <div className="mb-12">
        {faq.map((item, index) => (
          <FaqItem key={index} question={item.question} answer={item.answer} />
        ))}
      </div>
      <div className="text-center">
        <p className="text-sage-500 mb-4">
          Still have questions? We&apos;d love to hear from you.
        </p>
        <Button to="/contact" variant="secondary">
          Contact Us
        </Button>
      </div>
    </section>
  );
}
