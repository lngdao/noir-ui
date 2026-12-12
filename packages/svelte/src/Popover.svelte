<script lang="ts">
  import { tick, type Snippet } from 'svelte';
  import { portal } from './portal.js';

  let {
    open = $bindable(false),
    align = 'left',
    trigger,
    children
  }: {
    open?: boolean;
    align?: 'left' | 'right';
    trigger: Snippet;
    children?: Snippet;
  } = $props();

  let wrapEl = $state<HTMLDivElement | null>(null);
  let panelEl = $state<HTMLDivElement | null>(null);
  let pos = $state<{ left: number; top: number } | null>(null);

  async function reposition() {
    if (!open || !wrapEl) return;
    await tick();
    const rect = wrapEl.getBoundingClientRect();
    const pw = panelEl?.offsetWidth || 220;
    const ph = panelEl?.offsetHeight || 160;
    const pad = 10;
    const spaceBelow = window.innerHeight - rect.bottom - pad;
    const top = spaceBelow < ph && rect.top > spaceBelow
      ? Math.max(pad, rect.top - ph - 6)
      : Math.min(window.innerHeight - ph - pad, rect.bottom + 6);
    const rawLeft = align === 'right' ? rect.right - pw : rect.left;
    const left = Math.max(pad, Math.min(window.innerWidth - pw - pad, rawLeft));
    pos = { left, top };
  }

  $effect(() => {
    if (open) void reposition();
    else pos = null;
  });

  function onWindowPointerDown(e: PointerEvent) {
    if (!open) return;
    const target = e.target as Node;
    if (wrapEl?.contains(target) || panelEl?.contains(target)) return;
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
      bind:this={panelEl}
      class="n-popover"
      style="position: fixed; z-index: 9000; left: {pos?.left ?? -9999}px; top: {pos?.top ?? -9999}px; opacity: {pos ? 1 : 0};"
    >
      {@render children?.()}
    </div>
  {/if}
</div>
