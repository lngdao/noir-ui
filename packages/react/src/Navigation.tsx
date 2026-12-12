import { useEffect, useMemo, useRef, useState, type CSSProperties } from 'react';

export type HighlightTextProps = {
  text: string;
  keywords: string | string[];
  caseSensitive?: boolean;
  tone?: 'accent' | 'info' | 'danger' | 'warn' | 'mark';
  highlightClassName?: string;
  highlightStyle?: CSSProperties;
  className?: string;
};

export function HighlightText({
  text,
  keywords,
  caseSensitive = false,
  tone = 'accent',
  highlightClassName = '',
  highlightStyle,
  className = ''
}: HighlightTextProps) {
  const parts = useMemo(() => {
    const list = (Array.isArray(keywords) ? keywords : [keywords])
      .map(k => k.trim())
      .filter(Boolean)
      .sort((a, b) => b.length - a.length);
    if (!text || list.length === 0) return [{ text, match: false }];
    const re = new RegExp(`(${list.map(s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})`, caseSensitive ? 'g' : 'gi');
    const out: Array<{ text: string; match: boolean }> = [];
    let last = 0;
    for (const m of text.matchAll(re)) {
      const idx = m.index ?? 0;
      if (idx > last) out.push({ text: text.slice(last, idx), match: false });
      out.push({ text: m[0], match: true });
      last = idx + m[0].length;
    }
    if (last < text.length) out.push({ text: text.slice(last), match: false });
    return out;
  }, [text, keywords, caseSensitive]);

  return (
    <span className={className}>
      {parts.map((p, i) =>
        p.match ? (
          <mark key={i} className={`n-hl ${highlightClassName}`.trim()} data-tone={tone} style={highlightStyle}>
            {p.text}
          </mark>
        ) : (
          <span key={i}>{p.text}</span>
        )
      )}
    </span>
  );
}

export type PaginationProps = {
  page: number;
  totalPages: number;
  siblingCount?: number;
  onChange: (nextPage: number) => void;
  className?: string;
};

export function Pagination({ page, totalPages, siblingCount = 1, onChange, className = '' }: PaginationProps) {
  const total = Math.max(1, Math.floor(totalPages));
  const cur = Math.min(total, Math.max(1, Math.floor(page)));
  const items: Array<number | 'ellipsis'> = [1];
  const left = Math.max(2, cur - siblingCount);
  const right = Math.min(total - 1, cur + siblingCount);
  if (left > 2) items.push('ellipsis');
  for (let i = left; i <= right; i++) items.push(i);
  if (right < total - 1) items.push('ellipsis');
  if (total > 1) items.push(total);

  return (
    <nav className={`n-pagination ${className}`.trim()} aria-label="Pagination">
      <button type="button" className="n-page-btn" disabled={cur <= 1} aria-label="Previous" onClick={() => onChange(cur - 1)}>‹</button>
      {items.map((it, idx) =>
        it === 'ellipsis' ? (
          <span key={`e-${idx}`} className="n-page-ellipsis">…</span>
        ) : (
          <button key={it} type="button" className="n-page-btn" aria-current={it === cur ? 'page' : undefined} onClick={() => onChange(it)}>
            {it}
          </button>
        )
      )}
      <button type="button" className="n-page-btn" disabled={cur >= total} aria-label="Next" onClick={() => onChange(cur + 1)}>›</button>
    </nav>
  );
}

export type BreadcrumbItem = { label: string; href?: string; onClick?: () => void };

export function Breadcrumb({ items, separator = '/', className = '' }: { items: BreadcrumbItem[]; separator?: '/' | '›'; className?: string }) {
  return (
    <nav aria-label="Breadcrumb" className={className}>
      <ol className="n-breadcrumb">
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <li key={idx} className="n-crumb-item">
              {idx > 0 ? <span className="n-crumb-sep" aria-hidden="true">{separator}</span> : null}
              {isLast ? (
                <span className="n-crumb-current" aria-current="page">{item.label}</span>
              ) : item.href ? (
                <a className="n-crumb-link" href={item.href}>{item.label}</a>
              ) : (
                <button type="button" className="n-crumb-link" onClick={item.onClick}>{item.label}</button>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

export type DatePickerProps = {
  value: string;
  onChange: (iso: string) => void;
  placeholder?: string;
  className?: string;
};

export function DatePicker({ value, onChange, placeholder = 'Pick a date', className = '' }: DatePickerProps) {
  const now = new Date();
  const todayIso = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
  const [open, setOpen] = useState(false);
  const [viewYear, setViewYear] = useState(now.getFullYear());
  const [viewMonth, setViewMonth] = useState(now.getMonth());
  const wrapRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!open) return;
    const onDocClick = (e: MouseEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('click', onDocClick);
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('click', onDocClick);
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const firstDow = new Date(viewYear, viewMonth, 1).getDay();
  const totalDays = new Date(viewYear, viewMonth + 1, 0).getDate();
  const monthLabel = new Intl.DateTimeFormat('en-US', { month: 'long', year: 'numeric' }).format(new Date(viewYear, viewMonth, 1));
  const shift = (delta: number) => {
    const dt = new Date(viewYear, viewMonth + delta, 1);
    setViewYear(dt.getFullYear());
    setViewMonth(dt.getMonth());
  };

  return (
    <div ref={wrapRef} className={`n-datepicker-wrap ${className}`.trim()}>
      <button type="button" className="n-datepicker-trigger" aria-expanded={open} onClick={() => setOpen(o => !o)}>
        <span className={value ? undefined : 'n-select-placeholder'}>{value || placeholder}</span>
        <span>▾</span>
      </button>
      {open ? (
        <div className="n-calendar" role="dialog" aria-label="Choose date">
          <div className="n-cal-head">
            <button type="button" className="n-btn" data-variant="ghost" data-size="xs" data-icon="true" onClick={() => shift(-1)}>‹</button>
            <span className="n-cal-month">{monthLabel}</span>
            <button type="button" className="n-btn" data-variant="ghost" data-size="xs" data-icon="true" onClick={() => shift(1)}>›</button>
          </div>
          <div className="n-cal-grid">
            {['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map(d => <span key={d} className="n-cal-dow">{d}</span>)}
            {Array.from({ length: firstDow }).map((_, i) => <span key={`b-${i}`} />)}
            {Array.from({ length: totalDays }, (_, i) => {
              const day = i + 1;
              const iso = `${viewYear}-${String(viewMonth + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
              return (
                <button
                  key={iso}
                  type="button"
                  className="n-cal-day"
                  data-today={iso === todayIso || undefined}
                  data-selected={iso === value || undefined}
                  onClick={() => { onChange(iso); setOpen(false); }}
                >
                  {day}
                </button>
              );
            })}
          </div>
          <div className="n-cal-foot">
            <button type="button" className="n-btn" data-variant="ghost" data-size="xs" onClick={() => { onChange(todayIso); setOpen(false); }}>Today</button>
            <button type="button" className="n-btn" data-variant="ghost" data-size="xs" onClick={() => { onChange(''); setOpen(false); }}>Clear</button>
          </div>
        </div>
      ) : null}
    </div>
  );
}
