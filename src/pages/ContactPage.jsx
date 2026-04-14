import SectionHeading from "../components/ui/SectionHeading";
import ContactForm from "../components/contact/ContactForm";

export default function ContactPage() {
  return (
    <section className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <SectionHeading
        title="Get in Touch"
        subtitle="Questions about our cohorts, scheduling, or anything else? We'd love to hear from you."
      />

      <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
        <div className="md:col-span-3">
          <ContactForm />
        </div>
        <div className="md:col-span-2 space-y-6">
          <div>
            <h3 className="text-sm font-semibold text-sage-900 mb-2">Email</h3>
            <p className="text-sm text-sage-500">hello@theyogastudio.com</p>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-sage-900 mb-2">
              Response Time
            </h3>
            <p className="text-sm text-sage-500">
              We respond to all inquiries within 24 hours.
            </p>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-sage-900 mb-2">
              Follow Us
            </h3>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-sage-500 hover:text-sage-900 transition-colors"
            >
              Instagram &rarr;
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
