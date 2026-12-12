import type { ButtonHTMLAttributes, ReactNode } from 'react';

export type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'primary' | 'secondary' | 'soft' | 'ghost' | 'danger';
  size?: 'xs' | 'sm' | 'md' | 'lg';
  icon?: boolean;
  block?: boolean;
  loading?: boolean;
};

export function Button({
  variant = 'secondary',
  size = 'md',
  icon = false,
  block = false,
  loading = false,
  disabled = false,
  type = 'button',
  className = '',
  children,
  ...rest
}: ButtonProps) {
  return (
    <button
      type={type}
      className={`n-btn ${className}`.trim()}
      disabled={disabled || loading}
      data-variant={variant}
      data-size={size}
      data-icon={icon || undefined}
      data-block={block || undefined}
      data-loading={loading || undefined}
      aria-busy={loading || undefined}
      {...rest}
    >
      {loading ? <span className="n-spinner" aria-hidden="true" /> : null}
      {children}
    </button>
  );
}

export function ButtonGroup({ children, className = '' }: { children?: ReactNode; className?: string }) {
  return (
    <div className={`n-btn-group ${className}`.trim()} role="group">
      {children}
    </div>
  );
}
