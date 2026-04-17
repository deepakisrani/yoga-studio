import { useState } from "react";
import FormField from "../ui/FormField";
import Button from "../ui/Button";
import content from "../../data/content.json";

const { forms } = content;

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
    if (!formData.name.trim()) newErrors.name = forms.validation.nameRequired;
    if (!formData.email.trim()) {
      newErrors.email = forms.validation.emailRequired;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = forms.validation.emailInvalid;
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
          {forms.inquiry.successHeading}
        </h3>
        <p className="text-sage-500">
          {forms.inquiry.successText}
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
        {forms.inquiry.formSubtext}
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
          label={forms.labels.name}
          name="name"
          required
          value={formData.name}
          onChange={handleChange}
          error={errors.name}
          placeholder={forms.placeholders.name}
        />
        <FormField
          label={forms.labels.email}
          name="email"
          type="email"
          required
          value={formData.email}
          onChange={handleChange}
          error={errors.email}
          placeholder={forms.placeholders.email}
        />
        <FormField
          label={forms.labels.phone}
          name="phone"
          type="tel"
          value={formData.phone}
          onChange={handleChange}
          placeholder={forms.placeholders.phone}
        />
        <FormField
          label={forms.labels.experience}
          name="message"
          type="textarea"
          value={formData.message}
          onChange={handleChange}
          placeholder={forms.placeholders.experience}
        />

        <Button type="submit" disabled={status === "submitting"}>
          {status === "submitting" ? forms.sending : forms.inquiry.submitButton}
        </Button>

        {status === "error" && (
          <p className="text-sm text-red-600">
            {forms.submitError}
          </p>
        )}
      </div>
    </form>
  );
}
