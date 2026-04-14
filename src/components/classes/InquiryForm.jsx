import { useState } from "react";
import FormField from "../ui/FormField";
import Button from "../ui/Button";

export default function InquiryForm({ cohortTitle }) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
    honeypot: "",
  });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle");

  function validate() {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = "Name is required";
    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Please enter a valid email";
    }
    return newErrors;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const newErrors = validate();
    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    if (formData.honeypot) {
      setStatus("success");
      return;
    }

    setStatus("submitting");

    const scriptUrl = import.meta.env.VITE_GOOGLE_SCRIPT_URL;
    if (!scriptUrl) {
      setStatus("success");
      return;
    }

    try {
      await fetch(scriptUrl, {
        method: "POST",
        mode: "no-cors",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          message: formData.message,
          cohort: cohortTitle,
          secret: import.meta.env.VITE_FORM_SECRET,
        }),
      });
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  function handleChange(e) {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  }

  if (status === "success") {
    return (
      <div className="bg-sage-100 rounded-xl p-8 text-center">
        <h3 className="font-serif text-2xl font-bold text-sage-900 mb-2">
          Thanks for your interest!
        </h3>
        <p className="text-sage-500">
          We&apos;ll be in touch within 24 hours with enrollment details.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} id="inquiry" className="bg-sage-100 rounded-xl p-8">
      <h3 className="font-serif text-2xl font-bold text-sage-900 mb-2">
        Join {cohortTitle}
      </h3>
      <p className="text-sm text-sage-500 mb-6">
        Fill out the form below and we&apos;ll reach out with next steps.
      </p>

      <div className="space-y-4">
        <div className="absolute opacity-0 pointer-events-none" aria-hidden="true">
          <input
            type="text"
            name="honeypot"
            tabIndex={-1}
            autoComplete="off"
            value={formData.honeypot}
            onChange={handleChange}
          />
        </div>

        <FormField
          label="Name"
          name="name"
          required
          value={formData.name}
          onChange={handleChange}
          error={errors.name}
          placeholder="Your full name"
        />
        <FormField
          label="Email"
          name="email"
          type="email"
          required
          value={formData.email}
          onChange={handleChange}
          error={errors.email}
          placeholder="you@example.com"
        />
        <FormField
          label="Phone"
          name="phone"
          type="tel"
          value={formData.phone}
          onChange={handleChange}
          placeholder="Optional"
        />
        <FormField
          label="Tell us about your experience"
          name="message"
          type="textarea"
          value={formData.message}
          onChange={handleChange}
          placeholder="Any yoga experience? What are you hoping to get from this cohort?"
        />

        <Button type="submit" disabled={status === "submitting"}>
          {status === "submitting" ? "Sending..." : "Send Inquiry"}
        </Button>

        {status === "error" && (
          <p className="text-sm text-red-600">
            Something went wrong. Please try again or email us at
            hello@theyogastudio.com.
          </p>
        )}
      </div>
    </form>
  );
}
