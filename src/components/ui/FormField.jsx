export default function FormField({
  label,
  name,
  type = "text",
  required = false,
  error,
  ...props
}) {
  const isTextarea = type === "textarea";
  const inputClasses =
    "w-full px-4 py-3 rounded-md border border-sage-100 bg-white text-sage-900 placeholder-sage-300 focus:outline-none focus:ring-2 focus:ring-sage-300 focus:border-transparent transition-colors";

  return (
    <div>
      <label htmlFor={name} className="block text-sm font-medium text-sage-900 mb-1">
        {label}
        {required && <span className="text-sage-500 ml-1">*</span>}
      </label>
      {isTextarea ? (
        <textarea
          id={name}
          name={name}
          rows={4}
          required={required}
          className={inputClasses}
          {...props}
        />
      ) : (
        <input
          id={name}
          name={name}
          type={type}
          required={required}
          className={inputClasses}
          {...props}
        />
      )}
      {error && <p className="mt-1 text-sm text-red-600">{error}</p>}
    </div>
  );
}
