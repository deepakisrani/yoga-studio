import SectionHeading from "../components/ui/SectionHeading";
import ContactForm from "../components/contact/ContactForm";
import content from "../data/content.json";

const { contact, site } = content;

export default function ContactPage() {
  return (
    <section className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <SectionHeading
        title={contact.heading}
        subtitle={contact.subtitle}
      />

      <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
        <div className="md:col-span-3">
          <ContactForm />
        </div>
        <div className="md:col-span-2 space-y-6">
          <div>
            <h3 className="text-sm font-semibold text-sage-900 mb-2">{contact.emailHeading}</h3>
            <p className="text-sm text-sage-500">{site.email}</p>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-sage-900 mb-2">
              {contact.responseTimeHeading}
            </h3>
            <p className="text-sm text-sage-500">
              {contact.responseTimeText}
            </p>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-sage-900 mb-2">
              {contact.followUsHeading}
            </h3>
            <a
              href={site.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-sage-500 hover:text-sage-900 transition-colors"
            >
              {contact.instagram} &rarr;
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
