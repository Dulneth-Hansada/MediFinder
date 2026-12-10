import { useState } from "react";

/**
 * Lightweight form state & client-side validation hook.
 * Validates a field on blur (if non-empty), re-validates on change while an error
 * is shown, and validates all fields on submit.
 */
export default function useForm({ initialValues, rules, onSubmit }) {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [formError, setFormError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const check = (name, value, allValues = values) =>
    rules[name] ? rules[name](value, allValues) : "";

  function field(name) {
    return {
      name,
      value: values[name],
      error: errors[name],
      onChange(event) {
        const { value } = event.target;
        const nextValues = { ...values, [name]: value };
        setValues(nextValues);
        if (errors[name]) {
          setErrors((prev) => ({ ...prev, [name]: check(name, value, nextValues) }));
        }
      },
      onBlur(event) {
        if (event.target.value) {
          setErrors((prev) => ({
            ...prev,
            [name]: check(name, event.target.value, values),
          }));
        }
      },
    };
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setFormError("");

    const nextErrors = {};
    for (const name of Object.keys(rules)) {
      const message = check(name, values[name], values);
      if (message) nextErrors[name] = message;
    }
    setErrors(nextErrors);

    const firstInvalid = Object.keys(nextErrors)[0];
    if (firstInvalid) {
      event.currentTarget.elements[firstInvalid]?.focus();
      return;
    }

    setSubmitting(true);
    try {
      await onSubmit(values);
    } catch (error) {
      setFormError(error.message || "Something went wrong. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return { values, setValues, field, handleSubmit, formError, submitting };
}
