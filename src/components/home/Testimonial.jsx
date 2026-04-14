export default function Testimonial({ testimonial }) {
  return (
    <blockquote className="text-center max-w-2xl mx-auto">
      <p className="font-serif text-xl text-sage-900 leading-relaxed italic mb-4">
        &ldquo;{testimonial.quote}&rdquo;
      </p>
      <footer className="text-sm text-sage-500">
        <span className="font-medium text-sage-900">{testimonial.name}</span>
        {" — "}
        {testimonial.cohort}
      </footer>
    </blockquote>
  );
}
