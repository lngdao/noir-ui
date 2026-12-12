import type { ReactNode } from 'react';

export type CardProps = {
  title?: string;
  subtitle?: string;
  interactive?: boolean;
  inset?: boolean;
  headerAction?: ReactNode;
  className?: string;
  children?: ReactNode;
};

export function Card({
  title,
  subtitle,
  interactive = false,
  inset = false,
  headerAction,
  className = '',
  children
}: CardProps) {
  return (
    <section
      className={`n-card ${className}`.trim()}
      data-interactive={interactive || undefined}
      data-inset={inset || undefined}
    >
      {title || subtitle || headerAction ? (
        <header className="n-card-head">
          <div>
            {title ? <h3 className="n-card-title">{title}</h3> : null}
            {subtitle ? <p className="n-card-sub">{subtitle}</p> : null}
          </div>
          {headerAction ? <div>{headerAction}</div> : null}
        </header>
      ) : null}
      {children}
    </section>
  );
}

export type StatCardProps = {
  label: string;
  value: string | number;
  delta?: string;
  tone?: 'neutral' | 'success' | 'danger' | 'accent';
  className?: string;
};

export function StatCard({ label, value, delta, tone = 'neutral', className = '' }: StatCardProps) {
  return (
    <div className={`n-card n-stat ${className}`.trim()}>
      <span className="n-stat-label">{label}</span>
      <span className="n-stat-value" data-tone={tone}>{value}</span>
      {delta ? <span className="n-stat-delta">{delta}</span> : null}
    </div>
  );
}
