import { useEffect, type ReactNode } from 'react';

export type DialogProps = {
  open: boolean;
  title?: string;
  onClose: () => void;
  footer?: ReactNode;
  children?: ReactNode;
};

export function Dialog({ open, title = '', onClose, footer, children }: DialogProps) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="n-dialog-backdrop"
      role="presentation"
      onClick={e => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="n-dialog" role="dialog" aria-modal="true" aria-label={title || 'Dialog'}>
        <header className="n-dialog-head">
          <h2 className="n-dialog-title">{title}</h2>
          <button type="button" className="n-btn" data-variant="ghost" data-size="xs" data-icon="true" aria-label="Close" onClick={onClose}>
            ×
          </button>
        </header>
        <div className="n-dialog-body">{children}</div>
        {footer ? <footer className="n-dialog-foot">{footer}</footer> : null}
      </div>
    </div>
  );
}
