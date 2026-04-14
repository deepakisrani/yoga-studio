export default function SectionHeading({ title, subtitle }) {
  return (
    <div className="text-center mb-12">
      <h2 className="font-serif text-3xl font-bold text-sage-900 mb-3">
        {title}
      </h2>
      {subtitle && (
        <p className="text-sage-500 max-w-2xl mx-auto">{subtitle}</p>
      )}
    </div>
  );
}
