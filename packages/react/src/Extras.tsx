import { useRef, useState, type KeyboardEvent, type ReactNode } from 'react';

export type TagInputProps = {
  tags: string[];
  onChange: (next: string[]) => void;
  placeholder?: string;
  label?: string;
  className?: string;
};

export function TagInput({ tags, onChange, placeholder = 'Add a label…', label, className = '' }: TagInputProps) {
  const [draft, setDraft] = useState('');
  const inputRef = useRef<HTMLInputElement | null>(null);

  const add = (raw: string) => {
    const clean = raw.trim();
    if (!clean || tags.includes(clean)) {
      setDraft('');
      return;
    }
    onChange([...tags, clean]);
    setDraft('');
  };

  const remove = (tag: string) => onChange(tags.filter(t => t !== tag));

  const onKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' || e.key === ',') {
      e.preventDefault();
      add(draft);
    } else if (e.key === 'Backspace' && draft === '' && tags.length > 0) {
      remove(tags[tags.length - 1]);
    }
  };

  return (
    <div className={`n-field ${className}`.trim()}>
      {label ? <span className="n-label">{label}</span> : null}
      <div className="n-tag-input" onClick={() => inputRef.current?.focus()}>
        {tags.map(tag => (
          <span key={tag} className="n-tag">
            <span>{tag}</span>
            <button
              type="button"
              className="n-tag-rm"
              aria-label={`Remove ${tag}`}
              onClick={e => {
                e.stopPropagation();
                remove(tag);
              }}
            >
              ×
            </button>
          </span>
        ))}
        <input
          ref={inputRef}
          className="n-tag-entry"
          value={draft}
          onChange={e => setDraft(e.target.value)}
          onKeyDown={onKeyDown}
          placeholder={placeholder}
        />
      </div>
    </div>
  );
}

export function Tooltip({ text, children, className = '' }: { text: string; children?: ReactNode; className?: string }) {
  return (
    <span className={`n-tooltip-wrap ${className}`.trim()}>
      {children}
      <span className="n-tooltip" data-static="true" role="tooltip">{text}</span>
    </span>
  );
}

export function Toolbar({
  value,
  onChange,
  placeholder = 'Search…',
  actions,
  className = ''
}: {
  value: string;
  onChange: (next: string) => void;
  placeholder?: string;
  actions?: ReactNode;
  className?: string;
}) {
  return (
    <div className={`n-toolbar ${className}`.trim()} role="toolbar">
      <input
        className="n-toolbar-input"
        value={value}
        onChange={e => onChange(e.target.value)}
        placeholder={placeholder}
      />
      {actions}
    </div>
  );
}
