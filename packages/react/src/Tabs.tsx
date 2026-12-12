import { useEffect, useLayoutEffect, useRef, useState } from 'react';

export type TabItem = {
  value: string;
  label: string;
  count?: number;
};

export type TabsProps = {
  value: string;
  items: TabItem[];
  variant?: 'pill' | 'underline';
  onChange: (value: string) => void;
  className?: string;
};

export function Tabs({ value, items, variant = 'pill', onChange, className = '' }: TabsProps) {
  const listRef = useRef<HTMLDivElement | null>(null);
  const [ind, setInd] = useState({ left: 0, width: 0, ready: false });

  const sync = () => {
    const el = listRef.current;
    if (!el) return;
    const active = el.querySelector<HTMLButtonElement>('[role="tab"][aria-selected="true"]');
    if (!active) return;
    setInd({ left: active.offsetLeft, width: active.offsetWidth, ready: true });
  };

  useLayoutEffect(sync, [value, items.length, variant]);

  useEffect(() => {
    const el = listRef.current;
    if (!el || typeof ResizeObserver === 'undefined') return;
    const ro = new ResizeObserver(sync);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <div ref={listRef} className={`n-tabs ${className}`.trim()} data-variant={variant} role="tablist">
      {ind.width > 0 ? (
        <span
          className="n-tab-indicator"
          aria-hidden="true"
          style={{ width: ind.width, transform: `translateX(${ind.left}px)`, opacity: ind.ready ? 1 : 0 }}
        />
      ) : null}
      {items.map(item => (
        <button
          key={item.value}
          type="button"
          className="n-tab"
          role="tab"
          aria-selected={value === item.value}
          onClick={() => onChange(item.value)}
        >
          <span>{item.label}</span>
          {typeof item.count === 'number' ? <span className="n-menu-sub">{item.count}</span> : null}
        </button>
      ))}
    </div>
  );
}
