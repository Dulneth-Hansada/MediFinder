import { useState } from "react";

/**
 * Small form helper: validates a field when the user leaves it, re-checks it
 * while they fix it, and validates everything on submit.
 *
 * `rules` maps a field name to a function returning an error message ("" when valid).
 */
export default function useForm({ initialValues, rules, onSubmit }) {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [formError, setFormError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const check = (name, value) => (rules[name] ? rules[name](value) : "");

  function field(name) {
    return {
      name,
      value: values[name],
      error: errors[name],
      onChange(event) {
        const { value } = event.target;
        setValues((prev) => ({ ...prev, [name]: value }));
        if (errors[name]) setErrors((prev) => ({ ...prev, [name]: check(name, value) }));
      },
      onBlur(event) {
        if (event.target.value) setErrors((prev) => ({ ...prev, [name]: check(name, event.target.value) }));
      },
    };
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setFormError("");

    const nextErrors = {};
    for (const name of Object.keys(rules)) {
      const message = check(name, values[name]);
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
      setFormError(error.message || "Something went wrong. Try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return { values, setValues, field, handleSubmit, formError, submitting };
}
