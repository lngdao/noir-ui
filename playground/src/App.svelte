<script lang="ts">
  import {
    Badge,
    Breadcrumb,
    Button,
    ButtonGroup,
    Card,
    Checkbox,
    Collapsible,
    CommandPalette,
    DatePicker,
    Dialog,
    Dropdown,
    EmptyState,
    HighlightText,
    Input,
    Kbd,
    Pagination,
    Popover,
    Select,
    Sidebar,
    Skeleton,
    StatCard,
    Switch,
    Tabs,
    TagInput,
    ToastHost,
    Toolbar,
    Tooltip,
    noirToasts,
    type CommandItem
  } from '@noir-ui/svelte';
  import { COMPONENTS, type ComponentId } from './catalog';

  type CityThemeId = 'paris' | 'kyoto' | 'zurich' | 'tokyo' | 'vienna' | 'oslo';
  type RadiusId = 'soft' | 'refined' | 'sharp';
  type DensityId = 'comfortable' | 'compact';
  type RouteView =
    | { kind: 'gallery' }
    | { kind: 'tokens' }
    | { kind: 'theming' }
    | { kind: 'install' }
    | { kind: 'component'; id: ComponentId };

  const CITY_PRESETS: Array<{
    id: CityThemeId;
    name: string;
    mood: string;
    swatch: string;
    radius: RadiusId;
    density: DensityId;
  }> = [
    { id: 'paris', name: 'Paris', mood: 'Velvet Midnight', swatch: '#f2f2ef', radius: 'refined', density: 'comfortable' },
    { id: 'kyoto', name: 'Kyoto', mood: 'Warm Cedar', swatch: '#c5ef53', radius: 'soft', density: 'comfortable' },
    { id: 'zurich', name: 'Zurich', mood: 'Swiss Carbon', swatch: '#3fe268', radius: 'refined', density: 'compact' },
    { id: 'tokyo', name: 'Tokyo', mood: 'Midnight Rain', swatch: '#56c2ff', radius: 'refined', density: 'comfortable' },
    { id: 'vienna', name: 'Vienna', mood: 'Espresso & Brass', swatch: '#e5b55c', radius: 'refined', density: 'comfortable' },
    { id: 'oslo', name: 'Oslo', mood: 'Nordic Daylight', swatch: '#141412', radius: 'refined', density: 'comfortable' }
  ];

  let theme = $state<CityThemeId>('paris');
  let radius = $state<RadiusId>('refined');
  let density = $state<DensityId>('comfortable');
  let customAccent = $state('');
  let view = $state<RouteView>({ kind: 'gallery' });
  let sidebarOpen = $state(true);
  let componentsOpen = $state(true);
  let studioDrawerOpen = $state(false);
  let cmdOpen = $state(false);
  let codeLang = $state<'svelte' | 'react' | 'css'>('svelte');

  // Interactive specimen states
  let demoInput = $state('');
  let demoTags = $state(['paris', 'editorial']);
  let demoSelect = $state('');
  let demoToolbar = $state('');
  let demoSwitch = $state(true);
  let demoCheck = $state(true);
  let demoCheckB = $state(false);
  let demoTab = $state('overview');
  let demoUnderlineTab = $state('spec');
  let demoPage = $state(4);
  let demoDate = $state('2026-12-13');
  let demoDialogOpen = $state(false);
  let demoPopoverOpen = $state(false);
  let demoCollOpen = $state(true);
  let demoSidebarOpen = $state(true);
  let demoSidebarNav = $state('overview');

  const sortedComponents = [...COMPONENTS].sort((a, b) => a.name.localeCompare(b.name));

  const activeSpec = $derived.by(() => {
    const current = view;
    if (current.kind !== 'component') return null;
    return COMPONENTS.find(c => c.id === current.id) ?? COMPONENTS[0];
  });

  const commandItems = $derived<CommandItem[]>([
    ...COMPONENTS.map(c => ({
      id: `comp-${c.id}`,
      label: c.name,
      group: 'Components',
      shortcut: c.index,
      keywords: c.summary,
      onSelect: () => {
        view = { kind: 'component', id: c.id };
      }
    })),
    ...CITY_PRESETS.map(p => ({
      id: `theme-${p.id}`,
      label: `Theme: ${p.name} — ${p.mood}`,
      group: 'City Presets',
      keywords: `preset color theme ${p.name} ${p.mood}`,
      onSelect: () => applyCityPreset(p.id)
    })),
    {
      id: 'nav-gallery',
      label: 'Go to Gallery Home',
      group: 'Navigation',
      onSelect: () => { view = { kind: 'gallery' }; }
    },
    {
      id: 'nav-theming',
      label: 'Open Theme Composer',
      group: 'Navigation',
      onSelect: () => { view = { kind: 'theming' }; }
    }
  ]);

  function hexLuminance(hex: string): number {
    const m = /^#?([0-9a-f]{6})$/i.exec(hex.trim());
    if (!m) return 0.5;
    const n = parseInt(m[1], 16);
    return (0.2126 * ((n >> 16) & 255) + 0.7152 * ((n >> 8) & 255) + 0.0722 * (n & 255)) / 255;
  }

  function hexToRgb(hex: string): string {
    const m = /^#?([0-9a-f]{6})$/i.exec(hex.trim());
    if (!m) return '242, 242, 239';
    const n = parseInt(m[1], 16);
    return `${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255}`;
  }

  const customStyle = $derived.by(() => {
    if (!customAccent) return '';
    const rgb = hexToRgb(customAccent);
    const fg = hexLuminance(customAccent) > 0.52 ? '#08080a' : '#f8fafc';
    return `--noir-accent: ${customAccent}; --noir-accent-fg: ${fg}; --noir-accent-soft: rgba(${rgb}, 0.13); --noir-accent-border: rgba(${rgb}, 0.36);`;
  });

  function applyCityPreset(id: CityThemeId) {
    const found = CITY_PRESETS.find(p => p.id === id);
    if (!found) return;
    customAccent = '';
    theme = found.id;
    radius = found.radius;
    density = found.density;
  }

  function generatedCssSnippet() {
    const lines = [
      `/* noir-ui custom theme override */`,
      `/* HTML attributes: data-noir-theme="${theme}" data-noir-radius="${radius}" data-noir-density="${density}" */`
    ];
    if (customAccent) {
      const rgb = hexToRgb(customAccent);
      const fg = hexLuminance(customAccent) > 0.52 ? '#08080a' : '#f8fafc';
      lines.push(
        `[data-noir-theme='custom'] {`,
        `  --noir-accent: ${customAccent};`,
        `  --noir-accent-fg: ${fg};`,
        `  --noir-accent-soft: rgba(${rgb}, 0.13);`,
        `  --noir-accent-border: rgba(${rgb}, 0.36);`,
        `}`
      );
    }
    return lines.join('\n');
  }

  async function copyText(text: string, label = 'Copied to clipboard') {
    try {
      await navigator.clipboard.writeText(text);
      noirToasts.show(label, 'success');
    } catch {
      noirToasts.show('Clipboard unavailable', 'danger');
    }
  }

  function onWindowKey(e: KeyboardEvent) {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      cmdOpen = !cmdOpen;
    } else if (e.key === 'Escape' && studioDrawerOpen) {
      studioDrawerOpen = false;
    }
  }

  $effect(() => {
    document.documentElement.setAttribute('data-noir-theme', theme);
    document.documentElement.setAttribute('data-noir-radius', radius);
    document.documentElement.setAttribute('data-noir-density', density);
  });

  const accentSwatches = ['#f2f2ef', '#c5ef53', '#3fe268', '#56c2ff', '#e5b55c', '#c084fc', '#fb7185'];

  const tokenList = [
    { name: '--noir-bg-canvas', role: 'Deep exhibition canvas' },
    { name: '--noir-bg-sidebar', role: 'Architectural rail' },
    { name: '--noir-bg-surface', role: 'Base panel surface' },
    { name: '--noir-bg-elevated', role: 'Raised controls & floating layers' },
    { name: '--noir-border-subtle', role: '1px grid hairlines' },
    { name: '--noir-border', role: 'Interactive control edge' },
    { name: '--noir-text', role: 'Primary ink' },
    { name: '--noir-text-muted', role: 'Metadata & quiet labels' },
    { name: '--noir-accent', role: 'Signature signal color' },
    { name: '--noir-danger', role: 'Destructive & invalid state' }
  ];
</script>

<svelte:window onkeydown={onWindowKey} />

<div
  class="noir-app"
  data-noir-theme={theme}
  data-noir-radius={radius}
  data-noir-density={density}
  style={customStyle}
