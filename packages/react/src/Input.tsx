import type { InputHTMLAttributes, TextareaHTMLAttributes } from 'react';

export type InputProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'size'> & {
  label?: string;
  hint?: string;
  error?: string;
  size?: 'sm' | 'md' | 'lg';
  mono?: boolean;
};

export function Input({
  label,
  hint,
  error,
  size = 'md',
  mono = false,
  id,
  className = '',
  ...rest
}: InputProps) {
  return (
    <div className={`n-field ${className}`.trim()}>
      {label ? <label className="n-label" htmlFor={id}>{label}</label> : null}
      <input
        id={id}
        className="n-input"
        data-size={size}
        data-mono={mono || undefined}
        data-invalid={Boolean(error) || undefined}
        aria-invalid={Boolean(error) || undefined}
        {...rest}
      />
      {error ? <span className="n-field-error">{error}</span> : hint ? <span className="n-hint">{hint}</span> : null}
    </div>
  );
}

export type TextareaProps = TextareaHTMLAttributes<HTMLTextAreaElement> & {
  label?: string;
  hint?: string;
  error?: string;
};

export function Textarea({
  label,
  hint,
  error,
  id,
  className = '',
  ...rest
}: TextareaProps) {
  return (
    <div className={`n-field ${className}`.trim()}>
      {label ? <label className="n-label" htmlFor={id}>{label}</label> : null}
      <textarea
        id={id}
        className="n-textarea"
        data-invalid={Boolean(error) || undefined}
        aria-invalid={Boolean(error) || undefined}
        {...rest}
      />
      {error ? <span className="n-field-error">{error}</span> : hint ? <span className="n-hint">{hint}</span> : null}
    </div>
  );
}
