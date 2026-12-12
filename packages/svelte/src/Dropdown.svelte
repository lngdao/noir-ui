<script module lang="ts">
  export type DropdownItem =
    | { separator: true }
    | { label: string; shortcut?: string; danger?: boolean; disabled?: boolean; onSelect: () => void };
</script>

<script lang="ts">
  import type { Snippet } from 'svelte';
  import Kbd from './Kbd.svelte';

  let {
    open = $bindable(false),
    align = 'right',
    items,
    trigger
  }: {
    open?: boolean;
    align?: 'left' | 'right';
    items: DropdownItem[];
    trigger: Snippet;
  } = $props();

  let wrapEl = $state<HTMLDivElement | null>(null);

  function onWindowClick(e: MouseEvent) {
    if (open && wrapEl && !wrapEl.contains(e.target as Node)) open = false;
  }

  function onWindowKey(e: KeyboardEvent) {
    if (open && e.key === 'Escape') open = false;
  }
</script>

<svelte:window onclick={onWindowClick} onkeydown={onWindowKey} />

<div style="position: relative; display: inline-flex;" bind:this={wrapEl}>
  <div role="none" onclick={() => (open = !open)}>
    {@render trigger()}
  </div>
  {#if open}
    <div
      class="n-menu"
      role="menu"
      style="top: calc(100% + 6px); {align === 'right' ? 'right: 0;' : 'left: 0;'}"
    >
      {#each items as item}
        {#if 'separator' in item}
          <div class="n-menu-sep" role="separator"></div>
        {:else}
          <button
            type="button"
            class="n-menu-item"
            role="menuitem"
            data-danger={item.danger || undefined}
            disabled={item.disabled}
            onclick={() => {
              open = false;
              item.onSelect();
            }}
          >
            <span>{item.label}</span>
            {#if item.shortcut}
              <Kbd keys={item.shortcut} />
            {/if}
          </button>
        {/if}
      {/each}
    </div>
  {/if}
</div>
