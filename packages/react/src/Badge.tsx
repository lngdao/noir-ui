import type { ReactNode } from 'react';

export type BadgeProps = {
  tone?: 'neutral' | 'accent' | 'success' | 'danger' | 'warn' | 'info';
  dot?: boolean;
  className?: string;
  children?: ReactNode;
};

export function Badge({ tone = 'neutral', dot = false, className = '', children }: BadgeProps) {
  return (
    <span className={`n-badge ${className}`.trim()} data-tone={tone}>
      {dot ? <span className="n-dot" style={{ background: 'currentColor' }} /> : null}
      {children}
    </span>
  );
}