>
  <div class="noir-grain" aria-hidden="true"></div>

  <!-- Razor-thin 46px Architectural Top Header -->
  <header class="noir-topbar">
    <div class="tb-left">
      <button
        type="button"
        class="tb-icon-btn mobile-only"
        aria-label="Toggle navigation"
        onclick={() => (sidebarOpen = !sidebarOpen)}
      >
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
          <line x1="4" y1="7" x2="20" y2="7" /><line x1="4" y1="12" x2="20" y2="12" /><line x1="4" y1="17" x2="20" y2="17" />
        </svg>
      </button>

      <button type="button" class="brand-lockup" onclick={() => (view = { kind: 'gallery' })}>
        <span class="brand-word">noir</span>
        <span class="brand-ui">UI</span>
      </button>
    </div>

    <div class="tb-right">
      <span class="tb-pkg">@noir-ui/svelte · react <span class="tb-ver">v0.1.0</span></span>

      <button
        type="button"
        class="tb-pill"
        class:active={studioDrawerOpen}
        onclick={() => (studioDrawerOpen = !studioDrawerOpen)}
      >
        <span class="n-dot" style="background: var(--noir-accent);"></span>
        <span>Theme Studio</span>
      </button>

      <button
        type="button"
        class="tb-icon-btn"
        title="Toggle Oslo light / Paris noir"
        aria-label="Toggle light or dark"
        onclick={() => (theme = theme === 'oslo' ? 'paris' : 'oslo')}
      >
        {#if theme === 'oslo'}
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
            <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
          </svg>
        {:else}
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
            <circle cx="12" cy="12" r="4" /><path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32l1.41 1.41M2 12h2m16 0h2M4.93 19.07l1.41-1.41m11.32-11.32l1.41-1.41" />
          </svg>
        {/if}
      </button>
    </div>
  </header>

  <div class="noir-body">
    <!-- Left Architectural Sidebar -->
    <aside class="noir-sidebar" class:closed={!sidebarOpen}>
      <div class="sb-search-wrap">
        <button type="button" class="sb-search" onclick={() => (cmdOpen = true)}>
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <circle cx="11" cy="11" r="7" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
          <span>Search…</span>
          <Kbd keys="⌘K" />
        </button>
      </div>

      <nav class="sb-nav" aria-label="Documentation">
        <button type="button" class="sb-link" class:active={view.kind === 'gallery'} onclick={() => (view = { kind: 'gallery' })}>
          Home
        </button>
        <button type="button" class="sb-link" class:active={view.kind === 'install'} onclick={() => (view = { kind: 'install' })}>
          Installation
        </button>
        <button type="button" class="sb-link" class:active={view.kind === 'tokens'} onclick={() => (view = { kind: 'tokens' })}>
          Tokens &amp; Light
        </button>
        <button type="button" class="sb-link" class:active={view.kind === 'theming'} onclick={() => (view = { kind: 'theming' })}>
          Theming
        </button>
      </nav>

      <div class="sb-divider"></div>

      <div class="sb-comp-head">
        <button type="button" class="sb-comp-toggle" onclick={() => (componentsOpen = !componentsOpen)}>
          <span>Components</span>
          <svg
            width="12"
            height="12"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            style="transform: rotate({componentsOpen ? 0 : -90}deg); transition: transform 140ms var(--noir-ease);"
          >
            <polyline points="6 9 12 15 18 9" />
          </svg>
        </button>
      </div>

      <div class="n-collapsible-panel" data-open={componentsOpen || undefined} inert={!componentsOpen}>
        <div class="n-collapsible-inner">
          <nav class="sb-comp-list" aria-label="Components">
            {#each sortedComponents as comp (comp.id)}
              <button
                type="button"
                class="sb-link"
                class:active={view.kind === 'component' && view.id === comp.id}
                onclick={() => (view = { kind: 'component', id: comp.id })}
              >
                <span>{comp.name}</span>
                <span class="sb-idx">{comp.index}</span>
              </button>
            {/each}
          </nav>
        </div>
      </div>
    </aside>

    <!-- Main Exhibition Canvas -->
    <main class="noir-canvas">
      {#if view.kind === 'gallery'}
        <section class="exhibition-hero">
          <div class="hero-glow" aria-hidden="true"></div>
          <div class="hero-left">
            <div class="hero-eyebrow">EXHIBITION 01 · FRAMEWORK-AGNOSTIC SYSTEM</div>
            <h1 class="hero-title">
              Quiet primitives, <em>carved in shadow.</em>
            </h1>
            <p class="hero-desc">
              One honed visual grammar across Svelte 5, React 19, and pure CSS — engineered so every product keeps its own art direction.
            </p>
          </div>

          <div class="hero-right">
            <div class="hero-meta-lbl">Noir City Presets</div>
            <div class="preset-strip">
              {#each CITY_PRESETS as p (p.id)}
                <button
                  type="button"
                  class="preset-chip"
                  class:active={theme === p.id && !customAccent}
                  title="{p.name} — {p.mood}"
                  onclick={() => applyCityPreset(p.id)}
                >
                  <span class="swatch-mini" style="background: {p.swatch};"></span>
                  {p.name}
                </button>
              {/each}
            </div>
            <div class="hero-stats">
              <span>{COMPONENTS.length} primitives</span>
              <span>·</span>
              <span>6 city presets</span>
              <span>·</span>
              <span>Svelte 5 &amp; React 19</span>
            </div>
          </div>
        </section>

        <!-- 4-Column Architectural Hairline Specimen Grid -->
        <section class="specimen-grid" aria-label="Component Specimens">
          <!-- 01 Button -->
          <article class="cell">
            <header class="cell-head">
              <button type="button" class="cell-title" onclick={() => (view = { kind: 'component', id: 'button' })}>Button</button>
              <button type="button" class="cell-inspect" onclick={() => (view = { kind: 'component', id: 'button' })}>01 ↗</button>
            </header>
            <div class="cell-stage">
              <div class="stack-center" style="width: 156px;">
                <Button variant="secondary" block onclick={() => noirToasts.show('Created new entry')}>+ Create Entry</Button>
                <Button variant="primary" block onclick={() => noirToasts.show('Primary action executed', 'success')}>+ Create Entry</Button>
                <Button variant="secondary" block loading>Create Entry</Button>
              </div>
            </div>
          </article>

          <!-- 02 Button Group -->
          <article class="cell">
            <header class="cell-head">
              <button type="button" class="cell-title" onclick={() => (view = { kind: 'component', id: 'button-group' })}>Button Group</button>
              <button type="button" class="cell-inspect" onclick={() => (view = { kind: 'component', id: 'button-group' })}>02 ↗</button>
            </header>
            <div class="cell-stage">
              <ButtonGroup>
                <Button variant="primary" onclick={() => noirToasts.show('Deployment queued', 'success')}>Deploy</Button>
                <Button variant="primary" icon aria-label="Deploy options" onclick={() => noirToasts.show('Target: Production')}>
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><polyline points="6 9 12 15 18 9" /></svg>
                </Button>
              </ButtonGroup>
            </div>
          </article>

          <!-- 03 Input -->
          <article class="cell">
            <header class="cell-head">
              <button type="button" class="cell-title" onclick={() => (view = { kind: 'component', id: 'input' })}>Input</button>
              <button type="button" class="cell-inspect" onclick={() => (view = { kind: 'component', id: 'input' })}>03 ↗</button>
            </header>
            <div class="cell-stage">
              <div class="stack-center" style="width: 220px;">
                <Input bind:value={demoInput} placeholder="Type something…" />
                <Input value="Invalid!" error="" class="specimen-invalid" />
              </div>
            </div>
          </article>

          <!-- 04 Tag Input -->
          <article class="cell">
            <header class="cell-head">
              <button type="button" class="cell-title" onclick={() => (view = { kind: 'component', id: 'tag-input' })}>Tag Input</button>
              <button type="button" class="cell-inspect" onclick={() => (view = { kind: 'component', id: 'tag-input' })}>04 ↗</button>
            </header>
            <div class="cell-stage">
              <div style="width: 248px;">
                <TagInput bind:tags={demoTags} placeholder="Add a label…" />
              </div>
            </div>
          </article>

          <!-- 05 Select -->
          <article class="cell">
            <header class="cell-head">
              <button type="button" class="cell-title" onclick={() => (view = { kind: 'component', id: 'select' })}>Select</button>
              <button type="button" class="cell-inspect" onclick={() => (view = { kind: 'component', id: 'select' })}>05 ↗</button>
            </header>
            <div class="cell-stage">
              <div style="width: 210px;">
                <Select
                  bind:value={demoSelect}
                  placeholder="Select version"
                  options={[
                    { value: 'v2.4', label: 'Release v2.4', sublabel: 'LIVE', color: 'var(--noir-success)' },
                    { value: 'v2.3', label: 'Release v2.3', sublabel: 'PREV' },
                    { value: 'canary', label: 'Canary Build', sublabel: 'DEV', color: 'var(--noir-warn)' }
                  ]}
                />
              </div>
            </div>
          </article>

          <!-- 06 Toolbar -->
          <article class="cell">
            <header class="cell-head">
              <button type="button" class="cell-title" onclick={() => (view = { kind: 'component', id: 'toolbar' })}>Toolbar</button>
              <button type="button" class="cell-inspect" onclick={() => (view = { kind: 'component', id: 'toolbar' })}>06 ↗</button>
            </header>
            <div class="cell-stage">
              <Toolbar bind:value={demoToolbar} placeholder="Search…" onSearch={(q) => noirToasts.show(`Filtered: ${q || 'all'}`)}>
                {#snippet actions()}
                  <button type="button" class="n-toolbar-btn" aria-label="Search" onclick={() => noirToasts.show('Searching…')}>
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="7" /><line x1="21" y1="21" x2="16.65" y2="16.65" /></svg>
                  </button>
                  <button type="button" class="n-toolbar-btn" aria-label="Add" onclick={() => noirToasts.show('New item', 'success')}>
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" /></svg>
                  </button>
                {/snippet}
              </Toolbar>
            </div>
          </article>

          <!-- 07 Tabs (animated sliding indicator) -->
          <article class="cell">
            <header class="cell-head">
              <button type="button" class="cell-title" onclick={() => (view = { kind: 'component', id: 'tabs' })}>Tabs</button>
              <button type="button" class="cell-inspect" onclick={() => (view = { kind: 'component', id: 'tabs' })}>07 ↗</button>
            </header>
            <div class="cell-stage">
              <div class="stack-center" style="align-items: center; gap: 14px;">
                <Tabs
                  bind:value={demoTab}
                  items={[
                    { value: 'overview', label: 'Overview' },
                    { value: 'journal', label: 'Journal', count: 18 },
                    { value: 'keys', label: 'Keys' }
                  ]}
                />
                <Tabs
                  bind:value={demoUnderlineTab}
                  variant="underline"
                  items={[
                    { value: 'spec', label: 'Spec' },
                    { value: 'tokens', label: 'Tokens' },
                    { value: 'code', label: 'Code' }
                  ]}
                />
              </div>
            </div>
          </article>

          <!-- 08 Checkbox (redesigned with animated SVG stroke) -->
          <article class="cell">
            <header class="cell-head">
              <button type="button" class="cell-title" onclick={() => (view = { kind: 'component', id: 'checkbox' })}>Checkbox</button>
              <button type="button" class="cell-inspect" onclick={() => (view = { kind: 'component', id: 'checkbox' })}>08 ↗</button>
            </header>
            <div class="cell-stage">
              <div class="stack-center" style="gap: 12px;">
                <Checkbox bind:checked={demoCheck} label="Point-in-time verified" description="Exclude post-trade edits." />
                <Checkbox bind:checked={demoCheckB} label="Lock revision" />
              </div>
            </div>
          </article>

          <!-- 09 Switch -->
          <article class="cell">
            <header class="cell-head">
              <button type="button" class="cell-title" onclick={() => (view = { kind: 'component', id: 'switch' })}>Switch</button>
              <button type="button" class="cell-inspect" onclick={() => (view = { kind: 'component', id: 'switch' })}>09 ↗</button>
            </header>
            <div class="cell-stage">
              <Switch bind:checked={demoSwitch} label={demoSwitch ? 'Live sync enabled' : 'Sync paused'} />
            </div>
          </article>

          <!-- 10 Pagination -->
          <article class="cell">
            <header class="cell-head">
              <button type="button" class="cell-title" onclick={() => (view = { kind: 'component', id: 'pagination' })}>Pagination</button>
              <button type="button" class="cell-inspect" onclick={() => (view = { kind: 'component', id: 'pagination' })}>10 ↗</button>
            </header>
            <div class="cell-stage">
              <Pagination bind:page={demoPage} totalPages={12} />
            </div>
          </article>

          <!-- 11 Breadcrumb -->
          <article class="cell">
            <header class="cell-head">
              <button type="button" class="cell-title" onclick={() => (view = { kind: 'component', id: 'breadcrumb' })}>Breadcrumb</button>
              <button type="button" class="cell-inspect" onclick={() => (view = { kind: 'component', id: 'breadcrumb' })}>11 ↗</button>
            </header>
            <div class="cell-stage">
              <Breadcrumb
                items={[
                  { label: 'Workspace', onClick: () => noirToasts.show('Workspace') },
                  { label: 'Archive', onClick: () => noirToasts.show('Archive') },
                  { label: 'Q4 Ledger' }
                ]}
              />
            </div>
          </article>

          <!-- 12 Date Picker -->
          <article class="cell">
            <header class="cell-head">
              <button type="button" class="cell-title" onclick={() => (view = { kind: 'component', id: 'date-picker' })}>Date Picker</button>
              <button type="button" class="cell-inspect" onclick={() => (view = { kind: 'component', id: 'date-picker' })}>12 ↗</button>
            </header>
            <div class="cell-stage">
              <DatePicker bind:value={demoDate} />
            </div>
          </article>

          <!-- 13 Command Palette -->
          <article class="cell">
            <header class="cell-head">
              <button type="button" class="cell-title" onclick={() => (view = { kind: 'component', id: 'command-palette' })}>Command Palette</button>
              <button type="button" class="cell-inspect" onclick={() => (view = { kind: 'component', id: 'command-palette' })}>13 ↗</button>
            </header>
            <div class="cell-stage">
              <Button variant="secondary" onclick={() => (cmdOpen = true)}>
                <span>Open Palette</span>
                <Kbd keys="⌘K" />
              </Button>
            </div>
          </article>

          <!-- 14 Highlight Text -->
          <article class="cell">
            <header class="cell-head">
              <button type="button" class="cell-title" onclick={() => (view = { kind: 'component', id: 'highlight-text' })}>Highlight Text</button>
              <button type="button" class="cell-inspect" onclick={() => (view = { kind: 'component', id: 'highlight-text' })}>14 ↗</button>
            </header>
            <div class="cell-stage">
              <div style="max-width: 244px; font-size: 13px; line-height: 1.65; color: var(--noir-text-secondary);">
                <HighlightText
                  text="Lightweight primitives with custom themes, dark mode, and multi-keyword matching."
                  keywords={['custom themes', 'dark mode', 'matching']}
                  tone="info"
                />
              </div>
            </div>
          </article>

          <!-- 15 Dialog -->
          <article class="cell">
            <header class="cell-head">
              <button type="button" class="cell-title" onclick={() => (view = { kind: 'component', id: 'dialog' })}>Dialog</button>
              <button type="button" class="cell-inspect" onclick={() => (view = { kind: 'component', id: 'dialog' })}>15 ↗</button>
            </header>
            <div class="cell-stage">
              <Button variant="secondary" onclick={() => (demoDialogOpen = true)}>Open Dialog</Button>
            </div>
          </article>

          <!-- 16 Tooltip -->
          <article class="cell">
            <header class="cell-head">
              <button type="button" class="cell-title" onclick={() => (view = { kind: 'component', id: 'tooltip' })}>Tooltip</button>
              <button type="button" class="cell-inspect" onclick={() => (view = { kind: 'component', id: 'tooltip' })}>16 ↗</button>
            </header>
            <div class="cell-stage">
              <Tooltip text="Command Palette · ⌘K">
                <Button variant="secondary">Hover me</Button>
              </Tooltip>
            </div>
          </article>

          <!-- 17 Dropdown -->
          <article class="cell">
            <header class="cell-head">
              <button type="button" class="cell-title" onclick={() => (view = { kind: 'component', id: 'dropdown' })}>Dropdown</button>
              <button type="button" class="cell-inspect" onclick={() => (view = { kind: 'component', id: 'dropdown' })}>17 ↗</button>
            </header>
            <div class="cell-stage">
              <Dropdown
                align="left"
                items={[
                  { label: 'Duplicate', shortcut: '⌘D', onSelect: () => noirToasts.show('Duplicated') },
                  { label: 'Export JSONL', shortcut: '⌘E', onSelect: () => noirToasts.show('Exported', 'success') },
                  { separator: true },
                  { label: 'Delete', danger: true, onSelect: () => noirToasts.show('Deleted', 'danger') }
                ]}
              >
                {#snippet trigger()}
                  <Button variant="secondary">Actions ▾</Button>
                {/snippet}
              </Dropdown>
            </div>
          </article>

          <!-- 18 Badge -->
          <article class="cell">
            <header class="cell-head">
              <button type="button" class="cell-title" onclick={() => (view = { kind: 'component', id: 'badge' })}>Badge</button>
              <button type="button" class="cell-inspect" onclick={() => (view = { kind: 'component', id: 'badge' })}>18 ↗</button>
            </header>
            <div class="cell-stage">
              <div class="row-wrap-center">
                <Badge tone="accent" dot>Live</Badge>
                <Badge tone="success">Verified</Badge>
                <Badge tone="warn">Pending</Badge>
                <Badge tone="danger">Halted</Badge>
              </div>
            </div>
          </article>

          <!-- 19 Popover -->
          <article class="cell">
            <header class="cell-head">
              <button type="button" class="cell-title" onclick={() => (view = { kind: 'component', id: 'popover' })}>Popover</button>
              <button type="button" class="cell-inspect" onclick={() => (view = { kind: 'component', id: 'popover' })}>19 ↗</button>
            </header>
            <div class="cell-stage">
              <Popover bind:open={demoPopoverOpen}>
                {#snippet trigger()}
                  <Button variant="secondary">Share Link</Button>
                {/snippet}
                <div style="width: 210px; display: grid; gap: 8px;">
                  <div style="font-size: 12.5px; font-weight: 600;">Public Snapshot</div>
                  <div style="font-size: 11.5px; color: var(--noir-text-muted);">Read-only link expires in 7 days.</div>
                  <Button size="xs" variant="primary" onclick={() => { demoPopoverOpen = false; noirToasts.show('Link copied', 'success'); }}>
                    Copy URL
                  </Button>
                </div>
              </Popover>
            </div>
          </article>

          <!-- 20 Collapsible -->
          <article class="cell">
            <header class="cell-head">
              <button type="button" class="cell-title" onclick={() => (view = { kind: 'component', id: 'collapsible' })}>Collapsible</button>
              <button type="button" class="cell-inspect" onclick={() => (view = { kind: 'component', id: 'collapsible' })}>20 ↗</button>
            </header>
            <div class="cell-stage">
              <div style="width: 210px;">
                <Collapsible bind:open={demoCollOpen} label="Collections" count={3} dotColor="var(--noir-accent)">
                  <div style="display: grid; gap: 5px; padding: 4px 0 0 18px; font-size: 12px; color: var(--noir-text-secondary);">
                    <div>Editorial Notes</div>
                    <div>Session Blueprints</div>
                    <div>Vault Backups</div>
                  </div>
                </Collapsible>
              </div>
            </div>
          </article>

          <!-- 21 Stat Card -->
          <article class="cell">
            <header class="cell-head">
              <button type="button" class="cell-title" onclick={() => (view = { kind: 'component', id: 'stat-card' })}>Stat Card</button>
              <button type="button" class="cell-inspect" onclick={() => (view = { kind: 'component', id: 'stat-card' })}>21 ↗</button>
            </header>
            <div class="cell-stage">
              <div style="width: 216px;">
                <StatCard label="Net Realized" value="+$14,820" delta="64.2% WR · 2.4 PF" tone="success" />
              </div>
            </div>
          </article>

          <!-- 22 Table -->
          <article class="cell">
            <header class="cell-head">
              <button type="button" class="cell-title" onclick={() => (view = { kind: 'component', id: 'table' })}>Table</button>
              <button type="button" class="cell-inspect" onclick={() => (view = { kind: 'component', id: 'table' })}>22 ↗</button>
            </header>
            <div class="cell-stage">
              <div class="n-table-wrap" style="width: 248px;">
                <table class="n-table">
                  <thead>
                    <tr><th>Asset</th><th class="n-align-right">Delta</th></tr>
                  </thead>
                  <tbody>
                    <tr><td class="n-mono">NQ · M5</td><td class="n-mono n-align-right" style="color: var(--noir-success);">+$840</td></tr>
                    <tr><td class="n-mono">SP · M15</td><td class="n-mono n-align-right" style="color: var(--noir-danger);">-$210</td></tr>
                  </tbody>
                </table>
              </div>
            </div>
          </article>

          <!-- 23 Empty State -->
          <article class="cell">
            <header class="cell-head">
              <button type="button" class="cell-title" onclick={() => (view = { kind: 'component', id: 'empty-state' })}>Empty State</button>
              <button type="button" class="cell-inspect" onclick={() => (view = { kind: 'component', id: 'empty-state' })}>23 ↗</button>
            </header>
            <div class="cell-stage">
              <div style="width: 236px;">
                <EmptyState title="Archive is quiet" description="Stored snapshots appear here." />
              </div>
            </div>
          </article>

          <!-- 24 Skeleton -->
          <article class="cell">
            <header class="cell-head">
              <button type="button" class="cell-title" onclick={() => (view = { kind: 'component', id: 'skeleton' })}>Skeleton</button>
              <button type="button" class="cell-inspect" onclick={() => (view = { kind: 'component', id: 'skeleton' })}>24 ↗</button>
            </header>
            <div class="cell-stage">
              <div style="width: 210px; display: grid; gap: 9px;">
                <Skeleton width="58%" height="11px" />
                <Skeleton width="100%" height="11px" />
                <Skeleton width="82%" height="11px" />
              </div>
            </div>
          </article>

          <!-- 25 Toast -->
          <article class="cell">
            <header class="cell-head">
              <button type="button" class="cell-title" onclick={() => (view = { kind: 'component', id: 'toast' })}>Toast</button>
              <button type="button" class="cell-inspect" onclick={() => (view = { kind: 'component', id: 'toast' })}>25 ↗</button>
            </header>
            <div class="cell-stage">
              <div class="row-wrap-center">
                <Button size="sm" variant="secondary" onclick={() => noirToasts.show('Snapshot saved', 'success')}>Success</Button>
                <Button size="sm" variant="ghost" onclick={() => noirToasts.show('Connection lost', 'danger')}>Error</Button>
              </div>
            </div>
          </article>

          <!-- 26 Sidebar -->
          <article class="cell">
            <header class="cell-head">
              <button type="button" class="cell-title" onclick={() => (view = { kind: 'component', id: 'sidebar' })}>Sidebar</button>
              <button type="button" class="cell-inspect" onclick={() => (view = { kind: 'component', id: 'sidebar' })}>26 ↗</button>
            </header>
            <div class="cell-stage">
              <div class="mini-sidebar-frame">
                <Sidebar
                  open={true}
                  width="210px"
                  activeId={demoSidebarNav}
                  sections={[
                    {
                      label: 'Workspace',
                      items: [
                        { id: 'overview', label: 'Overview', onClick: () => (demoSidebarNav = 'overview') },
                        { id: 'vault', label: 'Vault', badge: 18, dotColor: 'var(--noir-accent)', onClick: () => (demoSidebarNav = 'vault') },
                        { id: 'keys', label: 'API Keys', onClick: () => (demoSidebarNav = 'keys') }
                      ]
                    }
                  ]}
                />
              </div>
            </div>
          </article>
        </section>

      {:else if view.kind === 'component' && activeSpec}
        <!-- Dedicated Component Detail & Code Inspector -->
        <section class="doc-page">
          <div class="doc-crumb">
            <button type="button" class="crumb-btn" onclick={() => (view = { kind: 'gallery' })}>← Gallery</button>
            <span class="n-mono" style="color: var(--noir-text-faint);">/</span>
            <span class="n-mono" style="color: var(--noir-text-muted);">{activeSpec.index}</span>
          </div>

          <header class="doc-head">
            <h1 class="doc-title">{activeSpec.name}</h1>
            <p class="doc-summary">{activeSpec.summary}</p>
          </header>

          <div class="doc-vitrine">
            {#if activeSpec.id === 'button'}
              <div class="row-wrap-center" style="gap: 10px;">
                <Button variant="primary" onclick={() => noirToasts.show('Primary', 'success')}>Primary</Button>
                <Button variant="secondary">Secondary</Button>
                <Button variant="soft">Soft</Button>
                <Button variant="ghost">Ghost</Button>
                <Button variant="danger">Danger</Button>
                <Button variant="secondary" loading>Loading</Button>
              </div>
            {:else if activeSpec.id === 'button-group'}
              <ButtonGroup>
                <Button variant="secondary">M1</Button>
                <Button variant="secondary">M5</Button>
                <Button variant="primary">M15</Button>
                <Button variant="secondary">H1</Button>
              </ButtonGroup>
            {:else if activeSpec.id === 'input'}
              <div style="width: 300px; display: grid; gap: 12px;">
                <Input label="Workspace Name" bind:value={demoInput} placeholder="Enter name…" hint="Visible across connected sessions." />
                <Input label="Daily Guardrail" value="Invalid!" mono error="Must be a positive decimal." />
              </div>
            {:else if activeSpec.id === 'tag-input'}
              <div style="width: 320px;">
                <TagInput label="Labels" bind:tags={demoTags} placeholder="Type and press Enter…" />
              </div>
            {:else if activeSpec.id === 'select'}
              <div style="width: 260px;">
                <Select
                  bind:value={demoSelect}
                  placeholder="Choose account"
                  options={[
                    { value: 'v2.4', label: 'Primary Vault', sublabel: 'USD', color: 'var(--noir-success)' },
                    { value: 'v2.3', label: 'Secondary Archive', sublabel: 'EUR', color: 'var(--noir-info)' },
                    { value: 'canary', label: 'Sandbox', sublabel: 'SIM', color: 'var(--noir-warn)' }
                  ]}
                />
              </div>
            {:else if activeSpec.id === 'toolbar'}
              <Toolbar bind:value={demoToolbar} placeholder="Filter items…">
                {#snippet actions()}
                  <button type="button" class="n-toolbar-btn" aria-label="Search">⌕</button>
                  <button type="button" class="n-toolbar-btn" aria-label="Add">+</button>
                {/snippet}
              </Toolbar>
            {:else if activeSpec.id === 'tabs'}
              <div class="stack-center" style="align-items: center; gap: 20px;">
                <Tabs
                  bind:value={demoTab}
                  items={[
                    { value: 'overview', label: 'Overview' },
                    { value: 'journal', label: 'Journal', count: 18 },
                    { value: 'keys', label: 'API Keys' }
                  ]}
                />
                <Tabs
                  bind:value={demoUnderlineTab}
                  variant="underline"
                  items={[
                    { value: 'spec', label: 'Specification' },
                    { value: 'tokens', label: 'Design Tokens' },
                    { value: 'code', label: 'Source' }
                  ]}
                />
              </div>
            {:else if activeSpec.id === 'checkbox'}
              <div class="stack-center" style="gap: 14px;">
                <Checkbox bind:checked={demoCheck} label="Point-in-time verified" description="Exclude post-entry edits from exports." />
                <Checkbox bind:checked={demoCheckB} label="Lock revision" description="Prevent external agent writes." />
                <Checkbox checked={false} indeterminate label="Partially selected group" />
              </div>
            {:else if activeSpec.id === 'switch'}
              <Switch bind:checked={demoSwitch} label="Allow live synchronization" />
            {:else if activeSpec.id === 'pagination'}
              <Pagination bind:page={demoPage} totalPages={24} />
            {:else if activeSpec.id === 'breadcrumb'}
              <div class="stack-center" style="gap: 14px;">
                <Breadcrumb items={[{ label: 'Workspace' }, { label: 'Projects' }, { label: 'Noir UI' }]} />
                <Breadcrumb separator="›" items={[{ label: 'Root' }, { label: 'Archive' }, { label: '2026' }, { label: 'December' }]} />
              </div>
            {:else if activeSpec.id === 'date-picker'}
              <DatePicker bind:value={demoDate} />
            {:else if activeSpec.id === 'command-palette'}
              <Button variant="primary" onclick={() => (cmdOpen = true)}>Open Command Palette <Kbd keys="⌘K" /></Button>
            {:else if activeSpec.id === 'highlight-text'}
              <div class="stack-center" style="max-width: 460px; gap: 16px; font-size: 13.5px; line-height: 1.65;">
                <Card inset title="Single keyword">
                  <HighlightText text="Take your time; every hard problem yields an answer eventually." keywords="hard problem" tone="info" />
                </Card>
                <Card inset title="Multi-keyword matching">
                  <HighlightText
                    text="A lightweight, composable UI library with customizable city presets and dark mode."
                    keywords={['lightweight', 'city presets', 'dark mode']}
                    tone="mark"
                  />
                </Card>
                <Card inset title="Custom highlight style">
                  <HighlightText
                    text="Emphasize critical thresholds or alerts with custom inline styling."
                    keywords={['critical thresholds', 'alerts']}
                    tone="danger"
                    highlightStyle="font-size: 16px; font-weight: 700; letter-spacing: -0.01em;"
                  />
                </Card>
              </div>
            {:else if activeSpec.id === 'dialog'}
              <Button variant="primary" onclick={() => (demoDialogOpen = true)}>Launch Dialog</Button>
            {:else if activeSpec.id === 'tooltip'}
              <Tooltip text="Keyboard shortcut: Ctrl + K">
                <Button variant="secondary">Focus or Hover</Button>
              </Tooltip>
            {:else if activeSpec.id === 'dropdown'}
              <Dropdown
                align="left"
                items={[
                  { label: 'Open in new tab', shortcut: '⌘↩', onSelect: () => noirToasts.show('Opened') },
                  { label: 'Copy Markdown', shortcut: '⌘C', onSelect: () => noirToasts.show('Copied', 'success') },
                  { separator: true },
                  { label: 'Delete permanently', danger: true, onSelect: () => noirToasts.show('Deleted', 'danger') }
                ]}
              >
                {#snippet trigger()}<Button variant="secondary">Open Menu ▾</Button>{/snippet}
              </Dropdown>
            {:else if activeSpec.id === 'badge'}
              <div class="row-wrap-center">
                <Badge>Default</Badge>
                <Badge tone="accent" dot>Active</Badge>
                <Badge tone="success">Verified</Badge>
                <Badge tone="warn">Pending</Badge>
                <Badge tone="danger">Failed</Badge>
                <Badge tone="info">Synced</Badge>
              </div>
            {:else if activeSpec.id === 'popover'}
              <Popover bind:open={demoPopoverOpen}>
                {#snippet trigger()}<Button variant="secondary">Open Popover</Button>{/snippet}
                <div style="width: 240px; font-size: 12.5px; color: var(--noir-text-secondary);">
                  Anchored elevated surface with hairline framing and Escape dismissal.
                </div>
              </Popover>
            {:else if activeSpec.id === 'collapsible'}
              <div style="width: 280px;">
                <Collapsible bind:open={demoCollOpen} label="Collections" count={3} dotColor="var(--noir-accent)">
                  <div style="padding: 4px 0 0 18px; display: grid; gap: 6px; font-size: 12.5px; color: var(--noir-text-secondary);">
                    <div>Editorial Notes</div>
                    <div>Session Blueprints</div>
                    <div>Vault Backups</div>
                  </div>
                </Collapsible>
              </div>
            {:else if activeSpec.id === 'stat-card'}
              <div style="width: 260px;">
                <StatCard label="Net Realized" value="+$14,820" delta="+12.4% this month" tone="success" />
              </div>
            {:else if activeSpec.id === 'table'}
              <div class="n-table-wrap" style="width: 440px; max-width: 100%;">
                <table class="n-table">
                  <thead><tr><th>Code</th><th>Instrument</th><th>Status</th><th class="n-align-right">Realized</th></tr></thead>
                  <tbody>
                    <tr><td class="n-mono">TRD-042</td><td class="n-mono">NQ · M5</td><td><Badge tone="success">WIN</Badge></td><td class="n-mono n-align-right" style="color: var(--noir-success);">+$1,240.00</td></tr>
                    <tr><td class="n-mono">TRD-041</td><td class="n-mono">SP · M15</td><td><Badge tone="danger">LOSS</Badge></td><td class="n-mono n-align-right" style="color: var(--noir-danger);">-$380.00</td></tr>
                  </tbody>
                </table>
              </div>
            {:else if activeSpec.id === 'empty-state'}
              <div style="width: 340px;">
                <EmptyState title="No archived records" description="Archived items remain restorable here.">
                  {#snippet action()}<Button size="xs" variant="secondary">Create new</Button>{/snippet}
                </EmptyState>
              </div>
            {:else if activeSpec.id === 'skeleton'}
              <div style="width: 280px; display: grid; gap: 10px;">
                <Skeleton width="45%" height="12px" />
                <Skeleton width="100%" height="12px" />
                <Skeleton width="76%" height="12px" />
              </div>
            {:else if activeSpec.id === 'toast'}
              <Button variant="primary" onclick={() => noirToasts.show('Notification dispatched', 'success')}>Trigger Toast</Button>
            {:else if activeSpec.id === 'sidebar'}
              <div class="inspector-sidebar-demo">
                <Sidebar
                  bind:open={demoSidebarOpen}
                  width="220px"
                  activeId={demoSidebarNav}
                  sections={[
                    {
                      label: 'Workspace',
                      items: [
                        { id: 'overview', label: 'Overview', onClick: () => (demoSidebarNav = 'overview') },
                        { id: 'vault', label: 'Vault', badge: 18, dotColor: 'var(--noir-accent)', onClick: () => (demoSidebarNav = 'vault') },
                        { id: 'keys', label: 'API Keys', onClick: () => (demoSidebarNav = 'keys') }
                      ]
                    }
                  ]}
                >
                  {#snippet header()}
                    <span class="n-mono" style="font-size: 12px;">workspace</span>
                    <Button size="xs" variant="ghost" onclick={() => (demoSidebarOpen = false)}>←</Button>
                  {/snippet}
                  {#snippet footer()}
                    <span class="n-mono" style="font-size: 10.5px; color: var(--noir-text-muted);">Synced · Online</span>
                  {/snippet}
                </Sidebar>
                <div class="inspector-sidebar-main">
                  <Button size="xs" variant="secondary" onclick={() => (demoSidebarOpen = !demoSidebarOpen)}>
                    {demoSidebarOpen ? 'Collapse Sidebar' : 'Expand Sidebar'}
                  </Button>
                  <span style="font-size: 12.5px; color: var(--noir-text-muted);">
                    Active route: <code class="n-mono" style="color: var(--noir-text);">{demoSidebarNav}</code>
                  </span>
                </div>
              </div>
            {/if}
          </div>

          <div class="doc-code-box">
            <div class="doc-code-bar">
              <div class="row-wrap-center" style="gap: 4px;">
                <Button size="xs" variant={codeLang === 'svelte' ? 'secondary' : 'ghost'} onclick={() => (codeLang = 'svelte')}>Svelte 5</Button>
                <Button size="xs" variant={codeLang === 'react' ? 'secondary' : 'ghost'} onclick={() => (codeLang = 'react')}>React 19</Button>
                <Button size="xs" variant={codeLang === 'css' ? 'secondary' : 'ghost'} onclick={() => (codeLang = 'css')}>Pure CSS</Button>
              </div>
              <Button
                size="xs"
                variant="ghost"
                onclick={() =>
                  copyText(
                    codeLang === 'svelte' ? activeSpec.svelteCode : codeLang === 'react' ? activeSpec.reactCode : activeSpec.cssCode,
                    'Snippet copied'
                  )}
              >
                Copy
              </Button>
            </div>
            <pre class="doc-pre"><code>{codeLang === 'svelte' ? activeSpec.svelteCode : codeLang === 'react' ? activeSpec.reactCode : activeSpec.cssCode}</code></pre>
          </div>
        </section>

      {:else if view.kind === 'tokens'}
        <section class="doc-page">
          <header class="doc-head">
            <div class="hero-eyebrow">DESIGN TOKENS</div>
            <h1 class="doc-title">Semantic Light &amp; Surface Contract</h1>
            <p class="doc-summary">Every primitive consumes CSS custom properties. Swap a city preset at the root and both Svelte and React follow without recompiling.</p>
          </header>

          <div class="token-grid">
            {#each tokenList as tok}
              <div class="token-cell">
                <div class="token-swatch" style="background: var({tok.name});"></div>
                <div class="token-meta">
                  <code class="n-mono" style="font-size: 12px;">{tok.name}</code>
                  <span style="font-size: 11.5px; color: var(--noir-text-muted);">{tok.role}</span>
                </div>
              </div>
            {/each}
          </div>
        </section>

      {:else if view.kind === 'theming'}
        <section class="doc-page">
          <header class="doc-head">
            <div class="hero-eyebrow">THEMING</div>
            <h1 class="doc-title">One Craft, Distinct Atmosphere</h1>
            <p class="doc-summary">Start from any Noir City preset, then tune radius, density, and custom accent variables to match each product's visual art direction.</p>
          </header>

          <Card title="Live Theme Composer" subtitle="Combine city preset, radius profile, density, and any custom accent.">
            <div class="composer-grid">
              <div class="composer-row">
                <span class="n-label">City Presets</span>
                <div class="city-cards">
                  {#each CITY_PRESETS as p (p.id)}
                    <button
                      type="button"
                      class="city-card"
                      class:active={theme === p.id && !customAccent}
                      onclick={() => applyCityPreset(p.id)}
                    >
                      <span class="swatch-mini" style="background: {p.swatch}; width: 10px; height: 10px;"></span>
                      <div class="city-card-copy">
                        <span class="city-name">{p.name}</span>
                        <span class="city-mood">{p.mood}</span>
                      </div>
                    </button>
                  {/each}
                </div>
              </div>

              <div class="composer-row">
                <span class="n-label">Radius Profile</span>
                <div class="row-wrap-center" style="justify-content: flex-start;">
                  {#each ['soft', 'refined', 'sharp'] as r}
                    <Button size="sm" variant={radius === r ? 'primary' : 'secondary'} onclick={() => (radius = r as RadiusId)}>{r}</Button>
                  {/each}
                </div>
              </div>

              <div class="composer-row">
                <span class="n-label">Density</span>
                <div class="row-wrap-center" style="justify-content: flex-start;">
                  {#each ['comfortable', 'compact'] as d}
                    <Button size="sm" variant={density === d ? 'primary' : 'secondary'} onclick={() => (density = d as DensityId)}>{d}</Button>
                  {/each}
                </div>
              </div>

              <div class="composer-row">
                <span class="n-label">Custom Accent</span>
                <div class="row-wrap-center" style="justify-content: flex-start;">
                  {#each accentSwatches as hex}
                    <button
                      type="button"
                      class="accent-dot"
                      class:active={customAccent === hex}
                      style="background: {hex};"
                      aria-label="Accent {hex}"
                      onclick={() => (customAccent = customAccent === hex ? '' : hex)}
                    ></button>
                  {/each}
                  <input
                    type="color"
                    class="accent-picker"
                    value={customAccent || '#c5ef53'}
                    oninput={(e) => (customAccent = (e.currentTarget as HTMLInputElement).value)}
                  />
                </div>
              </div>
            </div>
          </Card>

          <div class="doc-code-box">
            <div class="doc-code-bar">
              <span class="n-mono" style="font-size: 11px; color: var(--noir-text-muted);">theme-override.css</span>
              <Button size="xs" variant="primary" onclick={() => copyText(generatedCssSnippet(), 'Theme CSS copied')}>Copy CSS</Button>
            </div>
            <pre class="doc-pre"><code>{generatedCssSnippet()}</code></pre>
          </div>
        </section>

      {:else}
        <section class="doc-page">
          <header class="doc-head">
            <div class="hero-eyebrow">INSTALLATION</div>
            <h1 class="doc-title">Integrate in Any Surface</h1>
            <p class="doc-summary">Import the CSS core once at your app root, then pull thin components from Svelte or React.</p>
          </header>

          <div class="doc-code-box">
            <div class="doc-code-bar">
              <span class="n-mono" style="font-size: 11px; color: var(--noir-text-muted);">Svelte 5 — Unified Exports</span>
              <Button size="xs" variant="ghost" onclick={() => copyText(`import '@lngdao/noir-ui/tokens.css';\nimport '@lngdao/noir-ui/components.css';\nimport { Button, Sidebar, Tabs, DatePicker, CommandPalette } from '@lngdao/noir-ui/svelte';`, 'Copied')}>Copy</Button>
            </div>
            <pre class="doc-pre"><code>{`import '@lngdao/noir-ui/tokens.css';
import '@lngdao/noir-ui/components.css';
import { Button, Sidebar, Tabs, DatePicker, CommandPalette } from '@lngdao/noir-ui/svelte';`}</code></pre>
          </div>

          <div class="doc-code-box">
            <div class="doc-code-bar">
              <span class="n-mono" style="font-size: 11px; color: var(--noir-text-muted);">React 19 + Tailwind v4 — Unified Exports</span>
              <Button size="xs" variant="ghost" onclick={() => copyText(`@import "tailwindcss";\n@import "@lngdao/noir-ui/tokens.css";\n@import "@lngdao/noir-ui/tailwind.css";\n@import "@lngdao/noir-ui/components.css";`, 'Copied')}>Copy</Button>
            </div>
            <pre class="doc-pre"><code>{`@import "tailwindcss";
@import "@lngdao/noir-ui/tokens.css";
@import "@lngdao/noir-ui/tailwind.css";
@import "@lngdao/noir-ui/components.css";`}</code></pre>
          </div>
        </section>
      {/if}
    </main>
  </div>

  <!-- Floating Theme Studio Drawer -->
  {#if studioDrawerOpen}
    <div class="studio-drawer" role="dialog" aria-label="Theme Studio">
      <div class="sd-head">
        <span class="n-mono" style="font-size: 11px; letter-spacing: 0.06em; text-transform: uppercase;">Theme Studio</span>
        <button type="button" class="n-btn" data-variant="ghost" data-size="xs" data-icon="true" onclick={() => (studioDrawerOpen = false)}>×</button>
      </div>
      <div class="sd-body">
        <div class="sd-field">
          <span class="sd-lbl">City Preset</span>
          <div class="sd-grid-2">
            {#each CITY_PRESETS as p (p.id)}
              <Button size="xs" variant={theme === p.id && !customAccent ? 'primary' : 'secondary'} onclick={() => applyCityPreset(p.id)}>
                {p.name}
              </Button>
            {/each}
          </div>
        </div>
        <div class="sd-field">
          <span class="sd-lbl">Radius</span>
          <div class="sd-grid-3">
            {#each ['soft', 'refined', 'sharp'] as r}
              <Button size="xs" variant={radius === r ? 'primary' : 'ghost'} onclick={() => (radius = r as RadiusId)}>{r}</Button>
            {/each}
          </div>
        </div>
        <div class="sd-field">
          <span class="sd-lbl">Density</span>
          <div class="sd-grid-2">
            {#each ['comfortable', 'compact'] as d}
              <Button size="xs" variant={density === d ? 'primary' : 'ghost'} onclick={() => (density = d as DensityId)}>{d}</Button>
            {/each}
          </div>
        </div>
        <div class="sd-field">
          <span class="sd-lbl">Accent Override</span>
          <div class="row-wrap-center" style="justify-content: flex-start;">
            {#each accentSwatches as hex}
              <button
                type="button"
                class="accent-dot"
                class:active={customAccent === hex}
                style="background: {hex};"
                aria-label="Accent {hex}"
                onclick={() => (customAccent = customAccent === hex ? '' : hex)}
              ></button>
            {/each}
            <input
              type="color"
              class="accent-picker"
              value={customAccent || '#f2f2ef'}
              oninput={(e) => (customAccent = (e.currentTarget as HTMLInputElement).value)}
            />
          </div>
        </div>
        <Button size="sm" variant="secondary" block onclick={() => copyText(generatedCssSnippet(), 'Theme CSS copied')}>
          Copy Theme CSS
        </Button>
      </div>
    </div>
  {/if}

  <!-- Interactive Demo Dialog -->
  <Dialog bind:open={demoDialogOpen} title="Noir Surface Elevation">
    <p style="margin: 0; font-size: 13px; line-height: 1.55;">
      Base surfaces stay quiet and framed by 1px hairlines. Depth and blur are reserved exclusively for floating decisions like this dialog.
    </p>
    {#snippet footer()}
      <Button variant="ghost" onclick={() => (demoDialogOpen = false)}>Close</Button>
      <Button variant="primary" onclick={() => { demoDialogOpen = false; noirToasts.show('Confirmed', 'success'); }}>
        Continue
      </Button>
    {/snippet}
  </Dialog>

  <!-- Reusable @noir-ui/svelte CommandPalette -->
  <CommandPalette bind:open={cmdOpen} items={commandItems} placeholder="Jump to component or city preset…" />

  <ToastHost />
</div>

<style>
  .noir-app {
    position: relative;
    min-height: 100dvh;
    background: var(--noir-bg-canvas);
    color: var(--noir-text);
    display: flex;
    flex-direction: column;
  }

  .noir-grain {
    position: fixed;
    inset: 0;
    pointer-events: none;
    z-index: 60;
    opacity: 0.024;
    background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 180 180' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
  }

  /* ==================== TOP BAR ==================== */
  .noir-topbar {
    position: sticky;
    top: 0;
    z-index: 45;
    height: 46px;
    padding: 0 14px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    background: color-mix(in srgb, var(--noir-bg-canvas) 88%, transparent);
    backdrop-filter: blur(10px);
    border-bottom: 1px solid var(--noir-border-subtle);
  }

  .tb-left,
  .tb-right {
    display: flex;
    align-items: center;
    gap: 10px;
  }

  .brand-lockup {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    border: 0;
    background: transparent;
    color: var(--noir-text);
    cursor: pointer;
    padding: 4px 2px;
  }

  .brand-word {
    font-family: var(--noir-font-serif);
    font-size: 22px;
    line-height: 1;
    letter-spacing: 0.01em;
  }

  .brand-ui {
    font-family: var(--noir-font-mono);
    font-size: 10.5px;
    line-height: 1;
    letter-spacing: 0.08em;
    color: var(--noir-text-muted);
    text-transform: uppercase;
    transform: translateY(1px);
  }

  .tb-pkg {
    font-family: var(--noir-font-mono);
    font-size: 11px;
    color: var(--noir-text-muted);
  }

  .tb-ver {
    color: var(--noir-text-faint);
    margin-left: 4px;
  }

  .tb-pill {
    display: inline-flex;
    align-items: center;
    gap: 7px;
    height: 28px;
    padding: 0 10px;
    border-radius: var(--noir-radius-control);
    border: 1px solid var(--noir-border-subtle);
    background: var(--noir-bg-surface);
    color: var(--noir-text-secondary);
    font-size: 12px;
    cursor: pointer;
    transition: border-color 120ms var(--noir-ease), color 120ms var(--noir-ease);
  }

  .tb-pill:hover,
  .tb-pill.active {
    border-color: var(--noir-border-strong);
    color: var(--noir-text);
  }

  .tb-icon-btn {
    width: 28px;
    height: 28px;
    display: inline-grid;
    place-items: center;
    border-radius: var(--noir-radius-sm);
    border: 1px solid transparent;
    background: transparent;
    color: var(--noir-text-muted);
    cursor: pointer;
  }

  .tb-icon-btn:hover {
    background: var(--noir-bg-hover);
    color: var(--noir-text);
  }

  .mobile-only { display: none; }

  /* ==================== LAYOUT SHELL ==================== */
  .noir-body {
    flex: 1;
    display: flex;
    min-height: calc(100dvh - 46px);
  }

  .noir-sidebar {
    position: sticky;
    top: 46px;
    height: calc(100dvh - 46px);
    width: 232px;
    flex-shrink: 0;
    display: flex;
    flex-direction: column;
    background: var(--noir-bg-sidebar);
    border-right: 1px solid var(--noir-border-subtle);
    overflow-y: auto;
    padding: 12px 10px 24px;
  }

  .sb-search-wrap { margin-bottom: 10px; }

  .sb-search {
    width: 100%;
    height: 32px;
    padding: 0 8px 0 10px;
    display: flex;
    align-items: center;
    gap: 8px;
    border-radius: var(--noir-radius-control);
    border: 1px solid var(--noir-border-subtle);
    background: var(--noir-bg-elevated);
    color: var(--noir-text-muted);
    font-size: 12.5px;
    cursor: pointer;
  }

  .sb-search span { flex: 1; text-align: left; }
  .sb-search:hover { border-color: var(--noir-border); color: var(--noir-text); }

  .sb-nav,
  .sb-comp-list {
    display: flex;
    flex-direction: column;
    gap: 1px;
  }

  .sb-link {
    width: 100%;
    height: 30px;
    padding: 0 10px;
    border: 0;
    border-radius: var(--noir-radius-sm);
    background: transparent;
    color: var(--noir-text-muted);
    font-size: 12.5px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    text-align: left;
    cursor: pointer;
    transition: background 110ms var(--noir-ease), color 110ms var(--noir-ease);
  }

  .sb-link:hover { background: var(--noir-bg-hover); color: var(--noir-text); }
  .sb-link.active { background: var(--noir-bg-active); color: var(--noir-text); font-weight: 500; }

  .sb-idx {
    font-family: var(--noir-font-mono);
    font-size: 10px;
    color: var(--noir-text-faint);
  }

  .sb-divider {
    height: 1px;
    margin: 12px 4px;
    background: var(--noir-border-subtle);
  }

  .sb-comp-toggle {
    width: 100%;
    padding: 4px 10px 8px;
    border: 0;
    background: transparent;
    color: var(--noir-text);
    font-size: 12px;
    font-weight: 600;
    display: flex;
    align-items: center;
    justify-content: space-between;
    cursor: pointer;
  }

  /* ==================== EXHIBITION HERO ==================== */
  .noir-canvas { flex: 1; min-width: 0; }

  .exhibition-hero {
    position: relative;
    overflow: hidden;
    display: flex;
    flex-wrap: wrap;
    align-items: flex-end;
    justify-content: space-between;
    gap: 28px;
    padding: 42px 36px 34px;
    border-bottom: 1px solid var(--noir-border-subtle);
  }

  .hero-glow {
    position: absolute;
    inset: 0;
    pointer-events: none;
    background: radial-gradient(62% 110% at 24% 0%, rgba(255, 255, 255, 0.05) 0%, transparent 68%);
  }

  .hero-left { position: relative; max-width: 560px; }

  .hero-eyebrow {
    font-family: var(--noir-font-mono);
    font-size: 10px;
    letter-spacing: 0.14em;
    color: var(--noir-text-muted);
    margin-bottom: 12px;
  }

  .hero-title {
    margin: 0;
    font-family: var(--noir-font-sans);
    font-weight: 600;
    font-size: clamp(1.9rem, 3.2vw, 2.75rem);
    line-height: 1.08;
    letter-spacing: -0.03em;
    color: var(--noir-text);
  }

  .hero-title em {
    font-style: normal;
    font-weight: 400;
    color: var(--noir-text-muted);
  }

  .hero-desc {
    margin: 14px 0 0;
    font-size: 13.5px;
    line-height: 1.55;
    color: var(--noir-text-muted);
    max-width: 470px;
  }

  .hero-right {
    position: relative;
    display: flex;
    flex-direction: column;
    align-items: flex-end;
    gap: 10px;
  }

  .hero-meta-lbl {
    font-family: var(--noir-font-mono);
    font-size: 10px;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    color: var(--noir-text-faint);
  }

  .preset-strip {
    display: inline-flex;
    flex-wrap: wrap;
    justify-content: flex-end;
    gap: 6px;
  }

  .preset-chip {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    height: 28px;
    padding: 0 10px;
    border-radius: var(--noir-radius-pill);
    border: 1px solid var(--noir-border-subtle);
    background: var(--noir-bg-surface);
    color: var(--noir-text-muted);
    font-size: 12px;
    cursor: pointer;
    transition: border-color 120ms var(--noir-ease), color 120ms var(--noir-ease), background 120ms var(--noir-ease);
  }

  .preset-chip:hover { border-color: var(--noir-border); color: var(--noir-text); }
  .preset-chip.active {
    border-color: var(--noir-border-strong);
    background: var(--noir-bg-elevated);
    color: var(--noir-text);
  }

  .swatch-mini {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    border: 1px solid rgba(255, 255, 255, 0.22);
    flex-shrink: 0;
  }

  .hero-stats {
    display: inline-flex;
    gap: 8px;
    font-family: var(--noir-font-mono);
    font-size: 10.5px;
    color: var(--noir-text-faint);
  }

  /* ==================== 4-COLUMN HAIRLINE SPECIMEN GRID ==================== */
  .specimen-grid {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }

  .cell {
    position: relative;
    min-height: 290px;
    display: flex;
    flex-direction: column;
    border-right: 1px solid var(--noir-border-subtle);
    border-bottom: 1px solid var(--noir-border-subtle);
    transition: background 180ms var(--noir-ease);
  }

  .cell:nth-child(4n) { border-right: 0; }
  .cell:hover { background: radial-gradient(85% 65% at 50% 0%, var(--noir-bg-hover), transparent 72%); }

  .cell-head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 14px 16px 0;
  }

  .cell-title {
    border: 0;
    background: transparent;
    padding: 0;
    font-size: 12.5px;
    font-weight: 500;
    color: var(--noir-text-muted);
    cursor: pointer;
    transition: color 120ms var(--noir-ease);
  }

  .cell:hover .cell-title { color: var(--noir-text); }

  .cell-inspect {
    border: 0;
    background: transparent;
    padding: 0;
    font-family: var(--noir-font-mono);
    font-size: 10.5px;
    color: var(--noir-text-faint);
    cursor: pointer;
    opacity: 0.65;
    transition: opacity 120ms var(--noir-ease), color 120ms var(--noir-ease);
  }

  .cell:hover .cell-inspect { opacity: 1; color: var(--noir-text-secondary); }

  .cell-stage {
    flex: 1;
    display: grid;
    place-items: center;
    padding: 20px 22px 28px;
  }

  .stack-center {
    display: flex;
    flex-direction: column;
    align-items: stretch;
    gap: 10px;
  }

  .row-wrap-center {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: center;
    gap: 8px;
  }

  :global(.specimen-invalid .n-input) {
    background: var(--noir-danger-soft);
    border-color: var(--noir-danger-border);
    color: var(--noir-danger);
  }

  .mini-sidebar-frame {
    border: 1px solid var(--noir-border-subtle);
    border-radius: var(--noir-radius-panel);
    overflow: hidden;
    background: var(--noir-bg-sidebar);
  }

  .inspector-sidebar-demo {
    width: min(520px, 100%);
    height: 240px;
    display: flex;
    border: 1px solid var(--noir-border-subtle);
    border-radius: var(--noir-radius-panel);
    overflow: hidden;
    background: var(--noir-bg-canvas);
  }

  .inspector-sidebar-main {
    flex: 1;
    padding: 18px;
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    justify-content: center;
    gap: 12px;
  }

  /* ==================== DOC / COMPONENT INSPECTOR VIEW ==================== */
  .doc-page {
    max-width: 880px;
    margin: 0 auto;
    padding: 36px 32px 72px;
    display: flex;
    flex-direction: column;
    gap: 24px;
  }

  .doc-crumb { display: flex; align-items: center; gap: 8px; font-size: 12px; }
  .crumb-btn { border: 0; background: transparent; padding: 0; color: var(--noir-text-muted); cursor: pointer; }
  .crumb-btn:hover { color: var(--noir-text); }

  .doc-title {
    margin: 0;
    font-family: var(--noir-font-sans);
    font-weight: 600;
    font-size: 28px;
    line-height: 1.15;
    letter-spacing: -0.025em;
  }

  .doc-summary {
    margin: 10px 0 0;
    font-size: 14px;
    color: var(--noir-text-muted);
    max-width: 600px;
  }

  .doc-vitrine {
    min-height: 260px;
    display: grid;
    place-items: center;
    padding: 36px 24px;
    border: 1px solid var(--noir-border-subtle);
    border-radius: var(--noir-radius-panel);
    background: radial-gradient(75% 80% at 50% 0%, var(--noir-bg-hover), transparent 72%);
  }

  .doc-code-box {
    border: 1px solid var(--noir-border-subtle);
    border-radius: var(--noir-radius-panel);
    background: var(--noir-bg-surface);
    overflow: hidden;
  }

  .doc-code-bar {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 8px 12px;
    border-bottom: 1px solid var(--noir-border-subtle);
  }

  .doc-pre {
    margin: 0;
    padding: 16px;
    overflow-x: auto;
    font-family: var(--noir-font-mono);
    font-size: 12px;
    line-height: 1.6;
    color: var(--noir-text-secondary);
  }

  .token-grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    border-top: 1px solid var(--noir-border-subtle);
    border-left: 1px solid var(--noir-border-subtle);
  }

  .token-cell {
    display: flex;
    align-items: center;
    gap: 14px;
    padding: 16px;
    border-right: 1px solid var(--noir-border-subtle);
    border-bottom: 1px solid var(--noir-border-subtle);
  }

  .token-swatch {
    width: 34px;
    height: 34px;
    border-radius: var(--noir-radius-sm);
    border: 1px solid var(--noir-border);
    flex-shrink: 0;
  }

  .token-meta { display: flex; flex-direction: column; gap: 2px; }

  .composer-grid { display: flex; flex-direction: column; gap: 18px; }
  .composer-row { display: flex; flex-direction: column; gap: 8px; }

  .city-cards {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 8px;
  }

  .city-card {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 10px 12px;
    border-radius: var(--noir-radius-control);
    border: 1px solid var(--noir-border-subtle);
    background: var(--noir-bg-inset);
    color: var(--noir-text);
    text-align: left;
    cursor: pointer;
    transition: border-color 120ms var(--noir-ease), background 120ms var(--noir-ease);
  }

  .city-card:hover { border-color: var(--noir-border); background: var(--noir-bg-elevated); }
  .city-card.active { border-color: var(--noir-accent); background: var(--noir-bg-elevated); }
  .city-card-copy { display: flex; flex-direction: column; gap: 1px; }
  .city-name { font-size: 13px; font-weight: 500; }
  .city-mood { font-size: 11px; color: var(--noir-text-muted); }

  /* ==================== FLOATING THEME STUDIO DRAWER ==================== */
  .studio-drawer {
    position: fixed;
    top: 56px;
    right: 14px;
    z-index: 85;
    width: 264px;
    background: var(--noir-bg-elevated);
    border: 1px solid var(--noir-border);
    border-radius: var(--noir-radius-md);
    box-shadow: var(--noir-shadow-floating);
    overflow: hidden;
  }

  .sd-head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 10px 12px;
    border-bottom: 1px solid var(--noir-border-subtle);
  }

  .sd-body { padding: 12px; display: flex; flex-direction: column; gap: 14px; }
  .sd-field { display: flex; flex-direction: column; gap: 6px; }
  .sd-lbl {
    font-family: var(--noir-font-mono);
    font-size: 9.5px;
    text-transform: uppercase;
    letter-spacing: 0.08em;
    color: var(--noir-text-muted);
  }
  .sd-grid-2 { display: grid; grid-template-columns: repeat(2, 1fr); gap: 6px; }
  .sd-grid-3 { display: grid; grid-template-columns: repeat(3, 1fr); gap: 4px; }

  .accent-dot {
    width: 18px;
    height: 18px;
    border-radius: 50%;
    border: 1px solid rgba(255, 255, 255, 0.24);
    cursor: pointer;
    padding: 0;
  }

  .accent-dot.active { box-shadow: 0 0 0 2px var(--noir-bg-elevated), 0 0 0 4px var(--noir-text); }

  .accent-picker {
    width: 22px;
    height: 20px;
    padding: 0;
    border: 1px solid var(--noir-border);
    border-radius: var(--noir-radius-xs);
    background: transparent;
    cursor: pointer;
  }

  /* ==================== RESPONSIVE ==================== */
  @media (max-width: 1280px) {
    .specimen-grid { grid-template-columns: repeat(3, minmax(0, 1fr)); }
    .cell:nth-child(4n) { border-right: 1px solid var(--noir-border-subtle); }
    .cell:nth-child(3n) { border-right: 0; }
  }

  @media (max-width: 960px) {
    .specimen-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
    .cell:nth-child(3n) { border-right: 1px solid var(--noir-border-subtle); }
    .cell:nth-child(2n) { border-right: 0; }
    .token-grid, .city-cards { grid-template-columns: 1fr; }
    .tb-pkg { display: none; }
    .hero-right { align-items: flex-start; }
    .preset-strip { justify-content: flex-start; }
  }

  @media (max-width: 760px) {
    .mobile-only { display: inline-grid; }
    .noir-sidebar {
      position: fixed;
      left: 0;
      z-index: 50;
      transition: transform 200ms var(--noir-ease);
    }
    .noir-sidebar.closed { transform: translateX(-100%); }
    .specimen-grid { grid-template-columns: 1fr; }
    .cell { border-right: 0 !important; min-height: 240px; }
    .exhibition-hero { padding: 28px 20px 24px; }
    .doc-page { padding: 24px 16px 56px; }
  }
</style>
