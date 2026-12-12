export type ComponentId =
  | 'button'
  | 'button-group'
  | 'input'
  | 'tag-input'
  | 'select'
  | 'toolbar'
  | 'tabs'
  | 'checkbox'
  | 'switch'
  | 'pagination'
  | 'breadcrumb'
  | 'date-picker'
  | 'command-palette'
  | 'highlight-text'
  | 'dialog'
  | 'tooltip'
  | 'dropdown'
  | 'badge'
  | 'popover'
  | 'collapsible'
  | 'stat-card'
  | 'table'
  | 'empty-state'
  | 'skeleton'
  | 'toast'
  | 'sidebar';

export type ComponentSpec = {
  id: ComponentId;
  index: string;
  name: string;
  summary: string;
  svelteCode: string;
  reactCode: string;
  cssCode: string;
};

export const COMPONENTS: ComponentSpec[] = [
  {
    id: 'button',
    index: '01',
    name: 'Button',
    summary: 'Machined hairline triggers with specular top edge, loading spinner, and five tonal variants.',
    svelteCode: `<Button variant="secondary">+ Create Entry</Button>
<Button variant="primary">+ Create Entry</Button>
<Button variant="secondary" loading>Saving…</Button>`,
    reactCode: `<Button variant="secondary">+ Create Entry</Button>
<Button variant="primary">+ Create Entry</Button>
<Button variant="secondary" loading>Saving…</Button>`,
    cssCode: `<button class="n-btn" data-variant="primary" data-size="md">+ Create Entry</button>`
  },
  {
    id: 'button-group',
    index: '02',
    name: 'Button Group',
    summary: 'Joined split actions and segmented triggers with collapsed hairline seams.',
    svelteCode: `<ButtonGroup>
  <Button variant="primary">Deploy</Button>
  <Button variant="primary" icon aria-label="More">▾</Button>
</ButtonGroup>`,
    reactCode: `<ButtonGroup>
  <Button variant="primary">Deploy</Button>
  <Button variant="primary" icon aria-label="More">▾</Button>
</ButtonGroup>`,
    cssCode: `<div class="n-btn-group">
  <button class="n-btn" data-variant="primary">Deploy</button>
  <button class="n-btn" data-variant="primary" data-icon="true">▾</button>
</div>`
  },
  {
    id: 'input',
    index: '03',
    name: 'Input',
    summary: 'Recessed text controls with luminous accent focus ring and tonal invalid state.',
    svelteCode: `<Input placeholder="Type something…" />
<Input value="Invalid!" error="Value out of range" />`,
    reactCode: `<Input placeholder="Type something…" />
<Input defaultValue="Invalid!" error="Value out of range" />`,
    cssCode: `<input class="n-input" placeholder="Type something…" />
<input class="n-input" data-invalid="true" value="Invalid!" />`
  },
  {
    id: 'tag-input',
    index: '04',
    name: 'Tag Input',
    summary: 'Keyboard-first token field for labels and filters. Press Enter or comma to commit.',
    svelteCode: `<TagInput bind:tags={labels} placeholder="Add a label…" />`,
    reactCode: `<TagInput tags={labels} onChange={setLabels} placeholder="Add a label…" />`,
    cssCode: `<div class="n-tag-input">
  <span class="n-tag">paris <button class="n-tag-rm">×</button></span>
  <input class="n-tag-entry" placeholder="Add a label…" />
</div>`
  },
  {
    id: 'select',
    index: '05',
    name: 'Select',
    summary: 'Elevated listbox trigger with optional status dots, monospace sublabels, and Escape dismissal.',
    svelteCode: `<Select bind:value={version} options={options} placeholder="Select version" />`,
    reactCode: `// Pair @noir-ui/css .n-select-trigger + .n-menu with Radix Select`,
    cssCode: `<button class="n-select-trigger" aria-expanded="false">Select version</button>`
  },
  {
    id: 'toolbar',
    index: '06',
    name: 'Toolbar',
    summary: 'Unified search and action bar with hairline dividers and crisp icon targets.',
    svelteCode: `<Toolbar bind:value={q} placeholder="Search…">
  {#snippet actions()}
    <button class="n-toolbar-btn" aria-label="Search">⌕</button>
    <button class="n-toolbar-btn" aria-label="New">+</button>
  {/snippet}
</Toolbar>`,
    reactCode: `<Toolbar value={q} onChange={setQ} actions={<button className="n-toolbar-btn">+</button>} />`,
    cssCode: `<div class="n-toolbar">
  <input class="n-toolbar-input" placeholder="Search…" />
  <button class="n-toolbar-btn">+</button>
</div>`
  },
  {
    id: 'tabs',
    index: '07',
    name: 'Tabs',
    summary: 'Hardware-accelerated sliding indicator supporting both machined pill and minimal underline styles.',
    svelteCode: `<Tabs bind:value={tab} variant="pill" items={[
  { value: 'overview', label: 'Overview' },
  { value: 'journal', label: 'Journal', count: 18 },
  { value: 'keys', label: 'Keys' }
]} />`,
    reactCode: `<Tabs value={tab} variant="pill" onChange={setTab} items={items} />`,
    cssCode: `<div class="n-tabs" data-variant="pill">
  <span class="n-tab-indicator"></span>
  <button class="n-tab" aria-selected="true">Overview</button>
</div>`
  },
  {
    id: 'checkbox',
    index: '08',
    name: 'Checkbox',
    summary: 'Machined 18px box with smooth animated checkmark stroke draw, indeterminate state, and sub-description.',
    svelteCode: `<Checkbox bind:checked={done} label="Verified before entry" description="Locked for point-in-time export." />`,
    reactCode: `<Checkbox checked={done} onChange={setDone} label="Verified before entry" />`,
    cssCode: `<button class="n-checkbox" role="checkbox" aria-checked="true">…</button>`
  },
  {
    id: 'switch',
    index: '09',
    name: 'Switch',
    summary: 'Tactile binary toggle with pill geometry and accent-colored active track.',
    svelteCode: `<Switch bind:checked={enabled} label="Live sync" />`,
    reactCode: `<Switch checked={enabled} onChange={setEnabled} label="Live sync" />`,
    cssCode: `<button class="n-switch" role="switch" aria-checked="true">
  <span class="n-switch-thumb"></span>
</button>`
  },
  {
    id: 'pagination',
    index: '10',
    name: 'Pagination',
    summary: 'Smart ellipsis page navigation with tabular monospace digits and keyboard-safe edge states.',
    svelteCode: `<Pagination bind:page={current} totalPages={18} />`,
    reactCode: `<Pagination page={current} totalPages={18} onChange={setCurrent} />`,
    cssCode: `<nav class="n-pagination">
  <button class="n-page-btn" aria-current="page">1</button>
  <button class="n-page-btn">2</button>
</nav>`
  },
  {
    id: 'breadcrumb',
    index: '11',
    name: 'Breadcrumb',
    summary: 'Quiet hierarchical trail supporting slash or chevron separators and interactive ancestors.',
    svelteCode: `<Breadcrumb items={[
  { label: 'Workspace', onClick: () => {} },
  { label: 'Library', onClick: () => {} },
  { label: 'Tokens' }
]} />`,
    reactCode: `<Breadcrumb items={items} separator="/" />`,
    cssCode: `<ol class="n-breadcrumb">
  <li class="n-crumb-item"><a class="n-crumb-link">Workspace</a></li>
  <li class="n-crumb-item"><span class="n-crumb-sep">/</span><span class="n-crumb-current">Tokens</span></li>
</ol>`
  },
  {
    id: 'date-picker',
    index: '12',
    name: 'Date Picker',
    summary: 'Floating calendar surface with month stepping, today ring, instant Today/Clear actions, and ISO output.',
    svelteCode: `<DatePicker bind:value={dateIso} placeholder="Pick a date" />`,
    reactCode: `<DatePicker value={dateIso} onChange={setDateIso} />`,
    cssCode: `<div class="n-datepicker-wrap">
  <button class="n-datepicker-trigger">Dec 13, 2026</button>
</div>`
  },
  {
    id: 'command-palette',
    index: '13',
    name: 'Command Palette',
    summary: 'Keyboard-driven launcher (⌘K) with grouped actions, Arrow navigation, and live highlighted matches.',
    svelteCode: `<CommandPalette bind:open={cmdOpen} items={commands} />`,
    reactCode: `// Mount .n-cmd inside .n-dialog-backdrop with HighlightText matches`,
    cssCode: `<div class="n-cmd">
  <div class="n-cmd-head"><input class="n-cmd-input" placeholder="Search…" /></div>
</div>`
  },
  {
    id: 'highlight-text',
    index: '14',
    name: 'Highlight Text',
    summary: 'Single or multi-keyword inline highlighter with semantic tones, soft marks, and custom highlight styling.',
    svelteCode: `<HighlightText
  text="Quiet primitives with multi-keyword matching and customizable themes."
  keywords={['primitives', 'customizable']}
  tone="info"
/>`,
    reactCode: `<HighlightText
  text="Quiet primitives with multi-keyword matching and customizable themes."
  keywords={['primitives', 'customizable']}
  tone="info"
/>`,
    cssCode: `<mark class="n-hl" data-tone="info">primitives</mark>`
  },
  {
    id: 'dialog',
    index: '15',
    name: 'Dialog',
    summary: 'Backdrop-blurred floating surface reserved strictly for high-focus decisions.',
    svelteCode: `<Dialog bind:open={open} title="Confirm Action">
  <p>Archived items remain recoverable anytime.</p>
  {#snippet footer()}
    <Button variant="ghost" onclick={() => (open = false)}>Cancel</Button>
    <Button variant="primary">Confirm</Button>
  {/snippet}
</Dialog>`,
    reactCode: `<Dialog open={open} onClose={() => setOpen(false)} title="Confirm Action" />`,
    cssCode: `<div class="n-dialog-backdrop"><div class="n-dialog">…</div></div>`
  },
  {
    id: 'tooltip',
    index: '16',
    name: 'Tooltip',
    summary: 'Whisper-quiet floating hint triggered on pointer hover or keyboard focus.',
    svelteCode: `<Tooltip text="Command Palette · ⌘K">
  <Button variant="secondary">Hover me</Button>
</Tooltip>`,
    reactCode: `<Tooltip text="Command Palette · ⌘K"><Button variant="secondary">Hover me</Button></Tooltip>`,
    cssCode: `<span class="n-tooltip-wrap">
  <button class="n-btn" data-variant="secondary">Hover me</button>
  <span class="n-tooltip">Hint</span>
</span>`
  },
  {
    id: 'dropdown',
    index: '17',
    name: 'Dropdown',
    summary: 'Contextual menu with keyboard shortcut badges, hairline separators, and danger actions.',
    svelteCode: `<Dropdown items={menuItems}>
  {#snippet trigger()}<Button variant="secondary">Actions ▾</Button>{/snippet}
</Dropdown>`,
    reactCode: `// Style Radix DropdownMenu.Content with .n-menu + .n-menu-item`,
    cssCode: `<div class="n-menu"><button class="n-menu-item">Duplicate</button></div>`
  },
  {
    id: 'badge',
    index: '18',
    name: 'Badge',
    summary: 'Monospace status pills with restrained semantic tints and optional live indicator dots.',
    svelteCode: `<Badge tone="accent" dot>Live</Badge>
<Badge tone="success">Verified</Badge>
<Badge tone="danger">Halted</Badge>`,
    reactCode: `<Badge tone="accent" dot>Live</Badge>`,
    cssCode: `<span class="n-badge" data-tone="accent">Live</span>`
  },
  {
    id: 'popover',
    index: '19',
    name: 'Popover',
    summary: 'Anchored floating panel for inline inspectors, share controls, and quick filters.',
    svelteCode: `<Popover bind:open={open}>
  {#snippet trigger()}<Button variant="secondary">Inspect</Button>{/snippet}
  <div>Popover content</div>
</Popover>`,
    reactCode: `// Style Radix Popover.Content with .n-popover`,
    cssCode: `<div class="n-popover">Inline floating surface</div>`
  },
  {
    id: 'collapsible',
    index: '20',
    name: 'Collapsible',
    summary: 'Quiet disclosure section for sidebar trees, inspector properties, and nested groups.',
    svelteCode: `<Collapsible bind:open={open} label="Sections" count={3}>
  <div>Item one</div>
</Collapsible>`,
    reactCode: `// Use .n-collapsible-trigger + .n-collapsible-body`,
    cssCode: `<button class="n-collapsible-trigger" aria-expanded="true">Sections</button>`
  },
  {
    id: 'stat-card',
    index: '21',
    name: 'Stat Card',
    summary: 'Tabular-numeral KPI display engineered for dense dashboards and telemetry.',
    svelteCode: `<StatCard label="Net Realized" value="+$14,820" delta="+12.4% MTD" tone="success" />`,
    reactCode: `<StatCard label="Net Realized" value="+$14,820" delta="+12.4% MTD" tone="success" />`,
    cssCode: `<div class="n-card n-stat">
  <span class="n-stat-label">Net Realized</span>
  <span class="n-stat-value" data-tone="success">+$14,820</span>
</div>`
  },
  {
    id: 'table',
    index: '22',
    name: 'Table',
    summary: 'Horizontally scrollable data surface with uppercase mono headers and tabular alignment.',
    svelteCode: `<div class="n-table-wrap"><table class="n-table">…</table></div>`,
    reactCode: `<div className="n-table-wrap"><table className="n-table">…</table></div>`,
    cssCode: `<div class="n-table-wrap"><table class="n-table">…</table></div>`
  },
  {
    id: 'empty-state',
    index: '23',
    name: 'Empty State',
    summary: 'Honest placeholder surface for empty folders, zero-match filters, and fresh workspaces.',
    svelteCode: `<EmptyState title="Archive is quiet" description="Stored items appear here." />`,
    reactCode: `<EmptyState title="Archive is quiet" description="Stored items appear here." />`,
    cssCode: `<div class="n-empty"><h3 class="n-empty-title">Archive is quiet</h3></div>`
  },
  {
    id: 'skeleton',
    index: '24',
    name: 'Skeleton',
    summary: 'Subtle horizontal shimmer placeholder calibrated for dark and light surfaces.',
    svelteCode: `<Skeleton width="72%" height="12px" />`,
    reactCode: `<Skeleton width="72%" height="12px" />`,
    cssCode: `<span class="n-skeleton" style="width:72%;height:12px"></span>`
  },
  {
    id: 'toast',
    index: '25',
    name: 'Toast',
    summary: 'Non-blocking ephemeral confirmation anchored to the bottom-right corner.',
    svelteCode: `noirToasts.show('Changes persisted', 'success');`,
    reactCode: `<div className="n-toast" data-tone="success">Changes persisted</div>`,
    cssCode: `<div class="n-toast" data-tone="success">Changes persisted</div>`
  },
  {
    id: 'sidebar',
    index: '26',
    name: 'Sidebar',
    summary: 'Collapsible workspace rail with section headers, status dots, counters, and pinned header/footer slots.',
    svelteCode: `<Sidebar bind:open={sidebarOpen} activeId="dashboard" sections={[
  {
    label: 'Workspace',
    items: [
      { id: 'dashboard', label: 'Dashboard' },
      { id: 'journal', label: 'Journal', badge: 24 }
    ]
  }
]} />`,
    reactCode: `<Sidebar open={open} activeId="dashboard" sections={sections} />`,
    cssCode: `<aside class="n-sidebar" data-open="true">
  <div class="n-sidebar-inner">…</div>
</aside>`
  }
];
