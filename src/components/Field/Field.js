import { useId } from 'react';
import { useLanguage } from '../../contexts/LanguageContext';

export default function Field({ label, error, as: Input = 'input', ...props }) {
  const id = useId();
  const { t } = useLanguage();
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      <Input
        id={id}
        required
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        {...props}
      />
      {error && <p className="field-error" id={`${id}-error`}>{t.errors[error]}</p>}
    </div>
  );
}
