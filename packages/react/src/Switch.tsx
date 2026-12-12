export type SwitchProps = {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label?: string;
  disabled?: boolean;
  className?: string;
};

export function Switch({ checked, onChange, label, disabled = false, className = '' }: SwitchProps) {
  const toggle = () => {
    if (!disabled) onChange(!checked);
  };
  return (
    <span className={`n-switch-row ${className}`.trim()}>
      <button
        type="button"
        role="switch"
        className="n-switch"
        aria-checked={checked}
        aria-label={label || 'Toggle'}
        disabled={disabled}
        onClick={toggle}
      >
        <span className="n-switch-thumb" />
      </button>
      {label ? <span onClick={toggle}>{label}</span> : null}
    </span>
  );
}

export type CheckboxProps = {
  checked: boolean;
  indeterminate?: boolean;
  onChange: (checked: boolean) => void;
  label?: string;
  description?: string;
  disabled?: boolean;
  className?: string;
};

export function Checkbox({
  checked,
  indeterminate = false,
  onChange,
  label,
  description,
  disabled = false,
  className = ''
}: CheckboxProps) {
  const toggle = () => {
    if (!disabled) onChange(!checked);
  };
  return (
    <span className={`n-check-row ${className}`.trim()} data-disabled={disabled || undefined}>
      <button
        type="button"
        role="checkbox"
        className="n-checkbox"
        aria-checked={indeterminate ? 'mixed' : checked}
        aria-label={label || 'Checkbox'}
        disabled={disabled}
        onClick={toggle}
      >
        <svg className="n-checkbox-svg" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path className="n-checkbox-path" d={indeterminate ? 'M3 7H11' : 'M2.5 7.4L5.6 10.5L11.5 3.6'} />
        </svg>
      </button>
      {label || description ? (
        <span className="n-check-copy" onClick={toggle}>
          {label ? <span className="n-check-label">{label}</span> : null}
          {description ? <span className="n-check-desc">{description}</span> : null}
        </span>
      ) : null}
    </span>
  );
}
