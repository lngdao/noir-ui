import type { ReactNode } from 'react';

export function Kbd({
  keys,
  platform = 'auto',
  children,
  className = ''
}: {
  keys?: string;
  platform?: 'auto' | 'mac' | 'win';
  children?: ReactNode;
  className?: string;
}) {
  if (keys) {
    const isMac =
      platform === 'mac'
        ? true
        : platform === 'win'
          ? false
          : typeof navigator !== 'undefined' && /Mac|iPhone|iPad|iPod/i.test(navigator.platform || navigator.userAgent || '');
    const segments = keys.replace(/\bMod\+/gi, '⌘').split(/(⌘)/g).filter(Boolean);
    return (
      <kbd className={`n-kbd ${className}`.trim()}>
        {segments.map((seg, idx) =>
          seg === '⌘' ? (
            isMac ? (
              <svg
                key={idx}
                className="n-kbd-cmd"
                viewBox="0 0 16 16"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M5.5 5.5H3.75a1.75 1.75 0 1 1 1.75-1.75v8.5a1.75 1.75 0 1 1-1.75-1.75h8.5a1.75 1.75 0 1 1-1.75 1.75v-8.5a1.75 1.75 0 1 1 1.75 1.75H5.5Z" />
              </svg>
            ) : (
              <span key={idx}>Ctrl</span>
            )
          ) : (
            <span key={idx}>{seg}</span>
          )
        )}
      </kbd>
    );
  }
  return <kbd className={`n-kbd ${className}`.trim()}>{children}</kbd>;
}

export type CollapsibleProps = {
  open: boolean;
  onToggle: (next: boolean) => void;
  label: string;
  count?: number;
  dotColor?: string;
  actions?: ReactNode;
  children?: ReactNode;
};

export function Collapsible({ open, onToggle, label, count, dotColor, actions, children }: CollapsibleProps) {
  return (
    <div className="n-collapsible">
      <div className="n-collapsible-head">
        <button
          type="button"
          className="n-collapsible-trigger"
          aria-expanded={open}
          onClick={() => onToggle(!open)}
        >
          <svg
            className="n-collapsible-chevron"
            width="12"
            height="12"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.1"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <polyline points="9 18 15 12 9 6" />
          </svg>
          {dotColor ? <span className="n-dot" style={{ background: dotColor }} /> : null}
          <span>{label}</span>
          {typeof count === 'number' ? <span className="n-menu-sub" style={{ marginLeft: 'auto' }}>{count}</span> : null}
        </button>
        {actions}
      </div>
      <div className="n-collapsible-panel" data-open={open || undefined}>
        <div className="n-collapsible-inner">
          <div className="n-collapsible-body">{children}</div>
        </div>
      </div>
    </div>
  );
}

export type EmptyStateProps = {
  title: string;
  description?: string;
  action?: ReactNode;
  className?: string;
};

export function EmptyState({ title, description, action, className = '' }: EmptyStateProps) {
  return (
    <div className={`n-empty ${className}`.trim()}>
      <h3 className="n-empty-title">{title}</h3>
      {description ? <p className="n-empty-desc">{description}</p> : null}
      {action ? <div style={{ marginTop: 6 }}>{action}</div> : null}
    </div>
  );
}

export type SkeletonProps = {
  width?: string;
  height?: string;
  className?: string;
};

export function Skeleton({ width = '100%', height = '14px', className = '' }: SkeletonProps) {
  return <span className={`n-skeleton ${className}`.trim()} style={{ width, height }} aria-hidden="true" />;
}
