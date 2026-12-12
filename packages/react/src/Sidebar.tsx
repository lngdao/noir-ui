import type { CSSProperties, ReactNode } from 'react';

export type SidebarNavItem = {
  id: string;
  label: string;
  href?: string;
  badge?: string | number;
  dotColor?: string;
  onClick?: () => void;
};

export type SidebarSection = {
  label?: string;
  items: SidebarNavItem[];
};

export type SidebarProps = {
  open?: boolean;
  width?: string;
  activeId?: string;
  sections?: SidebarSection[];
  header?: ReactNode;
  footer?: ReactNode;
  children?: ReactNode;
  className?: string;
};

export function Sidebar({
  open = true,
  width = '244px',
  activeId = '',
  sections = [],
  header,
  footer,
  children,
  className = ''
}: SidebarProps) {
  return (
    <aside
      className={`n-sidebar ${className}`.trim()}
      style={{ '--noir-sidebar-w': width } as CSSProperties}
      data-open={open}
      aria-hidden={!open}
    >
      <div className="n-sidebar-inner">
        {header ? <div className="n-sidebar-head">{header}</div> : null}

        <div className="n-sidebar-body">
          {sections.map((sec, idx) => (
            <div key={sec.label ?? idx} className="n-sidebar-section">
              {sec.label ? <div className="n-sidebar-section-label">{sec.label}</div> : null}
              {sec.items.map(item => {
                const isActive = item.id === activeId;
                const inner = (
                  <>
                    {item.dotColor ? <span className="n-dot" style={{ background: item.dotColor }} /> : null}
                    <span className="n-sidebar-item-label">{item.label}</span>
                    {item.badge !== undefined ? <span className="n-sidebar-item-meta">{item.badge}</span> : null}
                  </>
                );
                return item.href ? (
                  <a
                    key={item.id}
                    className="n-sidebar-item"
                    href={item.href}
                    data-active={isActive || undefined}
                    aria-current={isActive ? 'page' : undefined}
                  >
                    {inner}
                  </a>
                ) : (
                  <button
                    key={item.id}
                    type="button"
                    className="n-sidebar-item"
                    data-active={isActive || undefined}
                    aria-current={isActive ? 'page' : undefined}
                    onClick={item.onClick}
                  >
                    {inner}
                  </button>
                );
              })}
            </div>
          ))}
          {children}
        </div>

        {footer ? <div className="n-sidebar-foot">{footer}</div> : null}
      </div>
    </aside>
  );
}
