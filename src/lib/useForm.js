import { useState } from 'react';

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE = /^\+?[\d\s()-]{7,20}$/;

function check(field) {
  const value = field.value.trim();
  if (field.type === 'radio') return field.validity.valueMissing ? 'choose' : null;
  if (!value) return field.required ? 'required' : null;
  if (field.type === 'email' && !EMAIL.test(value)) return 'email';
  if (field.type === 'tel' && !PHONE.test(value)) return 'phone';
  return null;
}

// Checks a form in the site's own language instead of the browser's.
export function useForm(onValid) {
  const [errors, setErrors] = useState({});

  const onSubmit = (event) => {
    event.preventDefault();
    const fields = [...event.currentTarget.elements].filter((field) => field.name);
    const found = {};
    fields.forEach((field) => {
      const error = check(field);
      if (error) found[field.name] = error;
    });
    setErrors(found);

    const firstInvalid = fields.find((field) => found[field.name]);
    if (firstInvalid) firstInvalid.focus();
    else onValid(Object.fromEntries(new FormData(event.currentTarget)));
  };

  const onInput = (event) => {
    const { name } = event.target;
    setErrors((current) => (current[name] ? { ...current, [name]: undefined } : current));
  };

  return { errors, formProps: { noValidate: true, onSubmit, onInput } };
}
