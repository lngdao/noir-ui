<script module lang="ts">
  export type DropdownItem =
    | { separator: true }
    | { label: string; shortcut?: string; danger?: boolean; disabled?: boolean; onSelect: () => void };
</script>

<script lang="ts">
  import { tick, type Snippet } from 'svelte';
  import Kbd from './Kbd.svelte';
  import { portal } from './portal.js';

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
  let menuEl = $state<HTMLDivElement | null>(null);
  let pos = $state<{ left: number; top: number } | null>(null);

  async function reposition() {
    if (!open || !wrapEl) return;
    await tick();
    const rect = wrapEl.getBoundingClientRect();
    const mw = menuEl?.offsetWidth || 190;
    const mh = menuEl?.offsetHeight || 180;
    const pad = 10;
    const spaceBelow = window.innerHeight - rect.bottom - pad;
    const top = spaceBelow < mh && rect.top > spaceBelow
      ? Math.max(pad, rect.top - mh - 6)
      : Math.min(window.innerHeight - mh - pad, rect.bottom + 6);
    const rawLeft = align === 'right' ? rect.right - mw : rect.left;
    const left = Math.max(pad, Math.min(window.innerWidth - mw - pad, rawLeft));
    pos = { left, top };
  }

  $effect(() => {
    if (open) void reposition();
    else pos = null;
  });

  function onWindowPointerDown(e: PointerEvent) {
    if (!open) return;
    const target = e.target as Node;
    if (wrapEl?.contains(target) || menuEl?.contains(target)) return;
    open = false;
  }

  function onWindowKey(e: KeyboardEvent) {
    if (open && e.key === 'Escape') open = false;
  }
</script>

<svelte:window onpointerdown={onWindowPointerDown} onkeydown={onWindowKey} onresize={reposition} onscroll={reposition} />

<div style="position: relative; display: inline-flex;" bind:this={wrapEl}>
  <div role="none" onclick={() => (open = !open)}>
    {@render trigger()}
  </div>
  {#if open}
    <div
      use:portal
      bind:this={menuEl}
      class="n-menu"
      role="menu"
      style="position: fixed; z-index: 9000; left: {pos?.left ?? -9999}px; top: {pos?.top ?? -9999}px; opacity: {pos ? 1 : 0};"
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
