<script module lang="ts">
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
</script>

<script lang="ts">
  import type { Snippet } from 'svelte';

  let {
    open = $bindable(true),
    width = '244px',
    activeId = '',
    sections = [],
    header = undefined,
    footer = undefined,
    children = undefined,
    class: className = ''
  }: {
    open?: boolean;
    width?: string;
    activeId?: string;
    sections?: SidebarSection[];
    header?: Snippet;
    footer?: Snippet;
    children?: Snippet;
    class?: string;
  } = $props();
</script>

<aside
  class="n-sidebar {className}"
  style="--noir-sidebar-w: {width};"
  data-open={open}
  aria-hidden={!open}
  inert={!open}
>
  <div class="n-sidebar-inner">
    {#if header}
      <div class="n-sidebar-head">
        {@render header()}
      </div>
    {/if}

    <div class="n-sidebar-body">
      {#each sections as sec}
        <div class="n-sidebar-section">
          {#if sec.label}
            <div class="n-sidebar-section-label">{sec.label}</div>
          {/if}
          {#each sec.items as item (item.id)}
            {@const isActive = item.id === activeId}
            {#if item.href}
              <a
                class="n-sidebar-item"
                href={item.href}
                data-active={isActive || undefined}
                aria-current={isActive ? 'page' : undefined}
              >
                {#if item.dotColor}<span class="n-dot" style="background: {item.dotColor};"></span>{/if}
                <span class="n-sidebar-item-label">{item.label}</span>
                {#if item.badge !== undefined}<span class="n-sidebar-item-meta">{item.badge}</span>{/if}
              </a>
            {:else}
              <button
                type="button"
                class="n-sidebar-item"
                data-active={isActive || undefined}
                aria-current={isActive ? 'page' : undefined}
                onclick={item.onClick}
              >
                {#if item.dotColor}<span class="n-dot" style="background: {item.dotColor};"></span>{/if}
                <span class="n-sidebar-item-label">{item.label}</span>
                {#if item.badge !== undefined}<span class="n-sidebar-item-meta">{item.badge}</span>{/if}
              </button>
            {/if}
          {/each}
        </div>
      {/each}

      {@render children?.()}
    </div>

    {#if footer}
      <div class="n-sidebar-foot">
        {@render footer()}
      </div>
    {/if}
  </div>
</aside>
