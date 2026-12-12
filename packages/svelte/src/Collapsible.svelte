<script lang="ts">
  import type { Snippet } from 'svelte';

  let {
    open = $bindable(true),
    label,
    count = undefined,
    dotColor = '',
    actions = undefined,
    children
  }: {
    open?: boolean;
    label: string;
    count?: number;
    dotColor?: string;
    actions?: Snippet;
    children?: Snippet;
  } = $props();
</script>

<div class="n-collapsible">
  <div class="n-collapsible-head">
    <button
      type="button"
      class="n-collapsible-trigger"
      aria-expanded={open}
      onclick={() => (open = !open)}
    >
      <svg
        class="n-collapsible-chevron"
        width="12"
        height="12"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2.1"
        stroke-linecap="round"
        stroke-linejoin="round"
        aria-hidden="true"
      >
        <polyline points="9 18 15 12 9 6" />
      </svg>
      {#if dotColor}
        <span class="n-dot" style="background: {dotColor};"></span>
      {/if}
      <span>{label}</span>
      {#if typeof count === 'number'}
        <span class="n-menu-sub" style="margin-left: auto;">{count}</span>
      {/if}
    </button>
    {#if actions}
      {@render actions()}
    {/if}
  </div>
  <div class="n-collapsible-panel" data-open={open || undefined} inert={!open}>
    <div class="n-collapsible-inner">
      <div class="n-collapsible-body">
        {@render children?.()}
      </div>
    </div>
  </div>
</div>
